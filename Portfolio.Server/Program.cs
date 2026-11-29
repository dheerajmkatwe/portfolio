using System.ComponentModel.DataAnnotations;
using System.Net;
using System.Net.Mail;
using System.Threading.RateLimiting;
using Microsoft.EntityFrameworkCore;

var builder = WebApplication.CreateBuilder(args);
var connection = builder.Configuration.GetConnectionString("Portfolio");
var hasDatabase = !string.IsNullOrWhiteSpace(connection);
if (hasDatabase) builder.Services.AddDbContext<PortfolioDb>(o => o.UseNpgsql(connection));
var contact = builder.Configuration.GetSection("Contact").Get<ContactOptions>() ?? new();
var hasSmtp = !string.IsNullOrWhiteSpace(contact.SmtpHost) && !string.IsNullOrWhiteSpace(contact.From) && !string.IsNullOrWhiteSpace(contact.To);
var mode = contact.Enabled ? (hasSmtp ? "email" : hasDatabase ? "inbox" : "mailto") : "mailto";
builder.Services.AddRateLimiter(options => {
    options.RejectionStatusCode = 429;
    options.AddPolicy("contact", context => RateLimitPartition.GetFixedWindowLimiter(
        context.Connection.RemoteIpAddress?.ToString() ?? "unknown", _ => new FixedWindowRateLimiterOptions {
            PermitLimit = 3, Window = TimeSpan.FromMinutes(10), QueueLimit = 0, AutoReplenishment = true
        }));
});
var app = builder.Build();
if (hasDatabase && contact.Enabled) {
    await using var scope = app.Services.CreateAsyncScope();
    await scope.ServiceProvider.GetRequiredService<PortfolioDb>().Database.EnsureCreatedAsync();
}
if (!app.Environment.IsDevelopment()) app.UseHsts();
app.UseDefaultFiles();
app.UseStaticFiles();
app.UseRateLimiter();
app.MapGet("/api/health", () => Results.Ok(new { status = "ok" }));
app.MapGet("/api/contact/config", () => Results.Ok(new { mode }));
app.MapPost("/api/contact", async (ContactRequest request, HttpContext context, ILoggerFactory logs, CancellationToken ct) => {
    if (mode == "mailto") return Results.Problem("Contact submission is not configured. Please use email directly.", statusCode: 503);
    if (!string.IsNullOrWhiteSpace(request.Website)) return Results.BadRequest(new { message = "Unable to accept this submission." });
    var name = (request.Name ?? "").Trim(); var email = (request.Email ?? "").Trim();
    var subject = (request.Subject ?? "").Trim(); var message = (request.Message ?? "").Trim();
    if (name.Length is < 2 or > 100 || email.Length > 254 || !new EmailAddressAttribute().IsValid(email) ||
        email.Contains('\r') || email.Contains('\n') || subject.Length is < 3 or > 150 || subject.Contains('\r') || subject.Contains('\n') || message.Length is < 10 or > 3000)
        return Results.BadRequest(new { message = "Please check the form fields and try again." });
    try {
        if (hasDatabase) {
            var db = context.RequestServices.GetRequiredService<PortfolioDb>();
            db.Messages.Add(new ContactMessage { Name = name, Email = email, Subject = subject, Message = message, CreatedAt = DateTimeOffset.UtcNow });
            await db.SaveChangesAsync(ct);
        }
        if (hasSmtp) {
            using var mail = new MailMessage(contact.From, contact.To) { Subject = "Portfolio: " + subject, Body = $"Name: {name}\nEmail: {email}\n\n{message}" };
            mail.ReplyToList.Add(new MailAddress(email));
            using var smtp = new SmtpClient(contact.SmtpHost, contact.SmtpPort) { EnableSsl = true, UseDefaultCredentials = false };
            if (!string.IsNullOrWhiteSpace(contact.SmtpUser)) smtp.Credentials = new NetworkCredential(contact.SmtpUser, contact.SmtpPassword);
            await smtp.SendMailAsync(mail, ct);
        }
        return Results.Ok(new { message = mode == "email" ? "Your message was sent." : "Your message was saved to the portfolio inbox." });
    } catch (Exception ex) {
        logs.CreateLogger("Contact").LogError("Contact delivery failed: {ErrorType}", ex.GetType().Name);
        return Results.Problem("Message delivery could not be confirmed. Please contact me directly by email.", statusCode: 500);
    }
}).RequireRateLimiting("contact");
app.MapMethods("/api/{**path}", new[] { "GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS", "HEAD" }, () => Results.NotFound());
app.MapFallbackToFile("index.html");
app.Run();

public sealed record ContactRequest(string? Name, string? Email, string? Subject, string? Message, string? Website);
public sealed class ContactOptions {
    public bool Enabled { get; set; }
    public string SmtpHost { get; set; } = "";
    public int SmtpPort { get; set; } = 587;
    public string SmtpUser { get; set; } = "";
    public string SmtpPassword { get; set; } = "";
    public string From { get; set; } = "";
    public string To { get; set; } = "";
}
public sealed class ContactMessage {
    public int Id { get; set; }
    public string Name { get; set; } = "";
    public string Email { get; set; } = "";
    public string Subject { get; set; } = "";
    public string Message { get; set; } = "";
    public DateTimeOffset CreatedAt { get; set; }
}
public sealed class PortfolioDb(DbContextOptions<PortfolioDb> options) : DbContext(options) {
    public DbSet<ContactMessage> Messages => Set<ContactMessage>();
    protected override void OnModelCreating(ModelBuilder model) {
        var entity = model.Entity<ContactMessage>();
        entity.Property(x => x.Name).HasMaxLength(100);
        entity.Property(x => x.Email).HasMaxLength(254);
        entity.Property(x => x.Subject).HasMaxLength(150);
        entity.Property(x => x.Message).HasMaxLength(3000);
    }
}
