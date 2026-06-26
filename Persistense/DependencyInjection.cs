using Application.Interfaces;
using Application.Repositories;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;

namespace Persistense;

public static class DependencyInjection
{
    public static IServiceCollection AddPersistense(this IServiceCollection services, IConfiguration configuration)
    {
        var useInMemory = configuration.GetValue<bool>("UseInMemoryDb");

        services.AddScoped<AuditingInterceptor>();

        services.AddDbContext<PortalDbContext>((sp, options) =>
        {
            if (useInMemory)
                options.UseInMemoryDatabase("dad-rental-portal-dev");
            else
                options.UseNpgsql(configuration.GetConnectionString("DefaultConnection"));

            options.AddInterceptors(sp.GetRequiredService<AuditingInterceptor>());
        });

        services.AddScoped<DbContext>(sp => sp.GetRequiredService<PortalDbContext>());
        services.AddScoped<ICleanDbContext>(sp => sp.GetRequiredService<PortalDbContext>());

        services.AddScoped(typeof(IRepository<>), typeof(Repository<>));

        return services;
    }
}
