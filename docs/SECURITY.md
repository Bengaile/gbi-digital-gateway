# GBI Digital Gateway — Security and Privacy Guidelines

**Version:** 1.0
**Last Updated:** July 2025

---

## Overview

GBI Digital Gateway handles sensitive financial data for small business clients. Security and privacy are foundational requirements — not optional features. Every contributor to this repository must follow the guidelines below.

---

## Repository Access

**This repository must remain private at all times.**

- The `gbi-digital-gateway` repository is set to **Private** on GitHub.
- Do not change the visibility to Public under any circumstances.
- Access is limited to authorized GBI Partners team members and approved collaborators.
- Review repository access periodically and remove anyone who no longer requires it.

---

## Credentials and Secrets

**Never commit API keys, passwords, tokens, or private credentials to this repository.**

This applies to every file in the repository — code, configuration, documentation, prompts, and notes.

### What Must Never Be Committed

- API keys (Anthropic, OpenAI, Google, Stripe, QuickBooks, or any other service).
- Database connection strings.
- OAuth client secrets.
- Encryption keys or certificates.
- Passwords or passphrases.
- Session tokens or JWTs.
- SSH private keys.
- `.env` files containing any of the above.

### How to Handle Secrets

- **Local development:** Store secrets in a `.env` file in the project root. The `.gitignore` file is configured to exclude `.env` files from version control.
- **CI/CD and production:** Use [GitHub Secrets](https://docs.github.com/en/actions/security-for-github-actions/security-guides/using-secrets-in-github-actions) or an equivalent secrets management service (e.g., AWS Secrets Manager, HashiCorp Vault).
- **Documentation references:** When documenting configuration that requires a secret, use a placeholder like `YOUR_API_KEY_HERE` or `<REDACTED>`. Never paste a real value, even temporarily.

### If a Secret Is Accidentally Committed

1. **Immediately rotate the credential** — generate a new key or password through the affected service.
2. Remove the secret from the file and commit the fix.
3. Note that Git history retains the old commit. For highly sensitive keys, consider using `git filter-branch` or [BFG Repo-Cleaner](https://rtyley.github.io/bfg-repo-cleaner/) to purge the value from history.
4. Verify the rotated credential works in all environments before deleting the old one.

---

## Client Data

**Never commit real client data to this repository.**

GBI Partners has a professional and legal obligation to protect client financial information. This repository is a product development workspace — it is not a data store.

### Rules

- No client names, business names, or contact information.
- No bank account numbers, routing numbers, or credit card numbers.
- No tax identification numbers (EIN, SSN, ITIN).
- No financial statements, invoices, or transaction records from real clients.
- No QuickBooks exports, bank statement PDFs, or payroll reports.
- No signed contracts, engagement letters, or legal documents.

### When You Need Sample Data

- Create clearly fictional examples (e.g., "Acme Coffee LLC", "Sample Vendor Inc.").
- Use obviously fake numbers (e.g., account number `000-000-0000`, EIN `00-0000000`).
- Label all sample data explicitly as `[SAMPLE]` or `[REDACTED]`.
- Store sample data files in a clearly named directory (e.g., `templates/samples/`).

---

## Environment Files

The following files are excluded from version control via `.gitignore`:

```
.env
.env.local
.env.development
.env.production
.env.*.local
```

When a new environment variable is introduced, document the variable name and a description of its purpose in the relevant README or a `docs/ENVIRONMENT.md` file — but never document its value.

Example:

```
ANTHROPIC_API_KEY=        # API key for Claude integration (obtain from console.anthropic.com)
DATABASE_URL=             # PostgreSQL connection string
SMTP_HOST=                # Email service hostname for notifications
```

---

## GitHub Configuration

### Branch Protection (Recommended)

When active development begins, enable the following protections on the `main` branch:

- Require pull request reviews before merging.
- Require status checks to pass before merging.
- Do not allow force pushes.
- Do not allow deletion of the `main` branch.

### GitHub Secrets

When CI/CD pipelines or deployments are configured, use GitHub Secrets to store:

- API keys for external services.
- Database credentials.
- Deployment tokens.
- Encryption keys.

Secrets are accessed in GitHub Actions workflows via `${{ secrets.SECRET_NAME }}` and are never exposed in logs.

---

## General Security Practices

- Keep dependencies updated. When application code is introduced, monitor for known vulnerabilities.
- Use HTTPS for all external service connections.
- Validate and sanitize all user input in any form or API endpoint.
- Apply the principle of least privilege — grant only the access that is needed.
- Log security-relevant events (authentication attempts, permission changes, data access) but never log sensitive data values.
- Review this document at the start of each new development phase.

---

*Security is everyone's responsibility. When in doubt, ask before committing.*
