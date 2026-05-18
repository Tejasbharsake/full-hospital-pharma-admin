using Microsoft.AspNetCore.Mvc;

namespace HospitalPharma.Api.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class AuthController : ControllerBase
    {
        [HttpPost("login")]
        public IActionResult Login([FromBody] LoginRequest request)
        {
            if (string.IsNullOrEmpty(request.Username) || string.IsNullOrEmpty(request.Password))
            {
                return BadRequest(new { Message = "Username and Password are required." });
            }

            // Mock login response
            return Ok(new
            {
                Token = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.MockJwtToken.Signature",
                User = new
                {
                    Name = "Dr. Evelyn Sterling",
                    Role = "Chief Medical & Pharma Officer",
                    Avatar = "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2"
                }
            });
        }

        [HttpGet("profile")]
        public IActionResult GetProfile()
        {
            return Ok(new
            {
                Name = "Dr. Evelyn Sterling",
                Role = "Chief Medical & Pharma Officer",
                Avatar = "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=120"
            });
        }

        [HttpGet("tenants")]
        public IActionResult GetTenants()
        {
            return Ok(new[]
            {
                new { Id = "t1", Name = "Silicon Valley Medical Corp (HQ)" },
                new { Id = "t2", Name = "Pharma Hub Distribution Center" },
                new { Id = "t3", Name = "Global Audit Division" }
            });
        }
    }

    public class LoginRequest
    {
        public string Username { get; set; } = string.Empty;
        public string Password { get; set; } = string.Empty;
    }
}
