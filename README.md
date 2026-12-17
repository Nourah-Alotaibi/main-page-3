# Main Page 3

A standalone React 19 and ASP.NET Core MVC (.NET 10) version of the AASU employee portal. The root opens the Arabic Home 3 dashboard. All 41 original addresses are available, including the English pages and 26 request screens.

## Run locally

Install the .NET 10 SDK and Node.js 24 or newer with npm. From this directory, run:

```sh
dotnet run --urls http://127.0.0.1:5183
```

Open [Arabic Home 3](http://127.0.0.1:5183/index-3.html) or [English Home 3](http://127.0.0.1:5183/index-3-en.html). On Windows you can also double-click `run.cmd`. The first build installs dependencies from the npm lockfile. The portal loads its original Google Fonts and Material Symbols over the internet.

Use the .NET server for this project. The original static site remains in the parent folder and can still run on Live Server. Changes to one version are independent of the other.

## Structure

- `Pages.json` lists the public paths, page titles, languages and stylesheets. ASP.NET Core maps these paths to the MVC view in `Views/Portal/Show.cshtml`.
- `Program.cs` supplies sample task and mailbox counts to the dashboard through `DashboardService`.
- `Client/src/pages` contains one React component per page. The browser loads the matching bundle for each address. Navigation performs a full page load, preserving the original URL and reset behavior.
- `Client/src/Portal.jsx` and `RequestMenu.jsx` provide shared components. Some charts, filters and project tables reuse the original DOM and SVG routines inside React lifecycle hooks and event handlers.
- `Client/build.mjs` splits the page bundles. Tailwind generates the request module CSS during the build. Shared styles, images and PDFs are in `wwwroot/assets`.

## Verify and publish

With the server running and Chrome installed, run `npm test` in `Client`. The browser checks cover every route plus dashboard, navigation, forms, notifications, approvals, attendance, project links, RSVP and zoom. Set `BASE_URL` to test another server and `BROWSER=msedge` to use Edge.

To build the release package, run:

```sh
dotnet publish -c Release -o ../publish-main-page-3
```

Deploy the contents of the publish directory to a .NET 10 host at the site root. The published app includes the compiled client, so Node.js is needed only on the build machine. To install updated dependencies after a lockfile change, run `npm ci` in `Client` before building.

## Data

This is a prototype. It preserves example records, placeholder links and simulated actions. Approvals, attendance, request submissions and other demo actions do not change university records. Connect authorized APIs and enforce authentication and role checks on the server before using real data.

## Vercel preview

Import this repository at its root. The checked-in Vercel configuration builds the React client, exports the 41 page shells from `Pages.json`, and serves only `vercel-output`. The root redirects to the Arabic Home 3 page. Both builds use `DashboardSample.json` for sample counts. This static deployment has no ASP.NET server, database or live authentication. Keep private data out of the exported files.
