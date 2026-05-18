using Microsoft.EntityFrameworkCore;
using HospitalPharma.Api.Models;

namespace HospitalPharma.Api.Data
{
    public class HospitalDbContext : DbContext
    {
        public HospitalDbContext(DbContextOptions<HospitalDbContext> options) : base(options)
        {
        }

        public DbSet<Patient> Patients { get; set; } = null!;
        public DbSet<Doctor> Doctors { get; set; } = null!;
        public DbSet<Medication> Medications { get; set; } = null!;
        public DbSet<Invoice> Invoices { get; set; } = null!;
        public DbSet<MedicalNotification> Notifications { get; set; } = null!;
        public DbSet<ChatMessage> ChatMessages { get; set; } = null!;

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);

            // Use a dedicated Postgres schema to isolate hospital tables
            modelBuilder.HasDefaultSchema("hospital");

            // Configure entity keys and sub-table relations
            modelBuilder.Entity<Patient>(entity =>
            {
                entity.HasKey(e => e.Id);
                entity.OwnsMany(e => e.ClinicalHistory, ch =>
                {
                    ch.WithOwner().HasForeignKey("PatientId");
                    ch.Property<int>("Id").ValueGeneratedOnAdd();
                    ch.HasKey("Id");
                });
            });

            modelBuilder.Entity<Doctor>(entity =>
            {
                entity.HasKey(e => e.Id);
                entity.OwnsMany(e => e.ActiveSchedules, s =>
                {
                    s.WithOwner().HasForeignKey("DoctorId");
                    s.Property<int>("Id").ValueGeneratedOnAdd();
                    s.HasKey("Id");
                });
            });

            modelBuilder.Entity<Medication>(entity =>
            {
                entity.HasKey(e => e.Id);
            });

            modelBuilder.Entity<Invoice>(entity =>
            {
                entity.HasKey(e => e.Id);
            });

            modelBuilder.Entity<MedicalNotification>(entity =>
            {
                entity.HasKey(e => e.Id);
            });

            modelBuilder.Entity<ChatMessage>(entity =>
            {
                entity.HasKey(e => e.Timestamp); // Mocking timestamp as key for simplicity
                entity.OwnsMany(e => e.Actions, a =>
                {
                    a.WithOwner().HasForeignKey("ChatMessageTimestamp");
                    a.Property<int>("Id").ValueGeneratedOnAdd();
                    a.HasKey("Id");
                });
            });
        }
    }
}
