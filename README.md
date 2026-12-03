# X-A.R.V.I.S website

A single-page product website that explains the whole X-A.R.V.I.S platform to anyone who opens it: new developers, testers, users, administrators and leadership.

It is plain HTML, CSS and JavaScript. There is no build step, no framework and no dependency to install.

## What's on the page

| Section | What it covers |
|---|---|
| Hero | Animated 3D threat globe, what the platform is |
| Product tour | Nine animated app screens played live: command center, incident queue, threat intel, X-RADAR attack path, AI co-pilot, compliance, endpoint isolation, reports, team |
| Feature marquee | All 155 features scrolling, each linking to its place in the explorer |
| Platform | Why one platform, the six pillars |
| Why X-A.R.V.I.S | Scroll story: 18 separate tools collapse into one platform and its 11 modules |
| Reasons | Ten reasons teams choose it, each with its proof point |
| Without it | The same day played twice (flip switch), a scorecard, and eight blind spots it closes |
| Build your case | Tick the tools you use today; see the features and modules that replace them |
| Side by side | Point tools vs. one platform, capability by capability |
| Modules | Orbit of the 11 modules and an explorer with **every one of the 155 features**, its description and the RBAC permission that unlocks it |
| Engines | The 12 X-engines (X-RADAR, X-INTEL, X-WAR, X-VAPT, X-HUNT, X-RCA ...) |
| How it works | Scroll story of one alert: ingest → detect → triage → investigate → respond → learn |
| Architecture | Animated 3-tier diagram, request flow, tiers |
| Security | Zero-trust model: JWT, MFA, RBAC, SoD, tamper protection, audit |
| Endpoint agent | Live (simulated) agent message stream and what the agent can do |
| AI layer | Providers, use cases, governance |
| Guides | Role-based starting paths: every user, executives, SOC analysts, engineers, GRC, admins, testers, developers |
| Developers | Tech stack, local setup, project map, house rules, "add a feature" recipe, testing |
| Releases | 264 releases from v1 to v26, latest changes |
| Design system | The app's 15 colour themes (click one: the site re-themes), fonts, text scale |
| FAQ + glossary | Common questions and terms |

Press **Ctrl K** (or **/**) anywhere to search every module, section, feature, permission, engine, guide and FAQ.

Deep links: `#m/<module-slug>` opens a module (for example `#m/security-operations`), `#f/<feature-slug>` jumps to a feature (for example `#f/incident-queue`).

## Open it locally

Double-click `Launch Website.bat`, or open `index.html` in a browser.

For the full experience (some browsers restrict scripts on `file://` pages), serve the folder:

```powershell
cd <folder with index.html>
python -m http.server 8765
```

Then open http://localhost:8765.

## Keep it in sync with the app

The module explorer is generated from the app's own menu, `frontend/lib/utils/navigation_config.dart`, in the main X-A.R.V.I.S repository, where this site also lives under `Website/`. After changing the menu, run this there:

```powershell
python Website/tools/build_catalog.py
```

This rewrites `js/catalog.js`; copy the updated `Website/` contents here. Everything else (engines, guides, FAQ, releases, stats) is hand-written in `js/content.js`.

## Files

```text
./
├── index.html            Page structure
├── css/showcase.css      Styles for the showcase sections
├── css/style.css         Design system, layout, motion
├── js/catalog.js         Generated: 11 modules / 37 sections / 155 features
├── js/content.js         Narrative content: engines, guides, FAQ, releases ...
├── js/showcase.js        Product tour, marquee, why / without-it sections, stack builder, matrix
├── js/main.js            Rendering, search, 3D globe, scroll story, animations
├── assets/               Logo and app icon
├── tools/build_catalog.py
├── .nojekyll             Serve files as-is on GitHub Pages
└── Launch Website.bat
```

## Host on GitHub Pages

The site lives at the root of this repository, so no build is needed:

1. Go to **Settings → Pages**.
2. Under **Build and deployment**, choose **Deploy from a branch**, branch **main**, folder **/ (root)**, and save.
3. After a minute the site is live at `https://<owner>.github.io/<repository>/`.

`.nojekyll` tells GitHub to serve the files as they are.

> A Pages site from a private repository is only private on GitHub Enterprise; otherwise it is public.

## Accessibility and performance

- Respects `prefers-reduced-motion`: animations, the boot sequence and the globe motion are switched off.
- Canvases pause when off screen or when the tab is hidden.
- Keyboard navigable, with visible focus, a skip link and ARIA roles on tabs and the search dialog.
- Works without a network except for web fonts and icons from Google Fonts.
