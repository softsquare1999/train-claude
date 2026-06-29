using Application.Behaviors;
using Application.Exceptions;
using Application.Interfaces;
using Domain.Entities;
using MediatR;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Logging;
namespace Application.Features.Demo.DEMO01;

public class Save
{
    public class Command : ICommand<Guid>
    {
        public Guid? Uuid { get; set; }
        public string? RequestNo { get; set; }
        public string TitleTh { get; set; } = string.Empty;
        public string? TitleEn { get; set; }
        public string ServiceType { get; set; } = string.Empty;
        public DateOnly? RequestDate { get; set; }
        public string? RefRequestNo { get; set; }
        public string RequestStatus { get; set; } = "PENDING";
        public string? Detail { get; set; }
        public decimal? RefNo { get; set; }
        public bool Active { get; set; } = true;
        public string? Mode { get; set; }
    }

    public class Handler(ICleanDbContext context, ILogger<Handler> logger) : IRequestHandler<Command, Guid>
    {
        public async Task<Guid> Handle(Command request, CancellationToken cancellationToken)
        {
            logger.LogInformation("[Save] Start DEMO01 Mode: {Mode}, Title: {Title}", request.Mode, request.TitleTh);
            logger.LogInformation("[Save] DEMO01 parameters => {@parameters}", request);
            try
            {
                Guid resultId;

                if (string.Equals(request.Mode, "update", StringComparison.OrdinalIgnoreCase))
                {
                    var entity = await context.Set<DemoTmp>()
                        .FirstOrDefaultAsync(o => o.Uuid == request.Uuid, cancellationToken)
                        ?? throw new NotFoundException(nameof(DemoTmp), request.Uuid ?? Guid.Empty);

                    entity.TitleTh = request.TitleTh.Trim();
                    entity.TitleEn = string.IsNullOrWhiteSpace(request.TitleEn) ? null : request.TitleEn.Trim();
                    entity.ServiceType = request.ServiceType.Trim();
                    entity.RequestDate = request.RequestDate;
                    entity.RefRequestNo = string.IsNullOrWhiteSpace(request.RefRequestNo) ? null : request.RefRequestNo.Trim();
                    entity.RequestStatus = request.RequestStatus.Trim();
                    entity.Detail = string.IsNullOrWhiteSpace(request.Detail) ? null : request.Detail.Trim();
                    entity.RefNo = request.RefNo;
                    entity.IsActive = request.Active;

                    context.Entry(entity).State = EntityState.Modified;
                    await context.SaveChangesAsync(cancellationToken);
                    resultId = entity.Uuid;
                }
                else
                {
                    var requestNo = await GenerateRequestNo(cancellationToken);

                    var entity = new DemoTmp
                    {
                        RequestNo = requestNo,
                        TitleTh = request.TitleTh.Trim(),
                        TitleEn = string.IsNullOrWhiteSpace(request.TitleEn) ? null : request.TitleEn.Trim(),
                        ServiceType = request.ServiceType.Trim(),
                        RequestDate = request.RequestDate,
                        RefRequestNo = string.IsNullOrWhiteSpace(request.RefRequestNo) ? null : request.RefRequestNo.Trim(),
                        RequestStatus = request.RequestStatus.Trim(),
                        Detail = string.IsNullOrWhiteSpace(request.Detail) ? null : request.Detail.Trim(),
                        RefNo = request.RefNo,
                        IsActive = request.Active,
                    };

                    context.Set<DemoTmp>().Add(entity);
                    await context.SaveChangesAsync(cancellationToken);
                    resultId = entity.Uuid;
                }


                logger.LogInformation("[Save] DEMO01 saved successfully with Uuid: {Uuid}", resultId);
                logger.LogInformation("[Save] End DEMO01 Uuid: {Uuid}", resultId);
                return resultId;
            }
            catch (NotFoundException) { throw; }
            catch (ValidationException) { throw; }
            catch (Exception ex)
            {
                logger.LogError(ex, "[Save] Error processing DEMO01");
                logger.LogError("[Save] Error : {exMessage}", ex.Message);
                throw;
            }
        }

        private async Task<string> GenerateRequestNo(CancellationToken cancellationToken)
        {
            var year = DateTime.UtcNow.Year;
            var prefix = $"SR-{year}-";

            var last = await context.Set<DemoTmp>()
                .AsNoTracking()
                .Where(x => x.RequestNo.StartsWith(prefix))
                .OrderByDescending(x => x.RequestNo)
                .Select(x => x.RequestNo)
                .FirstOrDefaultAsync(cancellationToken);

            var seq = 1;
            if (last is not null && last.Length > prefix.Length
                && int.TryParse(last[prefix.Length..], out var lastSeq))
            {
                seq = lastSeq + 1;
            }

            return $"{prefix}{seq:D3}";
        }
    }
}
