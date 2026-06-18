using System.Data;
using Dapper;
using Microsoft.EntityFrameworkCore;

namespace Persistense;

public static class DapperExtension
{
    public static async Task<IEnumerable<T>> QueryAsync<T>(
        this DbContext context, string sql, object? param = null, CancellationToken ct = default)
    {
        var connection = context.Database.GetDbConnection();
        if (connection.State != ConnectionState.Open)
            await connection.OpenAsync(ct);

        return await connection.QueryAsync<T>(sql, param);
    }
}
