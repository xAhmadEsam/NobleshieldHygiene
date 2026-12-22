using NobleShield.Domain.Entities;
using Microsoft.EntityFrameworkCore;

namespace NobleShield.Infrastructure.Persistence
{
    public class ApplicationDbContext : DbContext{ public ApplicationDbContext(DbContextOptions<ApplicationDbContext> options) : base(options) { }
        public DbSet<Student> Students => Set<Student>();

        public DbSet<Certificate> Certificates => Set<Certificate>();

        public DbSet<CertificateTemplate> CertificateTemplates => Set<CertificateTemplate>();

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);

            modelBuilder.ApplyConfigurationsFromAssembly(typeof(ApplicationDbContext).Assembly);
        }
    }
}