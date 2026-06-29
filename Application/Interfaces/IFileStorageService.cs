using Domain.Entities;

namespace Application.Interfaces;

public interface IFileStorageService
{
    Task<StoredFile> StoreAsync(byte[] content, string fileName, string contentType, CancellationToken cancellationToken = default);
    Task<byte[]> RetrieveAsync(Attachment attachment, CancellationToken cancellationToken = default);
    Task RemoveAsync(Attachment attachment, CancellationToken cancellationToken = default);
}

public sealed record StoredFile(byte[] Content, long Size, string ContentType, string OriginalFileName);
