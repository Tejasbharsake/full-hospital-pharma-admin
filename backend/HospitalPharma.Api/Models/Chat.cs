namespace HospitalPharma.Api.Models
{
    public class ChatMessage
    {
        public string Id { get; set; } = Guid.NewGuid().ToString();
        public string Sender { get; set; } = "ai"; // user, ai
        public string Text { get; set; } = string.Empty;
        public DateTime Timestamp { get; set; } = DateTime.UtcNow;
        public List<ChatAction>? Actions { get; set; }
    }

    public class ChatAction
    {
        public string Label { get; set; } = string.Empty;
        public string ActionCode { get; set; } = string.Empty;
    }
}
