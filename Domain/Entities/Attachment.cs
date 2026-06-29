namespace Domain.Entities;

// Central attachment row. One file = one row. Files are linked to their owner record
// by (OwnerType + OwnerId), so many files can share the same owner.
// Inherits EntityBase for audit fields only — the uuid column is intentionally ignored
// in AttachmentConfiguration (see AttachmentConfiguration).
public class Attachment : EntityBase
{
    public long Id { get; set; }

    // Owner discriminator, e.g. "DEMO_TMP" (see OwnerTypes).
    public string OwnerType { get; set; } = string.Empty;

    // Bigint id of the owning record (NOT a uuid).
    public long OwnerId { get; set; }

    public string OriginalFileName { get; set; } = string.Empty;
    public string ContentType { get; set; } = string.Empty;
    public long FileSize { get; set; }

    // Raw file bytes (stored in a bytea column).
    public byte[] Content { get; set; } = [];

    // Optional document classification, e.g. "ID_CARD", "CONTRACT".
    public string? Category { get; set; }

    // Optional display order.
    public short? Seq { get; set; }

    // Soft-delete flag: true = visible, false = removed.
    public bool Active { get; set; } = true;
}
