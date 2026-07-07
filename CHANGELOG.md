# Changelog

All notable changes to the GBI Digital Gateway project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [0.4.0] - 2025-07-06

### Changed

- Repositioned the entire homepage as the digital front door for GBI Partners — a boutique Financial Operations and Digital Business solutions firm.
- Replaced hero headline with "Financial Clarity for Growing Businesses" and supporting subheading focused on confidence and practical solutions.
- Restructured services into three clear solution areas: Build Your Financial Foundation, Modernize Your Business, and Improve & Grow.
- Replaced "Strategy | Systems | Growth" cards with solution-oriented cards showing specific service offerings.
- Simplified the path to engagement: "Schedule a Discovery Call" and "Tell Us About Your Business" as the two primary actions.

### Added

- Contact form section with brief intake fields: name, company, email, phone, preferred contact method, interest checkboxes, and optional message.
- Portfolio section with three abstract mockups: Small Business Website, Online Ordering System, and Financial Dashboard.
- Platform architecture placeholder section (GBI Digital Gateway) with four "Coming soon" cards: Scheduling, Secure Document Upload, Payments, and Client Portal.
- "How to Get Started" section with three simple steps replacing the previous multi-step onboarding flow.
- About section with trust stats grid (Founded 2008, 25+ Years, 100s of Businesses, 1 Integrated Partner).
- New CSS for solution cards, portfolio cards, platform cards, contact form, trust stats, radio/checkbox groups, and responsive form layout.
- `.btn-outline-dark` and `.btn-green` button variants.
- `.grid-4` layout for platform cards.

### Removed

- Previous document intake mock, workflow automation section, dashboard cards, and portal preview — these will return in future phases as functional features rather than static mocks.
- "Strategy | Systems | Growth" branding from hero and primary messaging. The three solution areas now carry the positioning.

### Notes

- This is a messaging and content architecture change. The visual design system, colors, typography, and responsive framework are preserved.
- No real client data or credentials are included.
- The contact form is front-end only — no backend submission yet.

## [0.3.1] - 2025-07-06

### Changed

- Updated homepage hero to Strategy | Systems | Growth headline format with gold dividers and Financial Clarity for Growing Businesses subheadline.
- Repositioned all messaging: GBI Partners is the company, GBI Digital Gateway is the platform that powers GBI Partners' services.
- Updated navigation: removed Home link, changed button to "Schedule Consultation", reordered links to Services, Digital Gateway, Resources, About, Contact.
- Updated hero paragraph to clearly distinguish GBI Partners (the company) from the Digital Gateway (the platform).
- Updated Strategy, Systems, and Growth card descriptions to match refined messaging.
- Updated CTA section to lead with "Ready to simplify your operations?" and "Schedule a Consultation" button.
- Updated footer brand from "GBI Digital Gateway" to "GBI Partners" with "Strategy · Systems · Growth" tagline.
- Updated footer column headers to "Services" and "Digital Gateway".
- Updated root `README.md` to reflect company/platform hierarchy, brand refinement milestone, and current phase.

### Notes

- No application code changes. This is a brand and messaging refinement pass.
- Phase 2 brand refinement is now complete.

## [0.3.0] - 2025-07-06

### Added

- `website/` directory with complete static prototype of the GBI Digital Gateway landing page.
- `website/index.html` — Full landing page with eight sections: Hero, Platform Overview, Client Document Intake, Workflow Automation, Financial Operations Dashboard, Future Client Portal, Security & Privacy, and Roadmap.
- `website/styles.css` — Complete stylesheet with design tokens, card layouts, dashboard components, portal mock, roadmap timeline, responsive breakpoints, and scroll-triggered animations.
- `website/app.js` — Sticky navigation, mobile menu toggle, intersection observer scroll animations, and animated dashboard counters.
- `website/README.md` — Prototype documentation with viewing instructions, design tokens, and section inventory.
- Three mock dashboard cards: Documents Received, Open Items, and Workflow Status with animated counters and progress bars.
- Mock document intake tracker showing 5 sample items with received/pending states.
- Mock client portal interface with sidebar navigation and mini dashboard cards.
- Three workflow automation examples (client onboarding, month-end close, document upload).
- "View Client Intake Flow" button on hero and CTA sections.

### Changed

- Updated root `README.md` with `website/` in the repository structure and updated project status.

### Notes

- All data shown in the prototype is fictional sample data. No real client information is included.
- No API keys, credentials, or live integrations are present.
- Phase 2 (UX & Static Prototype) is now complete.

## [0.2.0] - 2025-07-06

### Added

- `docs/PROJECT-BLUEPRINT.md` — Complete platform blueprint covering public website, client portal, internal operations, document intake, workflow automation, AI-assisted review, reporting, and support documentation.
- `docs/ROADMAP.md` — Six-phase implementation roadmap with deliverables and exit criteria for each phase.
- `docs/SECURITY.md` — Security and privacy guidelines covering repository access, credentials, client data, environment files, and GitHub configuration.
- Enhanced `prompts/README.md` with prompt categories, model support, file conventions, and metadata format.
- Enhanced `templates/README.md` with complete template inventory covering onboarding, accounting operations, workflows, implementation, and external forms.
- Rewrote root `README.md` with product overview, current status, intended modules, repository structure, security summary, and development methodology.

### Notes

- No application code was created.
- Phase 1 (Foundation and Documentation) was completed.

## [0.1.0] - 2025-07-05

### Added

- Initial repository creation for GBI Digital Gateway.
- Established folder structure: `docs/`, `branding/`, `assets/`, `prompts/`, `templates/`.
- Root `README.md` with product overview and repository description.
- `CHANGELOG.md` initialized using Keep a Changelog format.
- `.gitignore` configured for common development artifacts.
- Descriptive `README.md` added to every directory.

### Notes

- No application code was created in this release.
- This version established the initial organizational foundation.
