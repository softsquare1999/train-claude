using Application.Interfaces;
using MediatR;
using Microsoft.Extensions.Logging;

namespace Application.Features.Common;

/// Centralized master-data / dropdown service shared across all programs
/// (a single "common service" instead of a per-program Master). Returns a
/// uniform list of { value, text }. No language variants (single language).
public class Combobox
{
    public class Item
    {
        public object? Value { get; set; }
        public string? Text { get; set; }
    }

    public class Query : IRequest<IEnumerable<Item>>
    {
        /// <summary>Master list key, e.g. "active" or "demoTmpCode".</summary>
        public string Type { get; set; } = string.Empty;
    }

    public class Handler(ICleanDbContext context, ILogger<Handler> logger) : IRequestHandler<Query, IEnumerable<Item>>
    {
        public async Task<IEnumerable<Item>> Handle(Query request, CancellationToken cancellationToken)
        {
            logger.LogInformation("[Combobox] Start retrieving master type: {Type}", request.Type);
            try
            {
                return (request.Type ?? string.Empty).Trim().ToLowerInvariant() switch
                {
                    "active" => GetActive(),
                    "requestno" => await GetRequestNos(cancellationToken),
                    "demotmpcode" => await GetRequestNos(cancellationToken),
                    _ => [],
                };
            }
            catch (Exception ex)
            {
                logger.LogError(ex, "[Combobox] Error retrieving master type: {Type}", request.Type);
                throw;
            }
        }

        // Static master — common status list reused by any program.
        private static IEnumerable<Item> GetActive() =>
        [
            new Item { Value = true, Text = "ใช้งาน" },
            new Item { Value = false, Text = "ปิดใช้งาน" },
        ];

        // DB-backed master — existing request numbers for ref dropdown.
        private async Task<IEnumerable<Item>> GetRequestNos(CancellationToken cancellationToken)
        {
            const string sql = @"
                SELECT dt.request_no AS ""Value"", dt.request_no || ' : ' || dt.title_th AS ""Text""
                FROM demo_tmp dt
                WHERE dt.is_active = true
                ORDER BY dt.request_no";
            return await context.QueryAsync<Item>(sql, null, cancellationToken);
        }
    }
}
