namespace HospitalPharma.Api.Models
{
    public class Invoice
    {
        public string Id { get; set; } = string.Empty;
        public string PatientName { get; set; } = string.Empty;
        public string Date { get; set; } = string.Empty;
        public decimal TotalAmount { get; set; }
        public decimal GstAmount { get; set; }
        public decimal InsuranceShare { get; set; }
        public decimal NetPayable { get; set; }
        public string Status { get; set; } = "pending"; // settled, pending, draft-po
        public string PaymentMode { get; set; } = "None";
    }
}
