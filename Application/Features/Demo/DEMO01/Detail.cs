using System.Text;
using Application.Exceptions;
using Application.Interfaces;
using Domain.Entities;
using MediatR;
using Microsoft.Extensions.Logging;

namespace Application.Features.Demo.DEMO01;

public class Detail
{
    public class Query : IRequest<DetailData>
    {
        public Guid Uuid { get; set; }
    }

    public class DetailData
    {
        public long Id { get; set; }
        public Guid Uuid { get; set; }
        public string RequestNo { get; set; } = string.Empty;
        public string TitleTh { get; set; } = string.Empty;
        public string? TitleEn { get; set; }
        public string ServiceType { get; set; } = string.Empty;
        public DateOnly? RequestDate { get; set; }
        public string? RefRequestNo { get; set; }
        public string RequestStatus { get; set; } = string.Empty;
        public string? Detail { get; set; }
        public decimal? RefNo { get; set; }
        public bool Active { get; set; }
        public string? CreatedBy { get; set; }
        public DateTime? CreatedDate { get; set; }
        public string? UpdatedBy { get; set; }
        public DateTime? UpdatedDate { get; set; }
    }

    public class Handler(ICleanDbContext context, ILogger<Handler> logger) : IRequestHandler<Query, DetailData>
    {
        public async Task<DetailData> Handle(Query request, CancellationToken cancellationToken)
        {
            logger.LogInformation("[Detail] Start get Detail DEMO01 Uuid: {Uuid}", request.Uuid);
            try
            {
                var sql = new StringBuilder();
                sql.Append(@"
                    SELECT
                        dt.id              AS ""Id"",
                        dt.uuid            AS ""Uuid"",
                        dt.request_no      AS ""RequestNo"",
                        dt.title_th        AS ""TitleTh"",
                        dt.title_en        AS ""TitleEn"",
                        dt.service_type    AS ""ServiceType"",
                        dt.request_date    AS ""RequestDate"",
                        dt.ref_request_no  AS ""RefRequestNo"",
                        dt.request_status  AS ""RequestStatus"",
                        dt.detail          AS ""Detail"",
                        dt.ref_no          AS ""RefNo"",
                        dt.is_active       AS ""Active"",
                        dt.created_by      AS ""CreatedBy"",
                        dt.created_date    AS ""CreatedDate"",
                        dt.updated_by      AS ""UpdatedBy"",
                        dt.updated_date    AS ""UpdatedDate""
                    FROM demo_tmp dt
                    WHERE dt.uuid = @Uuid
                ");

                var parameter = new { request.Uuid };

                logger.LogInformation("[Detail] DEMO01 sql: {sql}", sql.ToString());
                logger.LogInformation("[Detail] DEMO01 parameters => {@parameters}", parameter);

                var data = await context.QueryFirstOrDefaultAsync<DetailData>(
                    sql.ToString(), parameter, cancellationToken);

                if (data is null)
                    throw new NotFoundException(nameof(DemoTmp), request.Uuid);

                logger.LogInformation("[Detail] Success get Detail DEMO01 Uuid: {Uuid}", request.Uuid);
                return data;
            }
            catch (NotFoundException)
            {
                throw;
            }
            catch (Exception ex)
            {
                logger.LogError(ex, "[Detail] Error while retrieving Detail DEMO01");
                logger.LogError("[Detail] Error : {exMessage}", ex.Message);
                throw;
            }
        }
    }
}
