using Application.Interfaces;
using Application.Repositories;
using Dapper;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;
using Persistense.TypeHandlers;

namespace Persistense;

public static class DependencyInjection
{
    public static IServiceCollection AddPersistense(this IServiceCollection services, IConfiguration configuration)
    {
        // ลงทะเบียน Dapper handler ให้รองรับ DateOnly (ครอบคลุม DateOnly? อัตโนมัติ)
        SqlMapper.AddTypeHandler(new DateOnlyTypeHandler());

        var useInMemory = configuration.GetValue<bool>("UseInMemoryDb");

        services.AddScoped<AuditingInterceptor>();

        services.AddDbContext<PortalDbContext>((sp, options) =>
        {
            if (useInMemory)
                options.UseInMemoryDatabase("dad-rental-portal-dev");
            else
                options.UseNpgsql(configuration.GetConnectionString("SQL"));

            options.AddInterceptors(sp.GetRequiredService<AuditingInterceptor>());
        });

        services.AddScoped<DbContext>(sp => sp.GetRequiredService<PortalDbContext>());
        services.AddScoped<ICleanDbContext>(sp => sp.GetRequiredService<PortalDbContext>());

        services.AddScoped(typeof(IRepository<>), typeof(Repository<>));

        return services;
    }
}
