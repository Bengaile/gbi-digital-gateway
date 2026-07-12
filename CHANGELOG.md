# Changelog

All notable changes to the GBI Digital Gateway project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.2.0] - 2025-07-12

### Changed

- Reduced Hero section height by ~20% for improved visual balance — feature cards visible sooner.
- Updated page backgrounds from green-tinted gradients to clean enterprise white (`#FAFBFC`) across hero, page headers, and section-alt areas.
- Revised GBI Gateway headline to **"One Secure Platform for Running Your Business"**.
- Revised GBI Gateway subtitle to emphasize document collection, workflow automation, client communication, and financial visibility.
- Improved spacing between Hero and feature card sections.
- Refined overall SaaS presentation while preserving existing GBI branding, green accents, gold accents, cards, buttons, and icons.

## [1.1.1] - 2025-07-08

### Changed

- About page timeline heading updated from "Building GBI — Year by Year" to **"From Enterprise Experience to Local Impact"** — reflecting the arc from enterprise consulting to serving Northern Kentucky and Greater Cincinnati.
- Enterprise experience date range updated from "2010s–2020s" to **"2010–Present"** for clarity and readability.

### Content Rules

- Timeline heading "From Enterprise Experience to Local Impact" is now permanent.
- Date label "2010–Present" is now permanent. Do not revert to "2010s–2020s."

## [1.1.0] - 2025-07-08

### Changed

- Replaced entire About page timeline with the **canonical company history** — this is now the permanent source of truth:
  - **2008** — GBI Partners Founded. Accounting, financial advisory, and financial systems consulting throughout the United States.
  - **2011** — International Consulting Expansion. Enterprise financial systems consulting in Dubai and Abu Dhabi.
  - **2010s–2020s** — Enterprise Finance & Technology Leadership. Consulting across healthcare, higher education, manufacturing, public sector, and commercial organizations. Services included financial systems implementations, accounting transformation, business process improvement, workflow automation, financial reporting modernization, and executive financial advisory.
  - **2026** — Northern Kentucky Headquarters. Established headquarters in Union, Kentucky, serving Northern Kentucky and Greater Cincinnati.
- Removed previous "2025 — GBI Partners Launches in Northern Kentucky" and "Future — The Journey Continues" entries which are superseded by this canonical version.

### Content Rules Established

- The 2008 founding entry must always reference the **United States**. GBI Partners operated across multiple states (South Carolina, Minnesota, South Dakota, Kentucky) before establishing Northern Kentucky as its headquarters.
- **Northern Kentucky** is the current headquarters and primary service area — never the founding location.
- This timeline must not be reverted, simplified, or replaced with earlier wording in any future update.

## [1.0.3] - 2025-07-08

### Changed

- Corrected 2008 timeline entry on the About page. GBI Partners was founded to serve businesses throughout the **United States**, not specifically Northern Kentucky. Northern Kentucky – Greater Cincinnati is the current regional headquarters and market focus (2025), not the original founding location.

### Notes

- Factual requirement established: the 2008 founding entry must reference the United States. Northern Kentucky / Cincinnati should only appear in current-market or current-location contexts.

## [1.0.2] - 2025-07-08

### Added

- `website/start.html` — Dedicated QR code landing page at `/start` for business cards, brochures, flyers, and client handouts.
  - Hero with "Financial Clarity for Growing Businesses" headline and "Schedule a Complimentary Consultation" CTA.
  - Five numbered service cards: Accounting & Reporting, Advisory & Cash Flow Visibility, Business Process Improvement, Marketing & Digital Platforms, Automation & AI-Assisted Workflows.
  - "Why GBI" section: "Built for Small Business Owners Who Need More Than Bookkeeping."
  - Consultation CTA section.
  - Contact card with Gaile Mattison's name, title, phone, email, website, and Northern Kentucky · Cincinnati location.
  - Full SEO title and meta description.
- CSS for `.start-services`, `.start-svc`, `.start-why`, `.start-contact-card` components with responsive breakpoints.

### Notes

- Page is not in the main navigation — accessible directly at `/start` for QR code use.
- No API keys, credentials, or real client data included.

## [1.0.1] - 2025-07-07

### Changed

- Refined About page timeline to align with GBI Partners brand and regional market focus.
- Renamed 2025 milestone from "GBI Gateway Platform" to **"GBI Partners Launches in Northern Kentucky."**
- Updated 2025 description to highlight Northern Kentucky – Greater Cincinnati market, Strategy/Systems/Growth methodology, and GBI Gateway platform development.
- Renamed final timeline milestone from "Continued Growth" to **"The Journey Continues."**
- Updated future description to emphasize continued investment in practical technology, AI-assisted workflows, and GBI Gateway across the Northern Kentucky – Greater Cincinnati region.

## [1.0.0] - 2025-07-07

### Added

- **Multi-page website architecture** — site refactored from single page to six separate HTML pages: Home, Services, Client Success, GBI Gateway, About, Contact.
- `services.html` — Full services page organized around three pillars (Strategy, Systems, Growth) with 8 service cards per pillar, pillar headers, and inline CTAs.
- `client-success.html` — Three professional consulting case studies (Retail Specialty Food, Professional Services, Website Modernization) with problem/solution/result format.
- `gateway.html` — GBI Gateway platform page with 11 feature cards, vision section, and bridge CTA.
- `about.html` — Professional About page with Gaile Mattison biography, Mission/Vision/Core Values cards, company timeline, and experience stats.
- `contact.html` — Contact page with phone (859.222.8710), email, business hours, location (Union, Kentucky), Google Maps placeholder, and full contact form.
- `docs/forms-library.md` — Complete GBI Forms Library with 20 forms across 5 categories (Marketing, Client Onboarding, Monthly Accounting, Advisory, Internal), each with purpose, fields, Google Sheets output, Drive destinations, and n8n automation notes.
- `docs/gbi-method.md` — The GBI Method (Discover → Diagnose → Design → Deploy → Grow) with phase descriptions, service mappings, Gateway integration, onboarding alignment, and monthly operations cycle.
- New CSS for page headers, service cards, pillar headers, case studies, about cards, values lists, experience stats, timeline, map placeholder, form title, and active nav states.
- Hero badge ("GBI PARTNERS LLC") restored above headline.

### Changed

- Homepage hero updated: subtitle matches Phase 3 spec, secondary CTA changed to "Explore the GBI Gateway."
- Service card descriptions updated to match Phase 3 spec language.
- Navigation links now point to separate HTML pages instead of anchor sections.
- Footer links updated across all pages for multi-page architecture.
- `README.md` fully rewritten for Phase 3: includes page inventory, repo structure, development workflow, and current status.

### Notes

- All location references confirmed as Union, Kentucky (no Florence references remain).
- No API keys, credentials, or real client data included.
- Site remains static HTML/CSS/JavaScript — no frameworks.

## [0.9.0] - 2025-07-07

### Added

- `website/about.html` — Professional About page with biography, education, 25+ year experience narrative, Mission/Vision/Values cards, four guiding principles, and career timeline (Foundation → Enterprise → 2008 Founded → Growth → Today).
- `website/contact.html` — Contact page with four info cards (phone, email, hours, location), full contact form with interest checkboxes, Google Maps placeholder, "Book a Consultation" CTA card, and quick-info sidebar.
- CSS for About page: `.about-layout`, `.photo-placeholder`, `.about-bio`, `.value-card`, `.value-icon`, `.principle`, `.timeline`, `.timeline-item`, `.timeline-marker`.
- CSS for Contact page: `.contact-info-card`, `.contact-info-icon`, `.map-placeholder`, `.contact-cta-card`, `.contact-quick`.
- Responsive rules for About and Contact page components at 900px and 600px breakpoints.

### Notes

- The website is now a complete 6-page professional consulting firm site: Home, Services, Client Success, GBI Gateway, About, Contact.
- All pages share the same nav, footer, CSS, and JS.
- All pages use Union, Kentucky as the location.
- No frameworks introduced — remains static HTML/CSS/JavaScript.
- No real client data or credentials included.

## [0.8.1] - 2025-07-07

### Changed

- Corrected GBI Partners location from Florence, Kentucky to **Union, Kentucky** across all files.

### Files Updated

- `website/index.html` — contact section and footer
- `docs/manuals/operations-manual-v1.html` — cover page and marketing section
- `docs/manuals/operations-manual-v2.html` — cover page and company info table

## [0.7.1] - 2025-07-07

### Added

- `website/gbi-logo.svg` — Full signature logo with updated banner: **Strategy | Systems | Advisory** (replaces "Advisory Accounting"). Includes GBI mark, bar chart icon, gold gradients, green ribbon banner, tagline, and EST. 2008.
- `website/gbi-logo-nav.svg` — Compact navigation logo (GBI mark + PARTNERS text) for the top nav bar.
- `branding/gbi-logo-full.svg` — Copy of full signature logo for branding reference.
- `branding/gbi-logo-nav.svg` — Copy of nav logo for branding reference.
- `branding/gbi-partners-logo-original.jpeg` — Original uploaded logo for reference.

### Changed

- Navigation now uses the real SVG logo (`gbi-logo-nav.svg`) instead of the placeholder green "G" square.
- Hero section now displays the full signature logo (`gbi-logo.svg`) above the headline instead of a text badge.
- Footer uses the nav logo SVG instead of placeholder marks.
- Banner text updated from "ADVISORY ACCOUNTING" to **"STRATEGY | SYSTEMS | ADVISORY"** across all logo assets.

## [0.7.0] - 2025-07-07

### Added

- **The GBI Journey** — horizontal 5-step roadmap (Discovery → Client Success → Implementation → GBI Gateway → Growth) with icons, descriptions, and contextual links to each section. Collapses to a vertical grid on mobile.
- **Philosophy section** ("We Build Business Systems") — dark-background section with three-paragraph statement and five outcome pills (Increase Revenue, Improve Efficiency, Reduce Manual Work, Financial Visibility, Repeatable Processes) with hover effects.
- **Always Improving section** ("Every Client Makes GBI Better") — split layout with text and blockquote card reinforcing continuous improvement philosophy.
- Multi-path CTA section — "Choose your path forward" with four buttons (Schedule a Discovery Call, Explore Client Success, Visit the GBI Gateway, See Our Services).
- CSS for journey roadmap, connectors, philosophy outcomes, improving blockquote, and CTA paths with full responsive breakpoints.
- New fade-in animation targets for journey steps, philosophy, and improving sections.

### Changed

- Hero subtitle updated from service-focused to outcome-focused: "Helping growing businesses replace chaos with repeatable business systems through financial clarity, smart automation, and practical technology."
- Hero secondary CTA changed from "Tell Us About Your Business" to "See How It Works" linking to the Journey section.
- GBI Gateway section description strengthened: "Your secure business operating platform" with expanded supporting text about connecting customers, vendors, employees, and processes.

### Notes

- All existing sections (Client Success Center, GBI Gateway, Portfolio, About, Contact) are preserved unchanged.
- No real client data or credentials included.
- The page now guides visitors through a logical journey from learning about GBI to becoming long-term clients.

## [0.6.0] - 2025-07-07

### Added

- **GBI Gateway** — new primary section replacing the old "Digital Gateway" / platform placeholders.
  - Eight interactive feature cards: Client Portal, Vendor Portal, Customer Portal, Document Center, Scheduling Center, Financial Dashboard, AI & Business Automation, GBI Apps.
  - Each card includes icon, description, feature list, and status badge (Coming Soon, Available, Future Enhancement, Future Roadmap).
  - Cards use gradient icon backgrounds and lift-on-hover interaction.
- **Vision section** ("One Platform. One Business.") on dark background explaining GBI's long-term platform vision.
- **Cross-link section** bridging GBI Gateway to Client Success Center with CTA to visit Client Success.
- "GBI Gateway" added as primary navigation item.
- Footer expanded to 5 columns: brand, Services, GBI Gateway, Client Success, Connect.
- CSS for `.gw-grid`, `.gw-card`, `.gw-card-icon`, `.gw-status` badges, `.gw-vision-text`, `.gw-bridge-card` with full responsive breakpoints.
- Gateway cards added to scroll fade-in animations.

### Changed

- Renamed all references from "Digital Gateway" and "GBI Digital Gateway" to **GBI Gateway** throughout the website (navigation, about section, footer, CTA sections).
- Navigation reordered: Services, Client Success, GBI Gateway, About, Contact.
- Footer grid expanded from 4 to 5 columns.

### Notes

- Client Success Center is fully preserved and unchanged.
- Client Success explains **how GBI works with clients** (onboarding/implementation).
- GBI Gateway is **where clients interact with the systems GBI builds** (operational platform).
- Both sections coexist and cross-link to each other.
- No real client data or credentials included.

## [0.5.0] - 2025-07-07

### Added

- **Client Success Center** — new major section of the website with five subsections:
  - **How We Partner** — side-by-side cards showing GBI responsibilities and client responsibilities with distinct visual treatment.
  - **Project Requirements** — eight accordion-style expandable sections covering Website Development, Online Ordering, Customer Portal, Vendor Portal, Accounting Advisory, Monthly Bookkeeping, AI & Business Automation, and Business Process Consulting. Each includes what GBI provides and what the client needs to prepare.
  - **Download Center** — seven downloadable resource cards (Client Success Guide, Website Checklist, Online Ordering Checklist, Monthly Bookkeeping Checklist, Loan Readiness Checklist, Business Process Assessment, AI Readiness Checklist) with placeholder descriptions.
  - **FAQ** — six accordion-style questions and answers covering timeline, information readiness, project start, meeting frequency, change requests, and post-launch support.
  - **Project Readiness Assessment** — interactive 12-item checklist across three categories (Business Basics, Digital Presence, Financial & Operations) with real-time scoring and contextual messages that update as items are checked.
- "Client Success" added to main navigation and footer.
- Quick-nav link bar within the Client Success landing section for jumping to subsections.
- GBI philosophy statement block.
- Accordion CSS with open/close animations, chevron rotation, icon wraps, and checklist styling.
- Partner card CSS with green/gold top-border accents.
- Download card CSS with hover states.
- Readiness assessment CSS with score display and message area.
- `.grid-2` layout utility.
- Footer updated to four columns (Services, Client Success, Connect).
- Accordion toggle JS with single-open-per-group behavior.
- Readiness assessment JS with dynamic scoring and four message tiers.

### Changed

- Updated `app.js` fade-in selectors to include all new component types.
- Footer grid changed from 3-column to 4-column layout.

### Notes

- All download cards are placeholders — PDF files are not yet created.
- The readiness assessment is interactive but does not submit data.
- No real client data is included.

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
