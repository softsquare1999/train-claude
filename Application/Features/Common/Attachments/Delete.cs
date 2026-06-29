using Application.Behaviors;
using Application.Exceptions;
using Application.Interfaces;
using Domain.Entities;
using MediatR;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Logging;

namespace Application.Features.Common.Attachments;

public class Delete
{
    public class Command : ICommand
    {
        public long Id { get; set; }
    }

    public class Handler(ICleanDbContext context, IFileStorageService storage, ILogger<Handler> logger)
        : IRequestHandler<Command>
    {
        public async Task Handle(Command request, CancellationToken cancellationToken)
        {
            logger.LogInformation("[Delete] Start attachment Id: {Id}", request.Id);
            try
            {
                var entity = await context.Set<Attachment>()
                    .FirstOrDefaultAsync(o => o.Id == request.Id, cancellationToken)
                    ?? throw new NotFoundException(nameof(Attachment), request.Id);

                // Hard delete: drop any external file (no-op for the DB provider) then remove the row.
                await storage.RemoveAsync(entity, cancellationToken);
                context.Set<Attachment>().Remove(entity);
                await context.SaveChangesAsync(cancellationToken);

                logger.LogInformation("[Delete] End attachment Id: {Id} success", request.Id);
            }
            catch (NotFoundException) { throw; }
            catch (Exception ex)
            {
                logger.LogError(ex, "[Delete] Error deleting attachment Id: {Id}", request.Id);
                logger.LogError("[Delete] Error : {exMessage}", ex.Message);
                throw;
            }
        }
    }
}
