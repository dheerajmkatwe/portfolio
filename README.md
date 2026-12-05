# Dheeraj M Katwe — Java Full Stack Portfolio

Migrated from the supplied Angular / ASP.NET Core / PostgreSQL project to React (JavaScript + Vite), Java 21 / Spring Boot 3.5, and optional MySQL 8.4 / Spring Data JPA / Hibernate. The original CSS, favicon, two project case studies, conceptual previews, theme toggle, navigation, contact form and responsive layout are retained. The personal profile reflects the supplied December 2026 resume. The old client projects keep their historical technology labels (they were not themselves supplied for migration). The Java portfolio is a new implementation, not evidence of past Java employment or mastery.

## 1. Install on Windows

- Google Antigravity: https://antigravity.google/ (open the extracted project folder).
- Node.js **22 LTS** (22.12 or newer): https://nodejs.org/en/download — includes npm.
- Eclipse Temurin **JDK 21**: https://adoptium.net/temurin/releases/ — choose Windows x64 MSI (or your machine architecture); enable JAVA_HOME and PATH in the installer.
- Apache Maven **3.9.x**: https://maven.apache.org/download.cgi — extract the binary archive and add its `bin` folder to Windows PATH. This project does not bundle Maven Wrapper; use `mvn`.
- Git: https://git-scm.com/download/win
- Docker Desktop: https://www.docker.com/products/docker-desktop/ — already installed per your note; start it if using MySQL. MySQL Workbench and Postman are optional.

Restart Antigravity after installing dependencies. In its PowerShell terminal, check `node -v`, `npm -v`, `java -version`, `mvn -v`, `git --version` and (optional) `docker compose version`. The initial npm/Maven/Docker downloads require internet. If PowerShell blocks npm.ps1, use `npm.cmd` instead of `npm`.

## 2. Quickest way to view the portfolio

Extract this ZIP. In Antigravity, open the `portfolio-java` folder (the folder that contains `frontend`, `backend`, `compose.yaml`). Open a terminal in that folder:

```powershell
cd frontend
npm install
npm run dev
```

Open http://localhost:5173. React renders the whole site; no database or backend is necessary to preview the portfolio. The first install creates `frontend/package-lock.json`; keep and commit it. For a local production build run `npm run build` and `npm run preview` (the preview URL is shown in terminal). The preview build uses the configured public contact endpoint, so avoid sending test messages to it.

## 3. Run Java backend locally (second terminal)

From the project root:

```powershell
cd backend
mvn test
mvn spring-boot:run
```

Open http://localhost:8080/api/health — expected JSON `{"status":"ok"}`. Open http://localhost:8080/api/contact/config — default `{"mode":"mailto"}`. Vite proxies `/api` to port 8080 in development. Keep the first frontend terminal running. The frontend contact form uses an email draft in local mode unless the inbox is enabled. It does not claim the email has been sent. The Spring server serves APIs only; open the frontend on port 5173, not 8080.

## 4. Enable MySQL contact inbox (optional, for actual Java + database practice)

Stop any running backend with Ctrl+C. Start Docker Desktop. In a terminal at the project root:

```powershell
Copy-Item .env.example .env
notepad .env
```

Replace both sample passwords with strong, distinct passwords. Save `.env`. It is ignored by Git. Then:

```powershell
docker compose up -d
docker compose ps
```

Wait until MySQL reports healthy. The new volume `portfolio_mysql` is separate from the old PostgreSQL volume. Do not delete the old database volume; the migration does not convert old data.

In the backend terminal, from project root (replace the password with exactly the value in `.env`; use a single-quoted PowerShell string):

```powershell
$env:DB_PASSWORD = 'YOUR_MYSQL_USER_PASSWORD'
$env:SPRING_PROFILES_ACTIVE = 'inbox'
cd backend
mvn spring-boot:run
```

Compose loads `.env` for the database, but Maven does not automatically read it, so the environment variable above is required. Defaults: MySQL at localhost:3306, database `portfolio`, user `portfolio`. Override `DB_URL` and `DB_USER` if needed. Spring creates/updates the `contact_messages` table for this local demo. Production use should adopt managed migrations and privacy/retention safeguards. Test `GET /api/contact/config` again: expected `{"mode":"inbox"}`. Submit dummy contact data at localhost:5173; it should be saved to MySQL, not emailed. To inspect:

```powershell
docker compose exec mysql mysql -u portfolio -p portfolio
```

Enter the MySQL user password, then execute `SELECT id, name, subject, created_at FROM contact_messages ORDER BY id DESC;` and `exit;`.

To return to default mode: stop Java, run `Remove-Item Env:SPRING_PROFILES_ACTIVE -ErrorAction SilentlyContinue`, and restart Maven. To stop MySQL without deleting data, run `docker compose down` from root.

Optional backend image: `docker build -t dheeraj-portfolio-api ./backend`, then `docker run --rm -p 8080:8080 dheeraj-portfolio-api` (default no-DB mode). Docker Compose is used for MySQL; Java normally runs directly via Maven.

## 5. Update the SAME GitHub repo (no new repo)

The original workflow deploys branch `master` to GitHub Pages under `/portfolio/`. The replacement workflow retains this deployment. First run and inspect the new site locally. Use a fresh clone, not the downloaded ZIP as a new Git repo, to keep history. In PowerShell:

```powershell
cd C:\Projects
# Replace URL with the actual HTTPS clone URL from your existing repository.
git clone https://github.com/YOUR-USERNAME/portfolio.git portfolio-existing
cd portfolio-existing
git switch master
git status
git branch backup-before-java-migration
```

Make sure the working tree is clean. Set the following path to the folder you extracted, e.g. `C:\Projects\portfolio-java`. Copy only the replacement files (including hidden `.github` workflow) and remove tracked legacy source:

```powershell
$src = 'C:\Projects\portfolio-java'
git rm -r -- Portfolio.Server DheerajPortfolio.sln
Copy-Item "$src\frontend" . -Recurse -Force
Copy-Item "$src\backend" . -Recurse -Force
Copy-Item "$src\.github" . -Recurse -Force
Copy-Item "$src\README.md", "$src\compose.yaml", "$src\.env.example", "$src\.gitignore", "$src\.gitattributes" . -Force
cd frontend
npm install
npm run build
cd ..
git status
git add -A
git diff --cached --stat
git commit -m "Migrate portfolio to React and Java Spring Boot"
git push origin master
```

If your actual branch is not master, adjust both the commands and workflow trigger. If repository name/path differs from `portfolio`, change `PORTFOLIO_BASE` in `.github/workflows/deploy.yml` (custom domain or user site usually `/`). In GitHub: Settings → Pages → Build and deployment → Source: GitHub Actions. Open Actions and inspect `Deploy Portfolio`. After success, open the URL shown in Settings → Pages. For the original project path it is usually `https://YOUR-USERNAME.github.io/portfolio/`. Do not force push. If repository rules require a pull request, create one instead of pushing directly.

**GitHub Pages is static hosting.** It runs the React frontend only. Spring Boot/MySQL remain local until you deploy them to a Java-capable host and configure secure HTTPS API routing. The live site's form retains the existing Formspree endpoint found in the original code (`https://formspree.io/f/moedzbzj`). Confirm you still control that endpoint and can receive submissions. For a static site without Formspree, direct email links work; configure a mailto fallback in the code before publishing if you do not want third-party delivery. No live messages were sent in migration tests. The old optional SMTP implementation is not carried over; the new Java API supports a MySQL inbox instead. If deploying the Java API separately, configure CORS or a same-origin reverse proxy and a suitable rate limiter, HTTPS, privacy rules, credentials and backups before collecting real visitor information. Do not expose MySQL to the public internet.

## 6. What to edit

- `frontend/src/data.js`: profile, skills, past projects, experience (including family business), education, certifications.
- `frontend/src/main.jsx`: React UI and page navigation. Hash-based case study URLs work on GitHub Pages; the workflow copies the HTML shell to `404.html` for legacy path compatibility.
- `frontend/src/styles.css`: original CSS, unchanged.
- `frontend/public/assets/resume/Dheeraj_M_Katwe_Resume.pdf`: exact uploaded Dheeraj Katwe.pdf. Download buttons in header, hero, resume banner and footer all point to this file. Replace with a new PDF at the same path to update.
- `backend/src/main/java/dev/dheeraj/portfolio/`: Spring Boot REST controller, entity and repository.
- `backend/src/main/resources/`: default and inbox profile settings.
- `.github/workflows/deploy.yml`: React deployment to existing Pages site.

Review the public PDF (contains your phone/email), historical project facts and any availability details before pushing. The latest resume does not list the old portfolio projects, but they were retained as clearly labeled past work to preserve the existing design. Their original stacks are not falsely relabeled as Java. Family business is separate from IT experience. No actual client project code or real project screenshots were included in your original source; preview dashboards remain conceptual.

## 7. Verification checklist

- Source JSX/JS syntax checked using TypeScript's transpiler; no diagnostics.
- Original stylesheet compared byte-for-byte; unchanged.
- Resume PDF compared byte-for-byte; exact match.
- Local `npm install`, `npm run build`, Maven tests and runtime database/browser checks **not executed successfully in the authoring environment**: npm registry DNS inaccessible, Maven not installed. Run the commands above on your machine before pushing. No lockfile is included because registry access was unavailable; generate it with `npm install` and commit it.
- Review desktop/mobile, light/dark mode, every navigation link, both case studies, back-to-top, resume download and contact form with dummy data before deployment.

If something fails, copy the exact terminal error into Antigravity or ChatGPT. Common issues: Node below required version; JDK/JAVA_HOME missing; Maven not on PATH; port 5173/8080/3306 already used; Docker not running; mismatched database password; missing GitHub Pages permission. Avoid committing `.env` or credentials.
