using Domain.Entities;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace Persistense.Configurations;

public class AttachmentConfiguration : BaseConfiguration<Attachment>
{
    public const string IdSequenceName = "attachment_id_seq";

    public override void Configure(EntityTypeBuilder<Attachment> builder)
    {
        // This entity intentionally has NO uuid column, so we do NOT call base.Configure
        // (which maps uuid + a unique index). Map the audit fields here instead, and ignore uuid.
        builder.Ignore(e => e.Uuid);

        builder.Property(e => e.CreatedBy).HasColumnName("created_by").HasMaxLength(255);
        builder.Property(e => e.CreatedDate).HasColumnName("created_date");
        builder.Property(e => e.CreatedProgram).HasColumnName("created_program").HasMaxLength(50);
        builder.Property(e => e.UpdatedBy).HasColumnName("updated_by").HasMaxLength(255);
        builder.Property(e => e.UpdatedDate).HasColumnName("updated_date");
        builder.Property(e => e.UpdatedProgram).HasColumnName("updated_program").HasMaxLength(50);

        builder.Property(e => e.CreatedBy).Metadata.SetAfterSaveBehavior(PropertySaveBehavior.Ignore);
        builder.Property(e => e.CreatedDate).Metadata.SetAfterSaveBehavior(PropertySaveBehavior.Ignore);
        builder.Property(e => e.CreatedProgram).Metadata.SetAfterSaveBehavior(PropertySaveBehavior.Ignore);

        builder.ToTable("su_attachment");

        builder.HasKey(e => e.Id);
        builder.Property(e => e.Id)
            .HasColumnName("id")
            .HasDefaultValueSql($"nextval('{IdSequenceName}')")
            .ValueGeneratedOnAdd();

        builder.Property(e => e.OwnerType).HasColumnName("owner_type").HasMaxLength(50).IsRequired();
        builder.Property(e => e.OwnerId).HasColumnName("owner_id").IsRequired();
        builder.Property(e => e.OriginalFileName).HasColumnName("original_file_name").HasMaxLength(255).IsRequired();
        builder.Property(e => e.ContentType).HasColumnName("content_type").HasMaxLength(150).IsRequired();
        builder.Property(e => e.FileSize).HasColumnName("file_size").IsRequired();
        builder.Property(e => e.Content).HasColumnName("content").HasColumnType("bytea").IsRequired();
        builder.Property(e => e.Category).HasColumnName("category").HasMaxLength(50);
        builder.Property(e => e.Seq).HasColumnName("seq");
        builder.Property(e => e.Active)
            .HasColumnName("active_flag")
            .HasMaxLength(1)
            .IsRequired()
            .HasConversion(v => v ? "Y" : "N", v => v == "Y");

        builder.HasIndex(e => new { e.OwnerType, e.OwnerId });
    }
}
