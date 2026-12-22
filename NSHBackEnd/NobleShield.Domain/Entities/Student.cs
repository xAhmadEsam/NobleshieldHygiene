namespace NobleShield.Domain.Entities
{
    public class Student
    {
        public int Id { get; set; }

        public Guid VerificationCode { get; private set; } = Guid.NewGuid();

        public required string FullNameAr { get; set; }

        public required string FullNameEn { get; set; }

        public DateTime CreatedAt { get; private set; } = DateTime.UtcNow;

        public DateTime? UpdatedAt { get; set; }

        public DateTime? DeletedAt { get; set; }

        public ICollection<Certificate> Certificates { get; set; } = new List<Certificate>();
    }
}