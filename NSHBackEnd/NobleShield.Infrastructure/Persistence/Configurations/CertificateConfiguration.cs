using NobleShield.Domain.Entities;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace NobleShield.Infrastructure.Persistence.Configurations
{
    public class CertificateConfiguration : IEntityTypeConfiguration<Certificate>
    {
        public void Configure(EntityTypeBuilder<Certificate> builder)
        {
            builder.ToTable("Certificates", table =>
            {
                table.HasCheckConstraint("CK_Certificates_Level", "[Level] > 0");

                table.HasCheckConstraint("CK_Certificates_ExpiryDate", "[ExpiryDate] IS NULL OR [ExpiryDate] > [StartDate]");
            });

            builder.HasKey(c => c.Id);

            builder.Property(c => c.Id)
                .UseIdentityColumn(1, 1);

            builder.Property(c => c.VerificationCode)
                .IsRequired();

            builder.HasIndex(c => c.VerificationCode)
                .IsUnique();

            builder.Property(c => c.CertificateNumber)
                .HasMaxLength(20)
                .IsUnicode(false)
                .IsRequired();

            builder.HasIndex(c => c.CertificateNumber)
                .IsUnique();

            builder.Property(c => c.StudentNameAr)
                .HasMaxLength(150)
                .IsUnicode(true)
                .IsRequired();

            builder.Property(c => c.StudentNameEn)
                .HasMaxLength(150)
                .IsUnicode(true)
                .IsRequired();

            builder.Property(c => c.CourseNameAr)
                .HasMaxLength(250)
                .IsUnicode(true)
                .IsRequired();

            builder.Property(c => c.CourseNameEn)
                .HasMaxLength(250)
                .IsUnicode(true)
                .IsRequired();

            builder.Property(c => c.Level)
                .HasColumnType("tinyint")
                .IsRequired();

            builder.Property(c => c.StartDate)
                .HasColumnType("date")
                .IsRequired();

            builder.Property(c => c.ExpiryDate)
                .HasColumnType("date")
                .IsRequired(false);

            builder.Property(c => c.CreatedAt)
                .HasPrecision(0)
                .IsRequired();

            builder.Property(c => c.UpdatedAt)
                .HasPrecision(0)
                .IsRequired(false);

            builder.Property(c => c.DeletedAt)
                .HasPrecision(0)
                .IsRequired(false);

            builder.HasOne(c => c.Student)
                .WithMany(s => s.Certificates)
                .HasForeignKey(c => c.StudentId)
                .OnDelete(DeleteBehavior.Restrict);

            builder.HasOne(c => c.CertificateTemplate)
                .WithMany(t => t.Certificates)
                .HasForeignKey(c => c.CertificateTemplateId)
                .OnDelete(DeleteBehavior.Restrict);

            // Global Query Filter
            builder.HasQueryFilter(c => c.DeletedAt == null);
        }
    }
}