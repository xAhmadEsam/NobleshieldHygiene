using NobleShield.Domain.Entities;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace NobleShield.Infrastructure.Persistence.Configurations
{
    public class CertificateTemplateConfiguration : IEntityTypeConfiguration<CertificateTemplate>
    {
        public void Configure(EntityTypeBuilder<CertificateTemplate> builder)
        {
            builder.ToTable("CertificateTemplates");

            builder.HasKey(t => t.Id);

            builder.Property(t => t.Id)
                .UseIdentityColumn(1, 1);

            builder.Property(t => t.Name)
                .HasMaxLength(100)
                .IsUnicode(true)
                .IsRequired();

            builder.Property(t => t.ArabicTemplatePath)
                .HasMaxLength(300)
                .IsUnicode(false)
                .IsRequired();

            builder.Property(t => t.EnglishTemplatePath)
                .HasMaxLength(300)
                .IsUnicode(false)
                .IsRequired();

            builder.Property(t => t.CreatedAt)
                .HasPrecision(0)
                .IsRequired();

            builder.Property(t => t.UpdatedAt)
                .HasPrecision(0)
                .IsRequired(false);

            builder.Property(t => t.DeletedAt)
                .HasPrecision(0)
                .IsRequired(false);

            // Global Query Filter - Soft Delete
            builder.HasQueryFilter(t => t.DeletedAt == null);
        }
    }
}