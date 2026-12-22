namespace NobleShield.Domain.Entities
{
    public class Certificate
    {
        public int Id { get; set; }

        public int StudentId { get; set; }

        public int CertificateTemplateId { get; set; }

        public Guid VerificationCode { get; private set; } = Guid.NewGuid();

        public required string CertificateNumber { get; set; }

        public required string StudentNameAr { get; set; }

        public required string StudentNameEn { get; set; }

        public required string CourseNameAr { get; set; }

        public required string CourseNameEn { get; set; }

        public byte Level { get; set; }

        public DateOnly StartDate { get; set; }

        public DateOnly? ExpiryDate { get; set; }

        public DateTime CreatedAt { get; private set; } = DateTime.UtcNow;

        public DateTime? UpdatedAt { get; set; }

        public DateTime? DeletedAt { get; set; }

        public Student Student { get; set; } = null!;

        public CertificateTemplate CertificateTemplate { get; set; } = null!;
    }
}