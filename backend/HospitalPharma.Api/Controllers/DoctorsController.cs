using Microsoft.AspNetCore.Mvc;
using HospitalPharma.Api.Models;
using HospitalPharma.Api.Services;

namespace HospitalPharma.Api.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class DoctorsController : ControllerBase
    {
        private readonly StateService _stateService;

        public DoctorsController(StateService stateService)
        {
            _stateService = stateService;
        }

        [HttpGet]
        public IActionResult GetDoctors()
        {
            return Ok(_stateService.Doctors.ToList());
        }

        [HttpGet("{id}/schedule")]
        public IActionResult GetDoctorSchedule(string id)
        {
            var doctor = _stateService.Doctors.FirstOrDefault(d => d.Id == id);
            if (doctor == null) return NotFound(new { Message = "Practitioner not found." });
            return Ok(doctor.ActiveSchedules);
        }

        [HttpPut("{id}/duty-status")]
        public IActionResult ToggleDutyStatus(string id)
        {
            var doctor = _stateService.Doctors.FirstOrDefault(d => d.Id == id);
            if (doctor == null) return NotFound(new { Message = "Practitioner not found." });

            // Swap duty status: offline -> consulting -> in-surgery -> offline
            doctor.Status = doctor.Status switch
            {
                "offline" => "consulting",
                "consulting" => "in-surgery",
                _ => "offline"
            };

            _stateService.Notifications.Add(new MedicalNotification
            {
                Id = "n_" + Guid.NewGuid().ToString("N"),
                Type = "info",
                Title = "Practitioner Status Swapped",
                Message = $"Staff {doctor.Name} duty state manually adjusted to {doctor.Status.ToUpper()}.",
                Module = "doctors",
                Read = false
            });

            _stateService.SaveChanges();

            return Ok(doctor);
        }

        [HttpPost("{id}/assign-nurse")]
        public IActionResult AssignNurse(string id, [FromBody] AssignNurseRequest request)
        {
            var doctor = _stateService.Doctors.FirstOrDefault(d => d.Id == id);
            if (doctor == null) return NotFound(new { Message = "Practitioner not found." });

            doctor.NurseAssigned = request.NurseName;

            _stateService.Notifications.Add(new MedicalNotification
            {
                Id = "n_" + Guid.NewGuid().ToString("N"),
                Type = "success",
                Title = "Staff Allocation Finalized",
                Message = $"Head Lead {request.NurseName} allocated to supervise {doctor.Name}'s consultations.",
                Module = "hrms",
                Read = false
            });

            _stateService.SaveChanges();

            return Ok(doctor);
        }

        [HttpGet("specialties")]
        public IActionResult GetSpecialties()
        {
            return Ok(new[] { "Cardiology", "Radiology", "Emergency Surgery", "Neurology" });
        }
    }

    public class AssignNurseRequest
    {
        public string NurseName { get; set; } = string.Empty;
    }
}
