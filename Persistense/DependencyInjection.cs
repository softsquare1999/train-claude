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
        SqlMapper.AddTypeHandler(new DateOnlyTypeHandler());

        var useInMemory = configuration.GetValue<bool>("UseInMemoryDb");
        var connectionString = configuration.GetConnectionString("SQL");

        if (!useInMemory && string.IsNullOrWhiteSpace(connectionString))
        {
            throw new InvalidOperationException("Connection string 'ConnectionStrings:SQL' is required when UseInMemoryDb is false.");
        }

        services.AddScoped<AuditingInterceptor>();

        services.AddDbContext<PortalDbContext>((sp, options) =>
        {
            if (useInMemory)
            {
                options.UseInMemoryDatabase("dad-rental-portal-dev");
            }
            else
            {
                options.UseNpgsql(connectionString, npgsqlOptions =>
                {
                    npgsqlOptions.EnableRetryOnFailure(3, TimeSpan.FromSeconds(5), null);
                });
            }

            options.AddInterceptors(sp.GetRequiredService<AuditingInterceptor>());
        });

        services.AddScoped<DbContext>(sp => sp.GetRequiredService<PortalDbContext>());
        services.AddScoped<ICleanDbContext>(sp => sp.GetRequiredService<PortalDbContext>());

        services.AddScoped(typeof(IRepository<>), typeof(Repository<>));

        return services;
    }
}
