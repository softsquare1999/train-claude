using Application.Repositories;
using Microsoft.EntityFrameworkCore;

namespace Persistense;

public class Repository<T>(PortalDbContext dbContext) : IRepository<T> where T : class
{
    public async Task<T?> GetByIdAsync(Guid id, CancellationToken ct = default)
        => await dbContext.Set<T>().FindAsync([id], ct);

    public async Task<IEnumerable<T>> GetAllAsync(CancellationToken ct = default)
        => await dbContext.Set<T>().ToListAsync(ct);

    public async Task AddAsync(T entity, CancellationToken ct = default)
        => await dbContext.Set<T>().AddAsync(entity, ct);

    public void Update(T entity) => dbContext.Set<T>().Update(entity);

    public void Remove(T entity) => dbContext.Set<T>().Remove(entity);
}
