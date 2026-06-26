using Domain.Entities;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace Persistense.Configurations;

public class DemoTmpConfiguration : BaseConfiguration<DemoTmp>
{
    public const string IdSequenceName = "demo_tmp_id_seq";

    public override void Configure(EntityTypeBuilder<DemoTmp> builder)
    {
        base.Configure(builder);

        builder.ToTable("demo_tmp");

        builder.HasKey(e => e.Id);
        builder.Property(e => e.Id)
            .HasColumnName("id")
            .HasDefaultValueSql($"nextval('{IdSequenceName}')")
            .ValueGeneratedOnAdd();

        builder.Property(e => e.RequestNo).HasColumnName("request_no").HasMaxLength(50).IsRequired();
        builder.HasIndex(e => e.RequestNo).IsUnique();

        builder.Property(e => e.TitleTh).HasColumnName("title_th").HasMaxLength(255).IsRequired();
        builder.Property(e => e.TitleEn).HasColumnName("title_en").HasMaxLength(255);
        builder.Property(e => e.ServiceType).HasColumnName("service_type").HasMaxLength(50).IsRequired();
        builder.Property(e => e.RequestDate).HasColumnName("request_date");
        builder.Property(e => e.RefRequestNo).HasColumnName("ref_request_no").HasMaxLength(50);
        builder.Property(e => e.RequestStatus).HasColumnName("request_status").HasMaxLength(50).IsRequired();
        builder.Property(e => e.Detail).HasColumnName("detail").HasMaxLength(2000);
        builder.Property(e => e.RefNo).HasColumnName("ref_no").HasColumnType("numeric(18,2)");
        builder.Property(e => e.IsActive).HasColumnName("is_active").HasDefaultValue(true);
    }
}
