using System.Text.Json;
using Microsoft.AspNetCore.Mvc;

var builder = WebApplication.CreateBuilder(args);
builder.Services.AddControllersWithViews();
builder.Services.AddSingleton<DashboardService>();
var catalog = Path.Combine(builder.Environment.ContentRootPath, "Pages.json");
var pages = JsonSerializer.Deserialize<PortalPage[]>(File.ReadAllText(catalog))!;
builder.Services.AddSingleton<IReadOnlyDictionary<string, PortalPage>>(pages.ToDictionary(p => p.Path));
var app = builder.Build();
app.UseStaticFiles();
app.MapGet("/", () => Results.Redirect("/index-3.html"));
app.MapGet("/health", () => Results.Ok(new { pages = pages.Length }));
// Match only known pages. The original relative links and query strings stay valid.
foreach (var page in pages)
{
    app.MapControllerRoute(page.Path, page.Path, new { controller = "Portal", action = "Show", pageKey = page.Path });
}
app.Run();

public record PortalPage(string Path, string Title, string Language, string BodyClass, string[] Styles);
public record DashboardData(int[] Tasks, int[] Mail);

public class DashboardService(IWebHostEnvironment host)
{
    private readonly DashboardData summary = JsonSerializer.Deserialize<DashboardData>(
        File.ReadAllText(Path.Combine(host.ContentRootPath, "DashboardSample.json")),
        JsonSerializerOptions.Web)!;
    public DashboardData GetSummary() => summary;
}

public class PortalController(IReadOnlyDictionary<string, PortalPage> pages, DashboardService dashboard) : Controller
{
    public IActionResult Show([FromRoute] string pageKey)
    {
        if (!pages.TryGetValue(pageKey, out var page)) return NotFound();
        if (page.Path is "index-3.html" or "index-3-en.html")
            ViewData["Dashboard"] = dashboard.GetSummary();
        return View(page);
    }
}
