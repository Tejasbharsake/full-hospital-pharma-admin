using HospitalPharma.Api.Data;
using HospitalPharma.Api.Models;
using Microsoft.EntityFrameworkCore;

namespace HospitalPharma.Api.Services
{
    public class StateService
    {
        private readonly HospitalDbContext _context;

        public StateService(HospitalDbContext context)
        {
            _context = context;
        }

        // Return the EF Core DbSets directly so LINQ queries from the controllers work seamlessly
        public DbSet<Patient> Patients => _context.Patients;
        public DbSet<Doctor> Doctors => _context.Doctors;
        public DbSet<Medication> Medications => _context.Medications;
        public DbSet<Invoice> Invoices => _context.Invoices;
        public DbSet<MedicalNotification> Notifications => _context.Notifications;
        public DbSet<ChatMessage> ChatHistory => _context.ChatMessages;

        // Persist all trackable entity changes to the live Supabase PostgreSQL database
        public void SaveChanges()
        {
            _context.SaveChanges();
        }
    }
}
