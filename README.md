# Future of Controls — clickable demo

A front-end demo of the **Future of Controls** platform, built screen-for-screen from the Figma file *FUTURE OF CONTROLS*. It runs fully in the browser on illustrative sample data: there is no backend, and nothing is saved between reloads.

## Run it

- **Live:** https://ganeshdevnale16.github.io/Future-of-Controls/ (deployed by GitHub Actions on every push to `main`; the single-file build is at `/dist/future-of-controls.html`).

- **Quickest:** open `dist/future-of-controls.html` in any browser. It is a single self-contained file (CSS, JavaScript and fonts inlined) and works offline.
- **From source:** open `index.html`, or serve the folder (`npx serve .` or `python3 -m http.server`) and browse to it.
- **Rebuild the single file** after editing the source: `node build.js` (no dependencies needed).

Sign in with the pre-filled demo credentials, then choose a workspace.

**Screen map** (`#map`, also on the module launcher and in the account menu) lists all 110 wireframe screens and states, with their Figma frame names, and opens any of them directly. Every screen is also reachable by normal in-app navigation.

## What's inside

| Workspace | Screens |
|---|---|
| Operating Effectiveness (Module 1) | Executive dashboard, dashboard, industry & testing program setup (template download, RCM upload, field mapping, validation, connectors, custom RCM), Control Master (mode filter, column picker, edit, versions), testing jobs, agentic & manual testing workspace with live AI agent orchestration, review & approval consoles, remediation tracker, observation response, action plan, OE report generator, audit trail, notifications |
| Design Effectiveness (Module 2) | Dashboard, executive dashboard, analyze (upload or create RCM with validation pipeline), control detail & RCM version history, batch evidence, assessment configuration, run status, design workpaper, gaps & opportunities, review, report & export, remediation (response, plan, approval), notifications & escalations, audit trail |
| Deloitte Administration | Admin dashboard, client registry, 9-step onboarding wizard with activation, client profile & customization, module entitlements, user & role management, industry / testing program / RCM template masters, limits & quotas, integrations, audit log, notifications |

## Design system

- **Fonts:** Geist (UI) and Inter (sign-in), self-hosted in `fonts/` under the SIL Open Font License (see the licence files there).
- **Tokens** (from Figma): brand green `#86BC25`, dark green `#046A38`, grey ink `#53565A`, muted `#97999B`, borders `#D0D0CE`, amber `#ED8B00`, red `#DA291C`. 8px radius on cards and inputs, 40px filters, 260px sidebar, 1180px workspace.
- **Themes:** choose from the palette button in the top bar. *Wireframe* (default, matches Figma), *Deloitte Black* and *Midnight* (dark). The choice is remembered in the browser.

## Project layout

```
index.html          app shell
css/app.css         design tokens, themes and components
js/core.js          state, icons, shared UI helpers
js/shell.js         sidebar, top bar, theme menu, sign-in, module launcher
js/oe.js            Module 1: dashboards, setup, control master, audit, notifications
js/oe-testing.js    Module 1: testing, review & approval, remediation, report
js/de.js            Module 2: design effectiveness
js/admin.js         Deloitte administration portal
js/map.js           screen map: every Figma frame → demo screen and state
js/app.js           rendering, routing (#hash), actions, simulated progress
build.js            produces dist/future-of-controls.html
```

Every screen has its own URL hash (for example `#oe-testing-ws` or `#ad-clients-new`), so you can link straight to a screen when presenting.

> Demo only: all names, figures and records are illustrative sample data.
