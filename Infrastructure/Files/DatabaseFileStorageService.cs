using Application.Interfaces;
using Domain.Entities;

namespace Infrastructure.Files;

// Stores file bytes directly in the database (the Attachment.Content bytea column).
// Kept behind IFileStorageService so a filesystem/object-storage provider can replace it later.
public sealed class DatabaseFileStorageService : IFileStorageService
{
    public Task<StoredFile> StoreAsync(byte[] content, string fileName, string contentType, CancellationToken cancellationToken = default)
        => Task.FromResult(new StoredFile(content, content?.LongLength ?? 0, contentType, fileName));

    public Task<byte[]> RetrieveAsync(Attachment attachment, CancellationToken cancellationToken = default)
        => Task.FromResult(attachment.Content);

    // No-op: the bytes are deleted together with the row.
    public Task RemoveAsync(Attachment attachment, CancellationToken cancellationToken = default)
        => Task.CompletedTask;
}
