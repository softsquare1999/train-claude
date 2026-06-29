using Application.Interfaces;
using MediatR;
using Microsoft.Extensions.Logging;

namespace Application.Features.Common.Attachments;

public class List
{
    public class Query : IRequest<IEnumerable<AttachmentListItem>>
    {
        public string OwnerType { get; set; } = string.Empty;
        public long OwnerId { get; set; }
    }

    public class AttachmentListItem
    {
        public long Id { get; set; }
        public string OriginalFileName { get; set; } = string.Empty;
        public string ContentType { get; set; } = string.Empty;
        public long FileSize { get; set; }
        public string? Category { get; set; }
        public short? Seq { get; set; }
        public string? CreatedBy { get; set; }
        public DateTime? CreatedDate { get; set; }
    }

    public class Handler(ICleanDbContext context, ILogger<Handler> logger)
        : IRequestHandler<Query, IEnumerable<AttachmentListItem>>
    {
        public async Task<IEnumerable<AttachmentListItem>> Handle(Query request, CancellationToken cancellationToken)
        {
            logger.LogInformation("[List] Start get attachments OwnerType: {OwnerType}, OwnerId: {OwnerId}",
                request.OwnerType, request.OwnerId);
            try
            {
                const string sql = @"
                    SELECT
                        a.id                 AS ""Id"",
                        a.original_file_name AS ""OriginalFileName"",
                        a.content_type       AS ""ContentType"",
                        a.file_size          AS ""FileSize"",
                        a.category           AS ""Category"",
                        a.seq                AS ""Seq"",
                        a.created_by         AS ""CreatedBy"",
                        a.created_date       AS ""CreatedDate""
                    FROM su_attachment a
                    WHERE a.owner_type = @OwnerType AND a.owner_id = @OwnerId AND a.active_flag = 'Y'
                    ORDER BY a.seq NULLS LAST, a.id
                ";

                var parameter = new { request.OwnerType, request.OwnerId };

                logger.LogInformation("[List] Attachment sql: {sql}", sql);
                logger.LogInformation("[List] Attachment parameters => {@parameters}", parameter);

                var data = await context.QueryAsync<AttachmentListItem>(sql, parameter, cancellationToken);

                logger.LogInformation("[List] Success get attachments OwnerType: {OwnerType}, OwnerId: {OwnerId}",
                    request.OwnerType, request.OwnerId);
                return data;
            }
            catch (Exception ex)
            {
                logger.LogError(ex, "[List] Error get attachments");
                logger.LogError("[List] Error : {exMessage}", ex.Message);
                throw;
            }
        }
    }
}
