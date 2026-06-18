using Application.Interfaces;
using Serilog.Core;
using Serilog.Events;

namespace Infrastructure.Logging;

public class CurrentUserEnricher(ICurrentUserAccessor userAccessor) : ILogEventEnricher
{
    public void Enrich(LogEvent logEvent, ILogEventPropertyFactory propertyFactory)
    {
        var username = userAccessor.GetCurrentUsername() ?? "anonymous";
        logEvent.AddPropertyIfAbsent(propertyFactory.CreateProperty("Username", username));
    }
}
