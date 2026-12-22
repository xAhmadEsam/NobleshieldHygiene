using NobleShield.Domain.Entities;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace NobleShield.Infrastructure.Persistence.Configurations
{
    public class StudentConfiguration : IEntityTypeConfiguration<Student>
    {
        public void Configure(EntityTypeBuilder<Student> builder)
        {        
            builder.ToTable("Students");

            builder.HasKey(s => s.Id);

            builder.Property(s => s.Id)
                .UseIdentityColumn(1, 1);

            builder.Property(s => s.VerificationCode)
                .IsRequired();

            builder.HasIndex(s => s.VerificationCode)
                .IsUnique();

            builder.Property(s => s.FullNameAr)
                .HasMaxLength(150)
                .IsUnicode(true)
                .IsRequired();

            builder.Property(s => s.FullNameEn)
                .HasMaxLength(150)
                .IsUnicode(true)
                .IsRequired();

            builder.Property(s => s.CreatedAt)
                .HasPrecision(0)
                .IsRequired();

            builder.Property(s => s.UpdatedAt)
                .HasPrecision(0)
                .IsRequired(false);

            builder.Property(s => s.DeletedAt)
                .HasPrecision(0)
                .IsRequired(false);

            // Global Query Filter - Soft Delete
            builder.HasQueryFilter(s => s.DeletedAt == null);
        }
    }
}