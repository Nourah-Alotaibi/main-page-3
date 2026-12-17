import { cpSync, readFileSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// Mirror the MVC view at build time for static hosting. Only demo data is public.
const pages = JSON.parse(readFileSync("Pages.json", "utf8"));
const summary = JSON.parse(readFileSync("DashboardSample.json", "utf8"));
const escape = value => value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll('"', "&quot;");
for (const dir of ["assets","dist"]) cpSync(join("wwwroot",dir),join("vercel-output",dir),{recursive:true});
for (const page of pages) {
  const file = join("vercel-output", page.Path);
  const data = /^index-3(-en)?\.html$/.test(page.Path) ? summary : null;
  const styles = page.Styles.map(url => `<link rel="stylesheet" href="${escape(url)}">`).join("\n  ");
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, `<!doctype html>
<html lang="${page.Language}" dir="${page.Language === "ar" ? "rtl" : "ltr"}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${escape(page.Title)}</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  ${styles}
</head>
<body class="${escape(page.BodyClass)}">
  <div id="root" data-page="${escape(page.Path)}" style="display:contents"></div>
  <script type="application/json" id="dashboard-data">${JSON.stringify(data).replaceAll("<","\\u003c")}</script>
  <script type="module" src="/dist/main.js"></script>
</body>
</html>`);
}
