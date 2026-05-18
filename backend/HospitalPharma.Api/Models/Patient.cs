namespace HospitalPharma.Api.Models
{
    public class Patient
    {
        public string Id { get; set; } = string.Empty;
        public string Name { get; set; } = string.Empty;
        public int Age { get; set; }
        public string Gender { get; set; } = string.Empty;
        public string Status { get; set; } = "OPD"; // ICU, OPD, Discharged
        public string AssignedDoctor { get; set; } = "Dr. Evelyn Sterling";
        public string Insurance { get; set; } = "Self Pay";
        public string BloodType { get; set; } = string.Empty;
        public string Allergies { get; set; } = "None";
        public string LastVisit { get; set; } = string.Empty;
        public List<ClinicalEvent> ClinicalHistory { get; set; } = new();
        public List<string> LabDocuments { get; set; } = new();
    }

    public class ClinicalEvent
    {
        public string Timestamp { get; set; } = string.Empty;
        public string Title { get; set; } = string.Empty;
        public string Description { get; set; } = string.Empty;
    }
}
