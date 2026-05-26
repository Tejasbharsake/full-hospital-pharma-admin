using HospitalPharma.Api.Models;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Infrastructure;
using Microsoft.EntityFrameworkCore.Storage;

namespace HospitalPharma.Api.Data
{
    public static class DbSeeder
    {
        public static void Seed(HospitalDbContext context)
        {
            // 1. Ensure database schema and tables are created inside 'hospital' schema
            try
            {
                var script = context.Database.GenerateCreateScript();
                
                // Modify the script to avoid throwing exceptions if tables/indices already exist
                script = script.Replace("CREATE TABLE", "CREATE TABLE IF NOT EXISTS");
                script = script.Replace("CREATE INDEX", "CREATE INDEX IF NOT EXISTS");

                try
                {
                    context.Database.ExecuteSqlRaw(script);
                }
                catch (Exception ex) when (ex.Message.Contains("ChatMessageId") || ex.Message.Contains("ChatAction") || ex.Message.Contains("42703"))
                {
                    Console.WriteLine("[DB Setup] Schema mismatch detected in Chat tables. Recreating chat tables...");
                    context.Database.ExecuteSqlRaw(@"
                        DROP TABLE IF EXISTS hospital.""ChatAction"" CASCADE;
                        DROP TABLE IF EXISTS hospital.""ChatMessages"" CASCADE;
                    ");
                    
                    // Retry execution of script now that the outdated tables are dropped
                    context.Database.ExecuteSqlRaw(script);
                    Console.WriteLine("[DB Setup] Chat tables recreated successfully.");
                }
            }
            catch (Exception ex)
            {
                Console.WriteLine($"[DB Setup] Info: Minor schema sync issue (can be ignored): {ex.Message}");
            }

            // 2. Seed Patients
            if (!context.Patients.Any())
            {
                context.Patients.Add(new Patient
                {
                    Id = "P-9082",
                    Name = "Clara Oswald",
                    Age = 26,
                    Gender = "Female",
                    Status = "ICU",
                    AssignedDoctor = "Dr. Evelyn Sterling",
                    Insurance = "Blue Cross Shield",
                    BloodType = "O Positive (O+)",
                    Allergies = "Penicillin, Latex",
                    LastVisit = "17/05/2026",
                    ClinicalHistory = new()
                    {
                        new() { Timestamp = "May 17, 2026 • 17:40", Title = "MRI Radiology scan signed", Description = "Imaging reviewed by Dr. Vance. Pre-auth settled." },
                        new() { Timestamp = "May 12, 2026 • 10:15", Title = "OPD Intake Checkin", Description = "Checked in for routine blood panel diagnostics." }
                    },
                    LabDocuments = new() { "MRI_Brain_Scan_C Oswald.pdf", "Lab_Hematology_12_05.pdf" }
                });

                context.Patients.Add(new Patient
                {
                    Id = "P-1024",
                    Name = "John Doe",
                    Age = 48,
                    Gender = "Male",
                    Status = "OPD",
                    AssignedDoctor = "Dr. Alistair Vance",
                    Insurance = "Cigna Healthcare",
                    BloodType = "A Positive (A+)",
                    Allergies = "Shellfish",
                    LastVisit = "17/05/2026"
                });

                context.Patients.Add(new Patient
                {
                    Id = "P-4055",
                    Name = "Marcus Brody",
                    Age = 63,
                    Gender = "Male",
                    Status = "OPD",
                    AssignedDoctor = "Dr. Evelyn Sterling",
                    Insurance = "Aetna Clinical",
                    BloodType = "B Positive (B+)",
                    Allergies = "None",
                    LastVisit = "16/05/2026"
                });

                context.Patients.Add(new Patient
                {
                    Id = "P-6071",
                    Name = "Sarah Connor",
                    Age = 39,
                    Gender = "Female",
                    Status = "Discharged",
                    AssignedDoctor = "Dr. Alistair Vance",
                    Insurance = "United Healthcare",
                    BloodType = "O Negative (O-)",
                    Allergies = "Aspirin",
                    LastVisit = "10/05/2026"
                });
            }

            // 3. Seed Doctors
            if (!context.Doctors.Any())
            {
                context.Doctors.Add(new Doctor
                {
                    Id = "D-01",
                    Name = "Dr. Evelyn Sterling",
                    Specialty = "Chief Cardiologist",
                    Avatar = "https://images.unsplash.com/photo-1559839734-2b71ea197ec2",
                    Status = "consulting",
                    Rating = 4.9,
                    PatientsToday = 18,
                    WaitTime = "12 mins",
                    NurseAssigned = "Nurse Evelyn W.",
                    ActiveSchedules = new()
                    {
                        new() { SlotName = "Morning Slot", Timing = "09:00 - 13:00", ActiveCases = 8, Status = "COMPLETED" },
                        new() { SlotName = "Mid-Day Slot", Timing = "14:00 - 18:00", ActiveCases = 3, Status = "RUNNING" },
                        new() { SlotName = "Evening Emergency", Timing = "19:00 - 22:00", ActiveCases = 0, Status = "STANDBY" }
                    }
                });

                context.Doctors.Add(new Doctor
                {
                    Id = "D-02",
                    Name = "Dr. Alistair Vance",
                    Specialty = "Radiologist Lead",
                    Avatar = "https://images.unsplash.com/photo-1622253692010-333f2da6031d",
                    Status = "consulting",
                    Rating = 4.8,
                    PatientsToday = 14,
                    WaitTime = "15 mins",
                    NurseAssigned = "Nurse Alana M.",
                    ActiveSchedules = new()
                    {
                        new() { SlotName = "Morning Slot", Timing = "09:00 - 13:00", ActiveCases = 5, Status = "COMPLETED" }
                    }
                });

                context.Doctors.Add(new Doctor
                {
                    Id = "D-03",
                    Name = "Dr. Sarah Peterson",
                    Specialty = "Emergency Surgeon",
                    Avatar = "https://images.unsplash.com/photo-1594824813573-246434de83fb",
                    Status = "in-surgery",
                    Rating = 5.0,
                    PatientsToday = 6,
                    WaitTime = "0 mins (Trauma)",
                    NurseAssigned = "Nurse Jordan T."
                });

                context.Doctors.Add(new Doctor
                {
                    Id = "D-04",
                    Name = "Dr. Raymond Holt",
                    Specialty = "Neurology Specialist",
                    Avatar = "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d",
                    Status = "offline",
                    Rating = 4.7,
                    PatientsToday = 0,
                    WaitTime = "Offline",
                    NurseAssigned = "None"
                });
            }

            // 4. Seed Medications
            if (!context.Medications.Any())
            {
                context.Medications.Add(new Medication
                {
                    Id = "m1",
                    Name = "Insulin Glargine (Lantus)",
                    BatchCode = "BCH-PF-9022",
                    Stock = 7,
                    ExpiryDate = "12/06/2026",
                    DaysToExpiry = 26,
                    TempLimit = "2°C - 8°C (Refrigerated)",
                    Supplier = "Pfizer Supply Corp",
                    Price = 42.50m
                });

                context.Medications.Add(new Medication
                {
                    Id = "m2",
                    Name = "Paracetamol 500mg (Panadol)",
                    BatchCode = "BCH-NV-4089",
                    Stock = 14200,
                    ExpiryDate = "24/11/2028",
                    DaysToExpiry = 920,
                    TempLimit = "Ambient Temp (<25°C)",
                    Supplier = "Novartis Logistics",
                    Price = 1.20m
                });

                context.Medications.Add(new Medication
                {
                    Id = "m3",
                    Name = "Amoxicillin 250mg Suspension",
                    BatchCode = "BCH-GSK-0021",
                    Stock = 310,
                    ExpiryDate = "15/09/2026",
                    DaysToExpiry = 120,
                    TempLimit = "Ambient Temp (<25°C)",
                    Supplier = "GSK Medical Distribution",
                    Price = 8.90m
                });

                context.Medications.Add(new Medication
                {
                    Id = "m4",
                    Name = "Atorvastatin 20mg (Lipitor)",
                    BatchCode = "BCH-PF-1102",
                    Stock = 80,
                    ExpiryDate = "01/07/2026",
                    DaysToExpiry = 45,
                    TempLimit = "Ambient Temp (<25°C)",
                    Supplier = "Pfizer Supply Corp",
                    Price = 24.00m
                });
            }

            // 5. Seed Invoices
            if (!context.Invoices.Any())
            {
                context.Invoices.Add(new Invoice
                {
                    Id = "INV-8890",
                    PatientName = "Clara Oswald (EHR: P-9082)",
                    Date = "17/05/2026",
                    TotalAmount = 1800.00m,
                    GstAmount = 324.00m,
                    InsuranceShare = 1600.00m,
                    NetPayable = 524.00m,
                    Status = "pending",
                    PaymentMode = "Aegis Wallet"
                });

                context.Invoices.Add(new Invoice
                {
                    Id = "INV-4412",
                    PatientName = "John Doe (EHR: P-1024)",
                    Date = "17/05/2026",
                    TotalAmount = 120.00m,
                    GstAmount = 21.60m,
                    InsuranceShare = 90.00m,
                    NetPayable = 51.60m,
                    Status = "settled",
                    PaymentMode = "Credit Card / Visa"
                });

                context.Invoices.Add(new Invoice
                {
                    Id = "PO-7781",
                    PatientName = "Pfizer Distribution Corp (Supplier)",
                    Date = "17/05/2026",
                    TotalAmount = 4250.00m,
                    GstAmount = 765.00m,
                    InsuranceShare = 0m,
                    NetPayable = 5015.00m,
                    Status = "draft-po"
                });
            }

            // 6. Seed Notifications
            if (!context.Notifications.Any())
            {
                context.Notifications.Add(new MedicalNotification
                {
                    Id = "n1",
                    Type = "critical",
                    Title = "Emergency Admission",
                    Message = "Trauma Case #104 arriving via Ambulance 03 in 4 mins. Severe respiratory distress. Team Red dispatched.",
                    Time = "Just now",
                    Read = false,
                    Module = "emergency"
                });

                context.Notifications.Add(new MedicalNotification
                {
                    Id = "n2",
                    Type = "warning",
                    Title = "Low Pharmacy Inventory",
                    Message = "Insulin Glargine (Lantus) stock is below critical safety threshold (7 vials left).",
                    Time = "12m ago",
                    Read = false,
                    Module = "pharmacy"
                });

                context.Notifications.Add(new MedicalNotification
                {
                    Id = "n3",
                    Type = "success",
                    Title = "Lab Report Released",
                    Message = "MRI Scan for patient Clara Oswald (ID: P-9082) is ready and signed by Dr. Vance.",
                    Time = "1h ago",
                    Read = true,
                    Module = "laboratory"
                });
            }

            // Save modifications
            context.SaveChanges();
        }
    }
}
