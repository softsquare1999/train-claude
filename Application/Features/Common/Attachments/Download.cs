using Application.Exceptions;
using Application.Interfaces;
using Domain.Entities;
using MediatR;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Logging;

namespace Application.Features.Common.Attachments;

public class Download
{
    public class Query : IRequest<DownloadResult>
    {
        public long Id { get; set; }
    }

    public class DownloadResult
    {
        public string FileName { get; set; } = string.Empty;
        public string ContentType { get; set; } = string.Empty;
        public byte[] Content { get; set; } = [];
    }

    public class Handler(ICleanDbContext context, IFileStorageService storage, ILogger<Handler> logger)
        : IRequestHandler<Query, DownloadResult>
    {
        public async Task<DownloadResult> Handle(Query request, CancellationToken cancellationToken)
        {
            logger.LogInformation("[Download] Start attachment Id: {Id}", request.Id);
            try
            {
                var entity = await context.Set<Attachment>()
                    .FirstOrDefaultAsync(o => o.Id == request.Id && o.Active == true, cancellationToken)
                    ?? throw new NotFoundException(nameof(Attachment), request.Id);

                var content = await storage.RetrieveAsync(entity, cancellationToken);

                logger.LogInformation("[Download] End attachment Id: {Id}, File: {File}", request.Id, entity.OriginalFileName);
                return new DownloadResult
                {
                    FileName = entity.OriginalFileName,
                    ContentType = entity.ContentType,
                    Content = content,
                };
            }
            catch (NotFoundException) { throw; }
            catch (Exception ex)
            {
                logger.LogError(ex, "[Download] Error downloading attachment Id: {Id}", request.Id);
                logger.LogError("[Download] Error : {exMessage}", ex.Message);
                throw;
            }
        }
    }
}
