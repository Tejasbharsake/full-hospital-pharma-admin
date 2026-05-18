using Microsoft.AspNetCore.Mvc;
using HospitalPharma.Api.Models;
using HospitalPharma.Api.Services;

namespace HospitalPharma.Api.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class PatientsController : ControllerBase
    {
        private readonly StateService _stateService;

        public PatientsController(StateService stateService)
        {
            _stateService = stateService;
        }

        [HttpGet]
        public IActionResult GetPatients([FromQuery] string? searchQuery, [FromQuery] string? status)
        {
            var query = _stateService.Patients.AsQueryable();

            if (!string.IsNullOrWhiteSpace(searchQuery))
            {
                var q = searchQuery.ToLower().Trim();
                query = query.Where(p => p.Name.ToLower().Contains(q) || 
                                         p.Id.ToLower().Contains(q) || 
                                         p.Allergies.ToLower().Contains(q));
            }

            if (!string.IsNullOrWhiteSpace(status) && status.ToUpper() != "ALL")
            {
                query = query.Where(p => p.Status.ToLower() == status.ToLower());
            }

            return Ok(query.ToList());
        }

        [HttpGet("{id}")]
        public IActionResult GetPatientById(string id)
        {
            var patient = _stateService.Patients.FirstOrDefault(p => p.Id == id);
            if (patient == null) return NotFound(new { Message = $"Patient with ID {id} not found." });
            return Ok(patient);
        }

        [HttpPost]
        public IActionResult RegisterPatient([FromBody] Patient request)
        {
            if (string.IsNullOrWhiteSpace(request.Name))
            {
                return BadRequest(new { Message = "Patient name is required." });
            }

            request.Id = $"P-{Guid.NewGuid().ToString().Substring(0, 8).ToUpper()}";
            request.LastVisit = DateTime.UtcNow.ToString("dd/MM/yyyy");
            request.ClinicalHistory = new List<ClinicalEvent>
            {
                new() { Timestamp = DateTime.UtcNow.ToString("MMMM dd, yyyy • HH:mm"), Title = "EHR Intake Created", Description = "Patient successfully registered in central medical records database." }
            };

            _stateService.Patients.Add(request);

            // Add notification
            _stateService.Notifications.Add(new MedicalNotification
            {
                Id = "n_" + Guid.NewGuid().ToString("N"),
                Type = "success",
                Title = "EHR Record Created",
                Message = $"Patient {request.Name} successfully registered. System initialized health passport card.",
                Module = "patients",
                Read = false
            });

            _stateService.SaveChanges();

            return CreatedAtAction(nameof(GetPatientById), new { id = request.Id }, request);
        }

        [HttpPut("{id}")]
        public IActionResult UpdatePatient(string id, [FromBody] Patient request)
        {
            var patient = _stateService.Patients.FirstOrDefault(p => p.Id == id);
            if (patient == null) return NotFound(new { Message = "Patient not found." });

            patient.Status = request.Status;
            patient.AssignedDoctor = request.AssignedDoctor;
            patient.Insurance = request.Insurance;
            patient.Allergies = request.Allergies;

            _stateService.SaveChanges();

            return Ok(patient);
        }

        [HttpGet("{id}/timeline")]
        public IActionResult GetPatientTimeline(string id)
        {
            var patient = _stateService.Patients.FirstOrDefault(p => p.Id == id);
            if (patient == null) return NotFound(new { Message = "Patient not found." });
            return Ok(patient.ClinicalHistory);
        }

        [HttpGet("{id}/files")]
        public IActionResult GetPatientFiles(string id)
        {
            var patient = _stateService.Patients.FirstOrDefault(p => p.Id == id);
            if (patient == null) return NotFound(new { Message = "Patient not found." });
            return Ok(patient.LabDocuments);
        }

        [HttpPost("{id}/files/upload")]
        public IActionResult UploadLabDocument(string id, [FromForm] string fileName)
        {
            var patient = _stateService.Patients.FirstOrDefault(p => p.Id == id);
            if (patient == null) return NotFound(new { Message = "Patient not found." });

            string fileToUpload = string.IsNullOrWhiteSpace(fileName) ? "unnamed_report.pdf" : fileName;
            patient.LabDocuments.Add(fileToUpload);

            _stateService.Notifications.Add(new MedicalNotification
            {
                Id = "n_" + Guid.NewGuid().ToString("N"),
                Type = "success",
                Title = "EHR Document Uploaded",
                Message = $"File: {fileToUpload} attached to patient {patient.Name} EHR record.",
                Module = "laboratory",
                Read = false
            });

            _stateService.SaveChanges();

            return Ok(new { FileUrl = $"/uploads/patients/{id}/{fileToUpload}", Files = patient.LabDocuments });
        }
    }
}
