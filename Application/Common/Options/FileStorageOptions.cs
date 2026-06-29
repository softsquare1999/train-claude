namespace Application.Common.Options;

// Bound from the "FileStorage" section of appsettings.json.
public sealed class FileStorageOptions
{
    public const string SectionName = "FileStorage";

    // Storage provider. Currently "Database" (bytea). Reserved for future "FileSystem"/"ObjectStorage".
    public string Provider { get; set; } = "Database";

    // Maximum allowed file size in bytes (default 20 MB).
    public long MaxFileSizeBytes { get; set; } = 20L * 1024 * 1024;

    // Allowed file extensions (including the leading dot, e.g. ".pdf"). Empty = allow all.
    public string[] AllowedExtensions { get; set; } = [];
}
