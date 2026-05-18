namespace HospitalPharma.Api.Models
{
    public class MedicalNotification
    {
        public string Id { get; set; } = string.Empty;
        public string Type { get; set; } = "info"; // info, success, warning, critical
        public string Title { get; set; } = string.Empty;
        public string Message { get; set; } = string.Empty;
        public string Time { get; set; } = "Just now";
        public bool Read { get; set; }
        public string Module { get; set; } = "general";
    }
}
