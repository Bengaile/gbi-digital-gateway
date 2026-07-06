# Templates

This directory contains reusable templates used in GBI Partners client engagements, internal operations, and platform delivery.

---

## Purpose

Templates ensure consistency, reduce setup time, and codify best practices across every client engagement. Rather than reinventing a checklist or form for each new client, the team starts from a proven template and customizes as needed.

## Planned Templates

### Client Onboarding

| Template | Description |
|----------|-------------|
| Client Intake Checklist | Comprehensive checklist of information and documents needed from a new client before engagement begins. |
| Discovery Meeting Agenda | Structured agenda for the initial discovery meeting covering business overview, pain points, current systems, and goals. |
| New Client Welcome Packet | Introductory document explaining what the client can expect, how to access the portal, and key contacts. |

### Accounting Operations

| Template | Description |
|----------|-------------|
| Monthly Close Checklist | Step-by-step checklist for completing the month-end close process across all active clients. |
| Year-End Preparation Checklist | Tasks and documents required to prepare a client's books for tax season and CPA handoff. |
| Vendor Tracker | Template for tracking vendor relationships, payment terms, W-9 status, and 1099 requirements. |
| Open Items Tracker | Running log of outstanding questions, missing documents, and unresolved items for a client engagement. |

### Process and Workflow

| Template | Description |
|----------|-------------|
| SOP Template | Standard format for documenting a standard operating procedure with purpose, steps, and responsible parties. |
| Workflow Template | Reusable structure for defining a multi-step business workflow with triggers, actions, and outcomes. |
| Approval Workflow Template | Framework for defining review and approval chains for deliverables and financial transactions. |

### Implementation and Support

| Template | Description |
|----------|-------------|
| Implementation Guide | Step-by-step playbook for setting up a new client in the GBI Digital Gateway platform. |
| Support Handoff Guide | Checklist and reference document for transitioning a client or engagement to a different team member. |
| System Configuration Checklist | Template for documenting how a client's systems (QuickBooks, POS, website, integrations) are configured. |

### External Forms

| Template | Description |
|----------|-------------|
| Google Forms Specifications | Field definitions and logic for intake forms built in Google Forms. |
| Formspree Configuration | Field mappings and submission handling for Formspree-powered contact and onboarding forms. |
| Google Drive Folder Structure | Standardized folder hierarchy for client workspaces in Google Drive. |

## File Conventions

- Store templates as Markdown files unless the template is inherently a different format (e.g., a spreadsheet template stored as `.xlsx`).
- Use descriptive, lowercase filenames with hyphens (e.g., `monthly-close-checklist.md`).
- Include a header block in each template with the title, version, last updated date, and a brief description.
- When a template is updated, commit the change. Git history preserves all previous versions automatically.

## Security

- **Never include real client data in a template.** Use placeholder text, fictional examples, or `[SAMPLE]` labels.
- Review the [Security Guidelines](../docs/SECURITY.md) before adding any template that references client information.

---

*A good template saves hours across every engagement. Build it once, use it everywhere.*
