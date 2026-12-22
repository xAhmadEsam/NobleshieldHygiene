namespace NobleShield.Domain.Entities
{
    public class CertificateTemplate
    {
        public int Id { get; set; }

        public required string Name { get; set; }

        public required string ArabicTemplatePath { get; set; }

        public required string EnglishTemplatePath { get; set; }

        public DateTime CreatedAt { get; private set; } = DateTime.UtcNow;

        public DateTime? UpdatedAt { get; set; }

        public DateTime? DeletedAt { get; set; }

        public ICollection<Certificate> Certificates { get; set; } = new List<Certificate>();
    }
}