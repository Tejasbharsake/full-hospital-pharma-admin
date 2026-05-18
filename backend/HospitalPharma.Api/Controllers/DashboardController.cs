using Microsoft.AspNetCore.Mvc;
using HospitalPharma.Api.Services;

namespace HospitalPharma.Api.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class DashboardController : ControllerBase
    {
        private readonly StateService _stateService;

        public DashboardController(StateService stateService)
        {
            _stateService = stateService;
        }

        [HttpGet("stats")]
        public IActionResult GetStats()
        {
            int activePatientsCount = _stateService.Patients.Count(p => p.Status != "Discharged");
            int activeDoctors = _stateService.Doctors.Count(d => d.Status != "offline");
            int lowStockAlerts = _stateService.Medications.Count(m => m.Stock < 10);
            decimal dailyRevenue = _stateService.Invoices.Where(i => i.Status == "settled").Sum(i => i.NetPayable);

            return Ok(new
            {
                ActivePatients = activePatientsCount,
                DoctorsOnDuty = activeDoctors,
                PharmacyStockAlerts = lowStockAlerts,
                DailyRevenue = dailyRevenue
            });
        }

        [HttpGet("notifications")]
        public IActionResult GetNotifications()
        {
            var notifs = _stateService.Notifications.OrderByDescending(n => n.Id).ToList();
            return Ok(notifs);
        }

        [HttpPut("notifications/read-all")]
        public IActionResult MarkAllAsRead()
        {
            foreach (var n in _stateService.Notifications)
            {
                n.Read = true;
            }
            _stateService.SaveChanges();
            return NoContent();
        }
    }
}
