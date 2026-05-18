using Microsoft.AspNetCore.SignalR;
using HospitalPharma.Api.Models;

namespace HospitalPharma.Api.Hubs
{
    public class MedicalHub : Hub
    {
        // Pushes real-time vitals updates to all active dashboard sessions
        public async Task SendVitalsUpdate(string patientId, object vitals)
        {
            await Clients.All.SendAsync("ReceiveVitalsUpdate", patientId, vitals);
        }

        // Pushes immediate global emergency red alerts (e.g. trauma arrivals)
        public async Task TriggerEmergencyAlert(string title, string message)
        {
            await Clients.All.SendAsync("ReceiveEmergencyAlert", new { Title = title, Message = message, Timestamp = DateTime.UtcNow });
        }

        // Pushes real-time notifications to staff dashboard
        public async Task PushNotification(MedicalNotification notification)
        {
            await Clients.All.SendAsync("ReceiveNotification", notification);
        }
    }
}
