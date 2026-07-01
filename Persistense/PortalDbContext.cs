using System.Data;
using System.Text;
using Application.Common.Models;
using Application.Interfaces;
using Dapper;
using Domain.Entities;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Storage;
using Persistense.Configurations;

namespace Persistense;

public class PortalDbContext : DbContext, ICleanDbContext
{
    public PortalDbContext(DbContextOptions<PortalDbContext> options) : base(options) { }

    public DbSet<DemoTmp> DemoTmps => Set<DemoTmp>();
    public DbSet<Attachment> Attachments => Set<Attachment>();

    public string LikeOperator => Database.IsNpgsql() ? "ILIKE" : "LIKE";

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.ApplyConfigurationsFromAssembly(typeof(PortalDbContext).Assembly);

        // ponytail: sequences/nextval()/gen_random_uuid() are Postgres-only SQL; Sqlite (training)
        // falls back to native rowid autoincrement + the client-side Guid.NewGuid() already set on EntityBase.Uuid
        if (Database.IsNpgsql())
        {
            modelBuilder.HasSequence<long>(DemoTmpConfiguration.IdSequenceName);
            modelBuilder.HasSequence<long>(AttachmentConfiguration.IdSequenceName);

            modelBuilder.Entity<DemoTmp>().Property(e => e.Id)
                .HasDefaultValueSql($"nextval('{DemoTmpConfiguration.IdSequenceName}')");
            modelBuilder.Entity<Attachment>().Property(e => e.Id)
                .HasDefaultValueSql($"nextval('{AttachmentConfiguration.IdSequenceName}')");
            modelBuilder.Entity<DemoTmp>().Property(e => e.Uuid)
                .HasDefaultValueSql("gen_random_uuid()");
        }

        base.OnModelCreating(modelBuilder);
    }

    // --- Dapper helpers (ICleanDbContext) ---

    private async Task<IDbConnection> OpenConnectionAsync(CancellationToken ct)
    {
        var connection = Database.GetDbConnection();
        if (connection.State != ConnectionState.Open)
            await Database.OpenConnectionAsync(ct);
        return connection;
    }

    // Make Dapper enlist in the same transaction as EF (when one is open from TransactionBehaviour)
    private IDbTransaction? CurrentDbTransaction => Database.CurrentTransaction?.GetDbTransaction();

    public async Task<IEnumerable<T>> QueryAsync<T>(string sql, object? param = null, CancellationToken ct = default)
    {
        var connection = await OpenConnectionAsync(ct);
        return await connection.QueryAsync<T>(new CommandDefinition(sql, param, transaction: CurrentDbTransaction, cancellationToken: ct));
    }

    public async Task<T?> QueryFirstOrDefaultAsync<T>(string sql, object? param = null, CancellationToken ct = default)
    {
        var connection = await OpenConnectionAsync(ct);
        return await connection.QueryFirstOrDefaultAsync<T>(new CommandDefinition(sql, param, transaction: CurrentDbTransaction, cancellationToken: ct));
    }

    public async Task<int> ExecuteAsync(string sql, object? param = null, CancellationToken ct = default)
    {
        var connection = await OpenConnectionAsync(ct);
        return await connection.ExecuteAsync(new CommandDefinition(sql, param, transaction: CurrentDbTransaction, cancellationToken: ct));
    }

    public async Task<PageDto> GetPage(string sql, object param, RequestPageQuery page, CancellationToken ct = default)
    {
        var sort = string.IsNullOrWhiteSpace(page.Sort) ? string.Empty : $"ORDER BY {page.Sort}";

        var query = new StringBuilder()
            .AppendLine("WITH page AS")
            .AppendLine($"    ({sql})")
            .AppendLine("    SELECT * FROM (")
            .AppendLine("        SELECT page.* FROM page LIMIT 1")
            .AppendLine("    ) AS for_total")
            .AppendLine($"    CROSS JOIN (SELECT Count(1) AS {nameof(PageDto.Count)} FROM page) AS total")
            .AppendLine("    UNION ALL")
            .AppendLine("    SELECT * FROM (")
            .AppendLine($"        SELECT page.*, 0 AS {nameof(PageDto.Count)} FROM page")
            .AppendLine($"        {sort} LIMIT {page.Size} OFFSET {page.Page * page.Size}")
            .AppendLine("    ) AS for_data");

        var connection = await OpenConnectionAsync(ct);
        var result = (await connection.QueryAsync<dynamic>(
            new CommandDefinition(query.ToString(), param, transaction: CurrentDbTransaction, cancellationToken: ct))).ToList();

        return new PageDto
        {
            Rows = result.Count != 0 ? result.Skip(1) : result,
            Count = result.FirstOrDefault() is IDictionary<string, object> firstRow
                && firstRow.TryGetValue(nameof(PageDto.Count).ToLowerInvariant(), out var count)
                ? Convert.ToInt64(count)
                : 0,
        };
    }
}
