# Dheeraj M Katwe — Developer Portfolio

A full-stack portfolio built with Angular 21, TypeScript, ASP.NET Core Web API (.NET 10), and optional PostgreSQL / Entity Framework Core. The original resume PDF is included. The interface uses custom responsive CSS, not Tailwind, to avoid an extra build dependency. The portfolio works without a database or email service by default.

## 1. Open and run in Visual Studio 2026 (Windows)

1. Install Visual Studio 2026 with the **ASP.NET and web development** workload and the **.NET 10 SDK**. Install **Node.js 22 LTS (22.12 or newer)** or another supported Node.js version (20.19+, 24.x). Ensure `node --version`, `npm --version`, and `dotnet --version` work in a new terminal; restart Visual Studio after installing Node.
2. Extract the ZIP to a normal writable folder (e.g. `C:\Projects\DheerajPortfolio`). Open `DheerajPortfolio.sln` in Visual Studio.
3. If necessary, right-click `Portfolio.Server` in Solution Explorer and choose **Set as Startup Project**. Choose the `Portfolio.Server` launch profile (not IIS Express).
4. Press **F5** (debug) or **Ctrl+F5** (without debugging). MSBuild installs Angular dependencies when missing, builds the Angular app into `Portfolio.Server/wwwroot`, then builds and starts the ASP.NET Core server. NuGet and npm require internet on the first build. Open **http://localhost:5198** if your browser does not open automatically.
5. For a local contact form, submit a test message; by default the app opens your installed email client with a filled-in draft. It does not claim to send it. No PostgreSQL or Docker is needed to run the default portfolio.

If the build fails, check the Visual Studio Output window (Build). If a port is busy, change `applicationUrl` in `Portfolio.Server/Properties/launchSettings.json` and update the Angular proxy target if using the separate frontend dev server. This local profile uses HTTP; use HTTPS behind your public hosting proxy.

## 2. Terminal alternative

From the extracted solution root:

```powershell
dotnet restore
dotnet run --project Portfolio.Server
```

The project builds Angular automatically. For frontend-only iteration with hot reload (in another terminal while the server is running):

```powershell
cd Portfolio.Server/ClientApp
npm install
npm start
```

Open `http://localhost:4200`. The proxy forwards `/api` to the .NET server on port 5198. If you change dependency versions, run `npm install` explicitly before building again. The archive contains pinned direct package versions; npm generates `package-lock.json` on the first install. Commit that file for reproducible future installs.

## 3. Personalize

- Edit `Portfolio.Server/ClientApp/src/app/portfolio.data.ts`: profile details, social URLs, project content, screenshots, certificates and availability status. Empty social links and certificate URLs are hidden. The illustrative code card and a few headings/statistics are in `home.component.ts`; update these too if your name or experience changes.
- The real uploaded resume is at `Portfolio.Server/ClientApp/public/assets/resume/Dheeraj_M_Katwe_Resume.pdf`. Replace it with a PDF of the same name to update it.
- Place genuine, redacted project screenshots in `ClientApp/public/assets/projects/` and set a project's `screenshot` to `assets/projects/filename.webp`. If missing or failing to load, the app displays a clearly labeled conceptual dashboard. These are **not** real project screenshots.
- Add your actual LinkedIn and GitHub URLs in `portfolio.data.ts`. Only add live demo / repo links you have permission to share. Never include customer financial or private data.
- Add certificate files in `ClientApp/public/assets/certificates/` and set each certificate URL.
- Theme colors and styling: `ClientApp/src/styles.css`. SEO metadata and Person JSON-LD: `ClientApp/src/index.html`. Add a canonical URL, Open Graph image URL and sitemap after selecting a real domain. Case studies have dynamic page titles and descriptions; this version is client-rendered (not SSR/prerendered).
- Review the phone number, email and PDF before deploying publicly; they are the contact details in your resume.

## 4. Optional real contact delivery

Default settings: `Contact:Enabled` is false and there is no connection string. The browser uses a mailto fallback. To enable server-side delivery, configure SMTP or PostgreSQL (or both), then restart the app. Keep passwords in user secrets or deployment environment variables, not tracked config files.

### SMTP email delivery

From the solution root (replace sample settings with your actual SMTP provider; use an app password if required):

```powershell
dotnet user-secrets set "Contact:Enabled" "true" --project Portfolio.Server
dotnet user-secrets set "Contact:SmtpHost" "smtp.example.com" --project Portfolio.Server
dotnet user-secrets set "Contact:SmtpPort" "587" --project Portfolio.Server
dotnet user-secrets set "Contact:SmtpUser" "your-smtp-user" --project Portfolio.Server
dotnet user-secrets set "Contact:SmtpPassword" "your-smtp-password" --project Portfolio.Server
dotnet user-secrets set "Contact:From" "verified-sender@example.com" --project Portfolio.Server
dotnet user-secrets set "Contact:To" "dheerajmkatwe@gmail.com" --project Portfolio.Server
```

SMTP uses STARTTLS. Use your provider's verified sender and settings. The app sends the visitor's email as Reply-To. User secrets are loaded in Development; use environment variables in production (e.g. `Contact__Enabled`, `Contact__SmtpHost`, `Contact__SmtpPassword`).

### PostgreSQL inbox (optional)

Install Docker Desktop, copy `.env.example` to `.env`, set a strong password, then run:

```powershell
docker compose up -d
dotnet user-secrets set "Contact:Enabled" "true" --project Portfolio.Server
dotnet user-secrets set "ConnectionStrings:Portfolio" "Host=localhost;Port=5432;Database=portfolio;Username=portfolio;Password=YOUR_PASSWORD" --project Portfolio.Server
```

The server creates the `Messages` table on startup using EF Core EnsureCreated for this small optional database. Use a dedicated database. If only PostgreSQL is configured, contact submissions are stored but not emailed; view them using your database client (`SELECT * FROM "Messages" ORDER BY "CreatedAt" DESC;`). If both are configured, messages are stored and emailed; if SMTP fails after storage, the response reports delivery not confirmed and the record may still exist. There is no public inbox/admin route. For production database evolution use reviewed EF migrations rather than EnsureCreated, and set retention/privacy policies before collecting personal data.

API endpoints:

- `GET /api/health` — process health.
- `GET /api/contact/config` — reports the current contact mode.
- `POST /api/contact` — validates fields, checks a honeypot, rate-limits requests, and sends and/or saves messages if enabled.

For public hosting, use HTTPS, secure configuration, a provider-appropriate spam mitigation strategy and proxy-aware rate limiting. The simple local per-IP limiter is not a distributed production anti-abuse solution.

## 5. Publish

```powershell
dotnet publish Portfolio.Server/Portfolio.Server.csproj -c Release -o ./publish
```

The Angular production output is included under `publish/wwwroot`. Deploy the entire `publish` directory to a .NET 10 compatible host, such as an Azure App Service configured for .NET 10, with the appropriate environment variables. On a local machine with .NET 10: `cd publish; dotnet Portfolio.Server.dll`. A static-only alternative is to run `npm run build` in ClientApp and deploy the generated `Portfolio.Server/wwwroot` directory to a static host with an SPA fallback to `index.html`; contact uses email draft fallback in that mode. On a static host, configure a real domain and routing rules, and verify direct navigation to the case-study pages.

## 6. Structure

```text
DheerajPortfolio.sln
Portfolio.Server/
  Portfolio.Server.csproj
  Program.cs                 ASP.NET Core API, static hosting, optional EF Core
  appsettings.json
  Properties/launchSettings.json
  ClientApp/
    angular.json
    package.json
    public/assets/resume/    Original resume
    src/
      app/                   Data, layout, home, contact, preview, project routes
      styles.css             Responsive dark/light design
      main.ts                Angular bootstrap and routes
compose.yaml                 Optional PostgreSQL
.env.example
README.md
```

## 7. First-run verification checklist

- Build in Visual Studio and confirm the home page loads; check browser console for errors.
- Visit both case studies and refresh each URL directly: `/projects/farmhouse-booking`, `/projects/payment-diary`.
- Check mobile navigation, theme toggle persistence and keyboard focus.
- Download and open the included PDF, and test the email link and copy action.
- Verify invalid contact inputs show an error; confirm the default contact action opens an email draft without reporting a successful send.
- Visit `/api/health` and `/api/contact/config`; the latter should report `mailto` by default.
- If configuring SMTP/database, test a real submission and check delivery/storage before deploying.
- Run `dotnet publish` and test the published output separately. Run Lighthouse and accessibility checks on the hosted site; no measured score is claimed.

## Validation status

This source package was assembled and structurally checked in a Linux environment without the .NET SDK, Visual Studio, or Angular dependencies. Registry access was unavailable. Full Angular template compilation, .NET restore/build, browser tests and Visual Studio F5 execution could not be performed here. The first-run checklist above is necessary; no successful runtime build or production readiness is claimed.
