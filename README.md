# GBI Digital Gateway — Static Prototype

**Phase 2 Deliverable**

---

## What This Is

A static HTML/CSS/JavaScript prototype of the GBI Digital Gateway platform landing page. This is a design and layout prototype — not a production application. It contains no backend, no authentication, no live integrations, and no real client data.

## How to View

Open `index.html` in any modern web browser:

```bash
# From the repository root
open website/index.html

# Or on Windows
start website/index.html

# Or on Linux
xdg-open website/index.html
```

No build tools, npm install, or dev server required. Just open the file.

## What's Included

| File | Purpose |
|------|---------|
| `index.html` | Main page with all sections |
| `styles.css` | Complete stylesheet with design tokens, layout, and responsive breakpoints |
| `app.js` | Navigation toggle, scroll animations, and dashboard counter animations |
| `README.md` | This file |

## Sections

1. **Hero** — Brand statement, tagline, and primary call to action.
2. **What the Gateway Does** — Six capability cards covering the platform's scope.
3. **Client Document Intake** — Step-by-step intake flow with a mock document tracker.
4. **Workflow Automation** — Three trigger-based workflow examples.
5. **Financial Operations Dashboard** — Three animated metric cards with sample data.
6. **Future Client Portal** — Mock portal interface showing planned functionality.
7. **Security & Privacy** — Six security principles.
8. **Roadmap** — Current phase indicator with all six phases.

## Design Tokens

| Token | Value | Usage |
|-------|-------|-------|
| Green | `#145C4B` | Primary brand color |
| Green Dark | `#0E3F34` | Gradients and hover states |
| Gold | `#F3CA03` | Accent, CTAs, highlights |
| Charcoal | `#161622` | Text, dark backgrounds |
| Gray 50 | `#F7F8FA` | Alternate section backgrounds |

## Important Notes

- All data shown is **fictional sample data**. No real client information is included.
- No API keys, credentials, or secrets are present in these files.
- This prototype is responsive across desktop, tablet, and mobile viewports.
- This is a Phase 2 deliverable. It will be replaced or extended in future phases as the platform evolves.

---

*See the [Project Blueprint](../docs/PROJECT-BLUEPRINT.md) and [Roadmap](../docs/ROADMAP.md) for the full platform plan.*
