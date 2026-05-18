using Microsoft.EntityFrameworkCore;
using HospitalPharma.Api.Data;
using HospitalPharma.Api.Hubs;
using HospitalPharma.Api.Services;

var builder = WebApplication.CreateBuilder(args);

// 1. Add services to the container
builder.Services.AddControllers();

// 2. Enable built-in .NET 9 OpenAPI support
builder.Services.AddOpenApi();

// 3. Register Entity Framework Core with PostgreSQL (Supabase) or InMemory fallback
var connectionString = builder.Configuration.GetConnectionString("DefaultConnection");
bool usePostgres = false;

if (!string.IsNullOrEmpty(connectionString))
{
    if (builder.Environment.IsDevelopment())
    {
        try
        {
            Console.WriteLine("[DB Setup] Testing connection to Supabase...");
            using var testConn = new Npgsql.NpgsqlConnection(connectionString);
            testConn.Open();
            usePostgres = true;
            Console.ForegroundColor = ConsoleColor.Green;
            Console.WriteLine("[DB Setup] Connected to Supabase successfully.");
            Console.ResetColor();
        }
        catch (Exception ex)
        {
            Console.ForegroundColor = ConsoleColor.Yellow;
            Console.WriteLine($"[DB Setup] Supabase connection failed: {ex.Message}");
            Console.WriteLine("[DB Setup] Falling back to high-performance local EF Core InMemory Database!");
            Console.ResetColor();
        }
    }
    else
    {
        // In Production, always enforce PostgreSQL. No silent fallbacks to volatile database!
        usePostgres = true;
        Console.WriteLine("[DB Setup] Production environment detected. Enforcing Supabase PostgreSQL.");
    }
}
else
{
    if (builder.Environment.IsDevelopment())
    {
        Console.ForegroundColor = ConsoleColor.Yellow;
        Console.WriteLine("[DB Setup] Connection string is missing. Falling back to local EF Core InMemory Database!");
        Console.ResetColor();
    }
    else
    {
        throw new InvalidOperationException("[DB Setup] Production connection string 'DefaultConnection' is missing!");
    }
}

builder.Services.AddDbContext<HospitalDbContext>(options =>
{
    if (usePostgres)
    {
        options.UseNpgsql(connectionString);
    }
    else
    {
        options.UseInMemoryDatabase("HospitalPharmaDb");
    }
});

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

// 7. Auto-create database schema and seed mock records into database on startup
try
{
    using (var scope = app.Services.CreateScope())
    {
        var context = scope.ServiceProvider.GetRequiredService<HospitalDbContext>();
        DbSeeder.Seed(context);
    }
    Console.ForegroundColor = ConsoleColor.Green;
    Console.WriteLine("[DB Setup] Database seeded successfully.");
    Console.ResetColor();
}
catch (Exception ex)
{
    Console.ForegroundColor = ConsoleColor.Red;
    Console.WriteLine($"[DB Setup] Seeding database failed: {ex.Message}");
    Console.ResetColor();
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
