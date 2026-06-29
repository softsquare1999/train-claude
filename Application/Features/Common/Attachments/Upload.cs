using Application.Behaviors;
using Application.Exceptions;
using Application.Interfaces;
using Domain.Entities;
using MediatR;
using Microsoft.Extensions.Logging;

namespace Application.Features.Common.Attachments;

public class Upload
{
    public class Command : ICommand<long>
    {
        public string OwnerType { get; set; } = string.Empty;
        public long OwnerId { get; set; }
        public byte[] Content { get; set; } = [];
        public string OriginalFileName { get; set; } = string.Empty;
        public string ContentType { get; set; } = string.Empty;
        public long FileSize { get; set; }
        public string? Category { get; set; }
        public short? Seq { get; set; }
    }

    public class Handler(ICleanDbContext context, IFileStorageService storage, ILogger<Handler> logger)
        : IRequestHandler<Command, long>
    {
        public async Task<long> Handle(Command request, CancellationToken cancellationToken)
        {
            logger.LogInformation("[Upload] Start attachment OwnerType: {OwnerType}, OwnerId: {OwnerId}, File: {File}",
                request.OwnerType, request.OwnerId, request.OriginalFileName);
            try
            {
                var stored = await storage.StoreAsync(request.Content, request.OriginalFileName, request.ContentType, cancellationToken);

                var entity = new Attachment
                {
                    OwnerType = request.OwnerType.Trim(),
                    OwnerId = request.OwnerId,
                    OriginalFileName = stored.OriginalFileName,
                    ContentType = stored.ContentType,
                    FileSize = stored.Size,
                    Content = stored.Content,
                    Category = string.IsNullOrWhiteSpace(request.Category) ? null : request.Category.Trim(),
                    Seq = request.Seq,
                    Active = true,
                };

                context.Set<Attachment>().Add(entity);
                await context.SaveChangesAsync(cancellationToken);

                logger.LogInformation("[Upload] Attachment saved successfully with Id: {Id}", entity.Id);
                logger.LogInformation("[Upload] End attachment Id: {Id}", entity.Id);
                return entity.Id;
            }
            catch (NotFoundException) { throw; }
            catch (ValidationException) { throw; }
            catch (Exception ex)
            {
                logger.LogError(ex, "[Upload] Error uploading attachment");
                logger.LogError("[Upload] Error : {exMessage}", ex.Message);
                throw;
            }
        }
    }
}
