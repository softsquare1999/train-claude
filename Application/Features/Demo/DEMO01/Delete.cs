using Application.Behaviors;
using Application.Exceptions;
using Application.Interfaces;
using Domain.Entities;
using MediatR;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Logging;

namespace Application.Features.Demo.DEMO01;

public class Delete
{
    public class Command : ICommand
    {
        public Guid Uuid { get; set; }
    }

    public class Handler(ICleanDbContext context, ILogger<Handler> logger) : IRequestHandler<Command>
    {
        public async Task Handle(Command request, CancellationToken cancellationToken)
        {
            logger.LogInformation("[Delete] Start DEMO01 Uuid: {Uuid}", request.Uuid);
            try
            {
                var data = await context.Set<DemoTmp>()
                    .FirstOrDefaultAsync(o => o.Uuid == request.Uuid, cancellationToken)
                    ?? throw new NotFoundException(nameof(DemoTmp), request.Uuid);

                context.Set<DemoTmp>().Remove(data);
                await context.SaveChangesAsync(cancellationToken);

                logger.LogInformation("[Delete] End DEMO01 Uuid: {Uuid} success", request.Uuid);
            }
            catch (NotFoundException) { throw; }
            catch (Exception ex)
            {
                logger.LogError(ex, "[Delete] Error deleting DEMO01 Uuid: {Uuid}", request.Uuid);
                logger.LogError("[Delete] Error : {exMessage}", ex.Message);
                throw;
            }
        }
    }
}
