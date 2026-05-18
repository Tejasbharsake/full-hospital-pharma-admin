using Microsoft.AspNetCore.Mvc;
using HospitalPharma.Api.Models;
using HospitalPharma.Api.Services;

namespace HospitalPharma.Api.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class PharmacyController : ControllerBase
    {
        private readonly StateService _stateService;

        public PharmacyController(StateService stateService)
        {
            _stateService = stateService;
        }

        [HttpGet("inventory")]
        public IActionResult GetMedications([FromQuery] bool? lowStockOnly)
        {
            var meds = _stateService.Medications.AsQueryable();

            if (lowStockOnly == true)
            {
                meds = meds.Where(m => m.Stock < 10);
            }

            return Ok(meds.ToList());
        }

        [HttpGet("medications/{id}")]
        public IActionResult GetMedicationById(string id)
        {
            var med = _stateService.Medications.FirstOrDefault(m => m.Id == id);
            if (med == null) return NotFound(new { Message = "Medication not found." });
            return Ok(med);
        }

        [HttpPost("scan-barcode")]
        public IActionResult ScanBarcode([FromBody] BarcodeScanRequest? request = null)
        {
            string barcode = request?.BarcodeRaw ?? "";
            
            // If empty (simulating the client-side scan triggering), pick a random medication from the database
            if (string.IsNullOrEmpty(barcode))
            {
                var allMeds = _stateService.Medications.ToList();
                if (allMeds.Any())
                {
                    // Prioritize scanning low-stock items to make the dashboard alerts interactive!
                    var randomMed = allMeds.FirstOrDefault(m => m.Stock < 10) ?? allMeds[new Random().Next(allMeds.Count)];
                    barcode = randomMed.Id;
                }
            }

            // Decodes a raw scan string (e.g. BCH-PF-1102) to match standard stock
            var med = _stateService.Medications.FirstOrDefault(m => m.BatchCode == barcode || m.Id == barcode);
            if (med == null)
            {
                return NotFound(new { Message = "RFID/Barcode not matched in standard logistics database." });
            }

            _stateService.Notifications.Add(new MedicalNotification
            {
                Id = "n_" + Guid.NewGuid().ToString("N"),
                Type = "success",
                Title = "RFID Scan Decoded",
                Message = $"Product: {med.Name} ({med.BatchCode}) identified via scanner. Inventory matched.",
                Module = "pharmacy",
                Read = false
            });

            _stateService.SaveChanges();

            return Ok(med);
        }

        [HttpPost("replenish")]
        public IActionResult ReplenishSafetyLevels()
        {
            // Auto draft PO and restock Lantus (m1)
            var insulin = _stateService.Medications.FirstOrDefault(m => m.Id == "m1");
            if (insulin != null && insulin.Stock < 10)
            {
                insulin.Stock = 107;
                insulin.DaysToExpiry = 360;
                insulin.ExpiryDate = DateTime.UtcNow.AddDays(360).ToString("dd/MM/yyyy");
            }

            // Create a purchase order invoice
            var pfizerPo = _stateService.Invoices.FirstOrDefault(i => i.Id == "PO-7781");
            if (pfizerPo == null)
            {
                _stateService.Invoices.Add(new Invoice
                {
                    Id = "PO-7781",
                    PatientName = "Pfizer Distribution Corp (Supplier)",
                    Date = DateTime.UtcNow.ToString("dd/MM/yyyy"),
                    TotalAmount = 4250.00m,
                    GstAmount = 765.00m,
                    InsuranceShare = 0m,
                    NetPayable = 5015.00m,
                    Status = "draft-po"
                });
            }

            _stateService.Notifications.Add(new MedicalNotification
            {
                Id = "n_" + Guid.NewGuid().ToString("N"),
                Type = "success",
                Title = "Purchase Order Drafted",
                Message = "PO #7781 generated for Pfizer Distribution Corp (100 Insulin vials). Stock auto-allocated.",
                Module = "billing",
                Read = false
            });

            _stateService.SaveChanges();

            return Ok(new { Message = "Safety stock levels replenished. PO #7781 drafted for Pfizer Corp.", Insulin = insulin });
        }
    }

    public class BarcodeScanRequest
    {
        public string BarcodeRaw { get; set; } = string.Empty;
    }
}
