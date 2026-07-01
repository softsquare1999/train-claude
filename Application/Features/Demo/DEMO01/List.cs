using System.Text;
using Application.Common.Models;
using Application.Interfaces;
using MediatR;
using Microsoft.Extensions.Logging;

namespace Application.Features.Demo.DEMO01;

public class List
{
    public class Query : RequestPageQuery, IRequest<PageDto>
    {
        public string? ServiceType { get; set; }
        public string? RequestNo { get; set; }
        public DateOnly? RequestDate { get; set; }
        public string? RefRequestNo { get; set; }
        public string? RequestStatus { get; set; }
        public decimal? RefNo { get; set; }
    }

    public class Handler(ICleanDbContext context, ILogger<Handler> logger) : IRequestHandler<Query, PageDto>
    {
        public async Task<PageDto> Handle(Query request, CancellationToken cancellationToken)
        {
            logger.LogInformation("[List] Start get List DEMO01");
            try
            {
                var sort = ResolveSort(request.Sort);

                var sql = new StringBuilder();
                sql.Append($@"
                    SELECT
                        dt.id              AS ""id"",
                        dt.uuid            AS ""uuid"",
                        dt.request_no      AS ""requestNo"",
                        dt.title_th        AS ""titleTh"",
                        dt.title_en        AS ""titleEn"",
                        dt.service_type    AS ""serviceType"",
                        dt.request_date    AS ""requestDate"",
                        dt.ref_request_no  AS ""refRequestNo"",
                        dt.request_status  AS ""requestStatus"",
                        dt.detail          AS ""detail"",
                        dt.ref_no          AS ""refNo"",
                        dt.is_active       AS ""active"",
                        dt.created_by      AS ""createdBy"",
                        dt.created_date    AS ""createdDate"",
                        dt.updated_by      AS ""updatedBy"",
                        dt.updated_date    AS ""updatedDate""
                    FROM demo_tmp dt
                    WHERE (@ServiceType  IS NULL OR dt.service_type = @ServiceType)
                      AND (@RequestNo    IS NULL OR dt.request_no {context.LikeOperator} @RequestNoPattern)
                      AND (CAST(@RequestDate AS date) IS NULL OR dt.request_date = CAST(@RequestDate AS date))
                      AND (@RefRequestNo IS NULL OR dt.ref_request_no = @RefRequestNo)
                      AND (@RequestStatus IS NULL OR dt.request_status = @RequestStatus)
                      AND (@RefNo        IS NULL OR dt.ref_no = @RefNo)
                ");

                request.Sort = sort;

                var requestNoPattern = string.IsNullOrWhiteSpace(request.RequestNo)
                    ? null
                    : $"%{request.RequestNo.Trim()}%";

                var parameter = new
                {
                    request.ServiceType,
                    request.RequestNo,
                    RequestNoPattern = requestNoPattern,
                    request.RequestDate,
                    request.RefRequestNo,
                    request.RequestStatus,
                    request.RefNo,
                };

                logger.LogInformation("[List] DEMO01 sql: {sql}", sql.ToString());
                logger.LogInformation("[List] DEMO01 parameters => {@parameters}", parameter);

                var result = await context.GetPage(sql.ToString(), parameter, request, cancellationToken);

                logger.LogInformation("[List] Success get List DEMO01");
                return result;
            }
            catch (Exception ex)
            {
                logger.LogError(ex, "[List] Error get List DEMO01");
                logger.LogError("[List] Error : {exMessage}", ex.Message);
                throw;
            }
        }

        private static string ResolveSort(string? sort)
        {
            const string defaultSort = "\"requestNo\" asc";

            if (string.IsNullOrWhiteSpace(sort))
                return defaultSort;

            var parts = sort.Trim().Split(' ', StringSplitOptions.RemoveEmptyEntries);
            if (parts.Length == 0)
                return defaultSort;

            var field = parts[0].Trim().ToLowerInvariant() switch
            {
                "requestno" => "\"requestNo\"",
                "servicetype" => "\"serviceType\"",
                "requestdate" => "\"requestDate\"",
                "active" => "\"active\"",
                "requeststatus" => "\"requestStatus\"",
                _ => "\"requestNo\"",
            };

            var dir = parts.Length > 1 && parts[1].Equals("desc", StringComparison.OrdinalIgnoreCase)
                ? "desc"
                : "asc";

            return $"{field} {dir}";
        }
    }
}
