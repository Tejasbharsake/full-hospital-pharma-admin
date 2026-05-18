namespace HospitalPharma.Api.Models
{
    public class Medication
    {
        public string Id { get; set; } = string.Empty;
        public string Name { get; set; } = string.Empty;
        public string BatchCode { get; set; } = string.Empty;
        public int Stock { get; set; }
        public string ExpiryDate { get; set; } = string.Empty;
        public int DaysToExpiry { get; set; }
        public string TempLimit { get; set; } = "Ambient Temp (<25°C)";
        public string Supplier { get; set; } = string.Empty;
        public decimal Price { get; set; }
    }
}
