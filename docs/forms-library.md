# GBI Forms Library

**Version:** 1.0
**Last Updated:** July 2025
**Status:** Planning

---

## Overview

The GBI Forms Library is the centralized catalog of all forms used across GBI Partners' client engagements, marketing, and internal operations. Forms are organized by function and designed to feed structured data into Google Sheets and Google Drive for processing, tracking, and future automation.

---

## 01 — Marketing Forms

### Contact Us
- **Purpose:** Initial inquiry from website visitors.
- **Suggested Fields:** Name, Company, Email, Phone, Message
- **Google Sheets Output:** Timestamp, Name, Company, Email, Phone, Message
- **Google Drive Destination:** GBI Internal / Marketing / Inquiries
- **Automation Notes (n8n):** Auto-reply email. Notify GBI team via email. Create follow-up task.

### Book a Consultation
- **Purpose:** Schedule a consultation meeting.
- **Suggested Fields:** Name, Company, Email, Phone, Preferred Date, Preferred Time, Topic
- **Google Sheets Output:** Timestamp, Name, Company, Email, Phone, Preferred Date, Preferred Time, Topic
- **Google Drive Destination:** GBI Internal / Marketing / Consultations
- **Automation Notes (n8n):** Calendar event creation. Confirmation email. Reminder 24 hours before.

### Tell Us About Your Business
- **Purpose:** Detailed inquiry with service interest checkboxes.
- **Suggested Fields:** Name, Company, Email, Phone, Preferred Contact Method, Service Interests (checkboxes), Message
- **Google Sheets Output:** Timestamp, Name, Company, Email, Phone, Contact Method, Services Selected, Message
- **Google Drive Destination:** GBI Internal / Marketing / Inquiries
- **Automation Notes (n8n):** Route based on service interest. Tag lead type. Auto-reply.

---

## 02 — Client Onboarding Forms

### New Client Intake
- **Purpose:** Comprehensive information gathering after engagement is signed.
- **Suggested Fields:** Business Name, DBA, EIN, Business Type, Formation Date, Business Address, Owner Name, Owner Email, Owner Phone, Industry, Number of Employees, Annual Revenue Range, Current Accounting Software, Current Website, Current POS, Business Goals, Primary Challenges
- **Google Sheets Output:** All fields with timestamp
- **Google Drive Destination:** Clients / [Client Name] / 01 – Engagement
- **Automation Notes (n8n):** Create client folder structure. Populate client profile. Send welcome packet.

### Software & Access Checklist
- **Purpose:** Inventory of client's current software and access credentials needed.
- **Suggested Fields:** QuickBooks Access (Y/N), Bank Login Access (Y/N), Credit Card Login Access (Y/N), Payroll System, POS System, Website Platform, Email Provider, Cloud Storage, Other Software
- **Google Sheets Output:** Client Name, all access status fields
- **Google Drive Destination:** Clients / [Client Name] / 02 – Intake & Documents
- **Automation Notes (n8n):** Flag missing access items. Generate access request emails.

### Banking Information Checklist
- **Purpose:** Collect banking details for reconciliation setup.
- **Suggested Fields:** Bank Name, Account Type, Last 4 of Account, Online Access Status, Statement Delivery Method, Number of Accounts, Credit Card Accounts
- **Google Sheets Output:** All fields
- **Google Drive Destination:** Clients / [Client Name] / 03 – Financials
- **Automation Notes (n8n):** None initially. Data reference only.

### Payroll Setup Checklist
- **Purpose:** Gather payroll configuration details.
- **Suggested Fields:** Payroll Provider, Pay Frequency, Number of Employees, W-4 Status, State Withholding, Benefits Deductions, Payroll Reporting Needs
- **Google Sheets Output:** All fields
- **Google Drive Destination:** Clients / [Client Name] / 03 – Financials
- **Automation Notes (n8n):** None initially.

---

## 03 — Monthly Accounting Forms

### Monthly Document Upload
- **Purpose:** Recurring collection of monthly financial documents.
- **Suggested Fields:** Client Name, Month/Year, Bank Statements (upload), Credit Card Statements (upload), Loan Statements (upload), Payroll Reports (upload), POS Reports (upload), Other Documents (upload), Notes
- **Google Sheets Output:** Client Name, Month, Document Types Submitted, Timestamp
- **Google Drive Destination:** Clients / [Client Name] / 02 – Intake & Documents / [Month]
- **Automation Notes (n8n):** Auto-send monthly reminder on the 1st. Track receipt status. Notify GBI when all docs received.

### Vendor Invoice Upload
- **Purpose:** Submit individual vendor invoices for processing.
- **Suggested Fields:** Client Name, Vendor Name, Invoice Number, Invoice Date, Amount, Due Date, Invoice File (upload), Notes
- **Google Sheets Output:** All fields
- **Google Drive Destination:** Clients / [Client Name] / 02 – Intake & Documents / Vendor Invoices
- **Automation Notes (n8n):** Create AP entry draft. Notify assigned bookkeeper.

### Bank Statement Upload
- **Purpose:** Dedicated bank statement submission.
- **Suggested Fields:** Client Name, Bank Name, Account (last 4), Statement Month, File (upload)
- **Google Sheets Output:** Client, Bank, Account, Month, Timestamp
- **Google Drive Destination:** Clients / [Client Name] / 03 – Financials / Bank Statements

### Payroll Report Upload
- **Purpose:** Monthly payroll report submission.
- **Suggested Fields:** Client Name, Payroll Provider, Pay Period, Report File (upload)
- **Google Sheets Output:** Client, Provider, Period, Timestamp
- **Google Drive Destination:** Clients / [Client Name] / 03 – Financials / Payroll

### Open Items Response Form
- **Purpose:** Client responses to open questions during month-end close.
- **Suggested Fields:** Client Name, Item Reference Number, Question, Client Response, Supporting Document (upload)
- **Google Sheets Output:** All fields
- **Google Drive Destination:** Clients / [Client Name] / 06 – Reports & Deliverables
- **Automation Notes (n8n):** Update open items tracker. Notify bookkeeper.

---

## 04 — Advisory Forms

### Cash Flow Planning Questionnaire
- **Purpose:** Gather data for cash flow analysis and planning.
- **Suggested Fields:** Client Name, Current Cash Position, Monthly Fixed Expenses, Variable Expense Range, Revenue Seasonality, Major Upcoming Expenses, Growth Plans, Financing Considerations
- **Google Sheets Output:** All fields
- **Google Drive Destination:** Clients / [Client Name] / 06 – Reports & Deliverables

### Budget Planning Form
- **Purpose:** Input for annual or quarterly budget development.
- **Suggested Fields:** Client Name, Budget Period, Revenue Targets, Expense Categories, Capital Expenditure Plans, Hiring Plans, Notes
- **Google Sheets Output:** All fields
- **Google Drive Destination:** Clients / [Client Name] / 06 – Reports & Deliverables

### KPI Questionnaire
- **Purpose:** Identify meaningful KPIs for the client's business.
- **Suggested Fields:** Client Name, Industry, Business Goals, Current Metrics Tracked, Decision Frequency, Reporting Preferences
- **Google Sheets Output:** All fields
- **Google Drive Destination:** Clients / [Client Name] / 06 – Reports & Deliverables

### Quarterly Business Review Intake
- **Purpose:** Pre-meeting data collection for quarterly advisory reviews.
- **Suggested Fields:** Client Name, Quarter, Top 3 Wins, Top 3 Challenges, Questions for GBI, Goals for Next Quarter
- **Google Sheets Output:** All fields
- **Google Drive Destination:** Clients / [Client Name] / 07 – Communication

---

## 05 — Internal GBI Forms

### New Website Project Intake
- **Purpose:** Internal form for scoping a new website project.
- **Suggested Fields:** Client Name, Project Type, Target Launch Date, Pages Needed, Special Features, Content Status, Domain Status, Hosting Status, Notes
- **Google Sheets Output:** All fields
- **Google Drive Destination:** GBI Internal / Projects

### Automation Request
- **Purpose:** Request for a new automation workflow.
- **Suggested Fields:** Requestor, Process to Automate, Current Steps, Tools Involved, Desired Outcome, Priority
- **Google Sheets Output:** All fields
- **Google Drive Destination:** GBI Internal / Automation

### Internal Change Request
- **Purpose:** Request changes to internal processes, templates, or documentation.
- **Suggested Fields:** Requestor, Area (Website, Docs, Templates, SOPs, Other), Description, Reason, Priority
- **Google Sheets Output:** All fields

### SOP Update Request
- **Purpose:** Flag an SOP that needs updating.
- **Suggested Fields:** SOP Name/Number, Current Issue, Suggested Change, Requestor
- **Google Sheets Output:** All fields

### Support Ticket
- **Purpose:** Client or internal support request.
- **Suggested Fields:** Requestor, Client Name, Issue Type (Bug, Content Update, Feature Request, Question), Description, Priority, Screenshots (upload)
- **Google Sheets Output:** All fields with timestamp
- **Automation Notes (n8n):** Auto-assign based on type. Send acknowledgment. Track resolution time.

### Client Offboarding Checklist
- **Purpose:** Ensure clean transition when a client engagement ends.
- **Suggested Fields:** Client Name, Offboarding Date, Access to Revoke, Documents to Return, Final Deliverables, Notes
- **Google Sheets Output:** All fields
- **Google Drive Destination:** Clients / [Client Name] / 01 – Engagement

---

## Implementation Notes

- All forms will be built in **Google Forms** initially.
- Form responses feed into **Google Sheets** for tracking and reporting.
- File uploads route to the appropriate **Google Drive** folder.
- Future automation will be implemented through **n8n** (self-hosted workflow automation) to trigger emails, create tasks, and update trackers.
- Each form should include the GBI logo and follow brand color guidelines.
- Forms should be tested with sample data before client use.

---

*This library is a living document. Add new forms as needs emerge. Version and date each addition.*
