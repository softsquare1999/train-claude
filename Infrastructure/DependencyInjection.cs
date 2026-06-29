using Application.Common.Options;
using Application.Interfaces;
using Infrastructure.Files;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;

namespace Infrastructure;

public static class DependencyInjection
{
    public static IServiceCollection AddInfrastructure(this IServiceCollection services, IConfiguration configuration)
    {
        services.AddEasyCaching(options => options.UseInMemory());
        services.AddScoped<ICurrentUserAccessor, CurrentUserAccessor>();

        services.Configure<FileStorageOptions>(configuration.GetSection(FileStorageOptions.SectionName));
        services.AddScoped<IFileStorageService, DatabaseFileStorageService>();

        return services;
    }
}
