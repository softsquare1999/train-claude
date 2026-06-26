using Application.Interfaces;
using Domain.Entities;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Diagnostics;

namespace Persistense;

/// <summary>
/// Stamps audit fields (created/updated by, date, program) on every EntityBase
/// before save, via the sig-hrms-style CreateAudit/UpdateAudit methods.
/// </summary>
public class AuditingInterceptor(ICurrentUserAccessor userAccessor) : SaveChangesInterceptor
{
    public override ValueTask<InterceptionResult<int>> SavingChangesAsync(
        DbContextEventData eventData, InterceptionResult<int> result, CancellationToken ct = default)
    {
        if (eventData.Context is null) return base.SavingChangesAsync(eventData, result, ct);

        var user = userAccessor.GetCurrentUsername() ?? "system";

        foreach (var entry in eventData.Context.ChangeTracker.Entries<EntityBase>())
        {
            // Program code is not tracked per-request in this project; pass null.
            if (entry.State == EntityState.Added)
                entry.Entity.CreateAudit(user, null);
            if (entry.State == EntityState.Modified)
                entry.Entity.UpdateAudit(user, null);
        }

        return base.SavingChangesAsync(eventData, result, ct);
    }
}
