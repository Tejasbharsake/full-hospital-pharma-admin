using Microsoft.AspNetCore.Mvc;
using HospitalPharma.Api.Models;
using HospitalPharma.Api.Services;

namespace HospitalPharma.Api.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class AiCopilotController : ControllerBase
    {
        private readonly StateService _stateService;

        public AiCopilotController(StateService stateService)
        {
            _stateService = stateService;
        }

        [HttpPost("chat")]
        public IActionResult SendChatMessage([FromBody] ChatMessageRequest request)
        {
            if (string.IsNullOrWhiteSpace(request.Text))
            {
                return BadRequest(new { Message = "Message text is required." });
            }

            // Record user message
            _stateService.ChatHistory.Add(new ChatMessage
            {
                Sender = "user",
                Text = request.Text,
                Timestamp = DateTime.UtcNow
            });

            // Simulate AI Clinical Copilot rules engine
            string query = request.Text.ToLower();
            string aiReply = "Understood. I have initiated a background query across the EHR, CRM, and Supply Chain databases. I can help you search files, update patient charts, book consultation slots, or schedule drug batch dispatches. What is your next instruction?";
            List<ChatAction> actions = new();

            if (query.Contains("bed") || query.Contains("icu") || query.Contains("allocate"))
            {
                aiReply = "I've checked the IPD Ward Management status. ICU Bed 08 is currently open. Would you like me to reserve it for the emergency patient arriving in 4 minutes?";
                actions.Add(new ChatAction { Label = "Reserve Bed ICU-08", ActionCode = "reserve_bed" });
                actions.Add(new ChatAction { Label = "Show Bed Grid", ActionCode = "go_to_ipd" });
            }
            else if (query.Contains("insulin") || query.Contains("stock") || query.Contains("pharma"))
            {
                aiReply = "We have 7 vials of Insulin Glargine left at Pharmacy Block A. I can auto-draft a purchase order to Pfizer Distribution Corp for 100 vials to replenish safety levels.";
                actions.Add(new ChatAction { Label = "Draft Purchase Order", ActionCode = "draft_po" });
                actions.Add(new ChatAction { Label = "View Pharmacy Inventory", ActionCode = "go_to_pharmacy" });
            }
            else if (query.Contains("schedule") || query.Contains("doctor"))
            {
                aiReply = "Dr. Evelyn Sterling has 3 consults booked for the afternoon. Dr. Alistair Vance is available in Radiology for specialized CT review if required.";
                actions.Add(new ChatAction { Label = "View Doctor Calendar", ActionCode = "go_to_doctors" });
            }

            var aiResponse = new ChatMessage
            {
                Sender = "ai",
                Text = aiReply,
                Timestamp = DateTime.UtcNow,
                Actions = actions.Count > 0 ? actions : null
            };

            _stateService.ChatHistory.Add(aiResponse);
            _stateService.SaveChanges();
            return Ok(aiResponse);
        }

        [HttpPost("execute-action")]
        public IActionResult ExecuteAction([FromBody] ExecuteActionRequest request)
        {
            switch (request.ActionCode)
            {
                case "reserve_bed":
                    _stateService.Notifications.Add(new MedicalNotification
                    {
                        Id = "n_" + Guid.NewGuid().ToString("N"),
                        Type = "success",
                        Title = "ICU Bed Allocated",
                        Message = "ICU Bed 08 successfully allocated to Emergency Patient Trauma Case #104.",
                        Module = "ipd",
                        Read = false
                    });
                    _stateService.SaveChanges();
                    return Ok(new { Reply = "✅ ICU Bed 08 successfully allocated. Team notified via ICU Token Display." });

                case "draft_po":
                    // Restock Lantus
                    var insulin = _stateService.Medications.FirstOrDefault(m => m.Id == "m1");
                    if (insulin != null)
                    {
                        insulin.Stock = 107;
                    }
                    _stateService.Notifications.Add(new MedicalNotification
                    {
                        Id = "n_" + Guid.NewGuid().ToString("N"),
                        Type = "success",
                        Title = "Purchase Order Drafted",
                        Message = "PO #7781 generated for Pfizer Distribution Corp (100 Insulin vials). Pending Finance signoff.",
                        Module = "billing",
                        Read = false
                    });
                    _stateService.SaveChanges();
                    return Ok(new { Reply = "✅ PO #7781 drafted for Pfizer Distribution. The draft is now available in your Billing & Invoices tab." });

                default:
                    return BadRequest(new { Message = $"Action code {request.ActionCode} is not recognized." });
            }
        }
    }

    public class ChatMessageRequest
    {
        public string Text { get; set; } = string.Empty;
    }

    public class ExecuteActionRequest
    {
        public string ActionCode { get; set; } = string.Empty;
    }
}
