using Microsoft.EntityFrameworkCore;
using HospitalPharma.Api.Data;
using HospitalPharma.Api.Hubs;
using HospitalPharma.Api.Services;

var builder = WebApplication.CreateBuilder(args);

// 1. Add services to the container
builder.Services.AddControllers();

// 2. Enable built-in .NET 9 OpenAPI support
builder.Services.AddOpenApi();

// 3. Register Entity Framework Core with PostgreSQL (Supabase)
builder.Services.AddDbContext<HospitalDbContext>(options =>
    options.UseNpgsql(builder.Configuration.GetConnectionString("DefaultConnection")));

// 4. Register our StateService as Scoped (so it has access to the Scoped DbContext per request)
builder.Services.AddScoped<StateService>();

// 5. Register SignalR for real-time WebSocket communication
builder.Services.AddSignalR();

// 6. Configure CORS policy to allow your Angular frontend (http://localhost:4200) to connect
builder.Services.AddCors(options =>
{
    options.AddPolicy("CorsPolicy", policy =>
    {
        policy.WithOrigins("http://localhost:4200") // Angular app origin
              .AllowAnyHeader()
              .AllowAnyMethod()
              .AllowCredentials(); // Required for SignalR WebSockets!
    });
});

var app = builder.Build();

// 7. Auto-create database schema and seed mock records into Supabase on startup
using (var scope = app.Services.CreateScope())
{
    var context = scope.ServiceProvider.GetRequiredService<HospitalDbContext>();
    DbSeeder.Seed(context);
}

// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();
}

app.UseHttpsRedirection();

// Apply CORS Policy
app.UseCors("CorsPolicy");

app.UseAuthorization();

// 8. Map logical API Controllers
app.MapControllers();

// 9. Map SignalR WebSocket hubs for real-time vitals and notifications
app.MapHub<MedicalHub>("/hubs/medical");

app.Run();
