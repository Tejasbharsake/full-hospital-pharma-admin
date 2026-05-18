namespace HospitalPharma.Api.Models
{
    public class Doctor
    {
        public string Id { get; set; } = string.Empty;
        public string Name { get; set; } = string.Empty;
        public string Specialty { get; set; } = string.Empty;
        public string Avatar { get; set; } = string.Empty;
        public string Status { get; set; } = "offline"; // consulting, in-surgery, offline
        public double Rating { get; set; }
        public int PatientsToday { get; set; }
        public string WaitTime { get; set; } = "0 mins";
        public string NurseAssigned { get; set; } = "None";
        public List<ScheduleBlock> ActiveSchedules { get; set; } = new();
    }

    public class ScheduleBlock
    {
        public string SlotName { get; set; } = string.Empty; // Morning, Mid-Day, Evening Emergency
        public string Timing { get; set; } = string.Empty;
        public int ActiveCases { get; set; }
        public string Status { get; set; } = "STANDBY"; // COMPLETED, RUNNING, STANDBY
    }
}
