using Microsoft.AspNetCore.Mvc;
using HospitalPharma.Api.Models;
using HospitalPharma.Api.Services;

namespace HospitalPharma.Api.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class BillingController : ControllerBase
    {
        private readonly StateService _stateService;

        public BillingController(StateService stateService)
        {
            _stateService = stateService;
        }

        [HttpGet("invoices")]
        public IActionResult GetInvoices()
        {
            return Ok(_stateService.Invoices.ToList());
        }

        [HttpGet("invoices/{id}")]
        public IActionResult GetInvoiceById(string id)
        {
            var invoice = _stateService.Invoices.FirstOrDefault(i => i.Id == id);
            if (invoice == null) return NotFound(new { Message = "Invoice not found." });
            return Ok(invoice);
        }

        [HttpPost("invoices/{id}/settle")]
        public IActionResult SettleInvoice(string id, [FromBody] SettleRequest request)
        {
            var invoice = _stateService.Invoices.FirstOrDefault(i => i.Id == id);
            if (invoice == null) return NotFound(new { Message = "Invoice not found." });

            invoice.Status = "settled";
            invoice.PaymentMode = request.PaymentMode;

            _stateService.Notifications.Add(new MedicalNotification
            {
                Id = "n_" + Guid.NewGuid().ToString("N"),
                Type = "success",
                Title = "Invoice Settled",
                Message = $"Payment of $ {invoice.NetPayable} received successfully. Receipt generated via {request.PaymentMode}.",
                Module = "billing",
                Read = false
            });

            _stateService.SaveChanges();

            return Ok(invoice);
        }

        [HttpPost("invoices/po-draft")]
        public IActionResult CreatePoDraft([FromBody] Invoice request)
        {
            request.Id = $"PO-{Guid.NewGuid().ToString().Substring(0, 8).ToUpper()}";
            request.Status = "draft-po";
            request.Date = DateTime.UtcNow.ToString("dd/MM/yyyy");
            request.GstAmount = request.TotalAmount * 0.18m;
            request.NetPayable = request.TotalAmount + request.GstAmount;

            _stateService.Invoices.Add(request);

            _stateService.SaveChanges();

            return CreatedAtAction(nameof(GetInvoiceById), new { id = request.Id }, request);
        }

        [HttpPost("invoices/{id}/release-po")]
        public IActionResult ReleasePo(string id)
        {
            var po = _stateService.Invoices.FirstOrDefault(i => i.Id == id);
            if (po == null) return NotFound(new { Message = "PO not found." });

            po.Status = "settled"; // marked as settled once released & dispatched

            _stateService.Notifications.Add(new MedicalNotification
            {
                Id = "n_" + Guid.NewGuid().ToString("N"),
                Type = "success",
                Title = "Procurement PO Transmitted",
                Message = $"PO {po.Id} successfully released. Supplier notified to dispatch drug crates.",
                Module = "pharmacy",
                Read = false
            });

            _stateService.SaveChanges();

            return Ok(po);
        }
    }

    public class SettleRequest
    {
        public string PaymentMode { get; set; } = "Aegis Wallet";
    }
}
