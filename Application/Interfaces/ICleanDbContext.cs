using Application.Common.Models;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.ChangeTracking;
using Microsoft.EntityFrameworkCore.Infrastructure;

namespace Application.Interfaces;

/// Data access abstraction (sig-hrms style): EF Core for writes/change-tracking,
/// Dapper for read queries and pagination — all on the same connection/transaction.
public interface ICleanDbContext
{
    // EF Core
    DatabaseFacade Database { get; }

    /// SQL operator for case-insensitive LIKE — "ILIKE" on Postgres, "LIKE" elsewhere
    /// (SQLite's LIKE is already ASCII case-insensitive). Use in raw Dapper SQL instead
    /// of hardcoding a provider-specific keyword.
    string LikeOperator { get; }
    DbSet<T> Set<T>() where T : class;
    EntityEntry<T> Entry<T>(T entity) where T : class;
    Task<int> SaveChangesAsync(CancellationToken cancellationToken = default);

    // Dapper
    Task<PageDto> GetPage(string sql, object param, RequestPageQuery page, CancellationToken cancellationToken = default);
    Task<IEnumerable<T>> QueryAsync<T>(string sql, object? param = null, CancellationToken cancellationToken = default);
    Task<T?> QueryFirstOrDefaultAsync<T>(string sql, object? param = null, CancellationToken cancellationToken = default);
    Task<int> ExecuteAsync(string sql, object? param = null, CancellationToken cancellationToken = default);
}
