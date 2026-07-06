# Prompts

This directory contains version-controlled AI prompt templates used in the development, operation, and delivery of the GBI Digital Gateway platform.

---

## Purpose

Prompts are product artifacts. The instructions we give to AI models directly affect the quality of what they produce — so we treat prompts with the same care as code and documentation. They are versioned, reviewed, and improved over time.

## What Goes Here

### Development Prompts

Prompts used during the design and build process:

- Website design and copy generation.
- Component scaffolding and code generation.
- Architecture review and technical design assistance.
- Documentation drafting and refinement.
- Database schema design.

### Operations Prompts

Prompts used in GBI Partners' client delivery workflows:

- Document classification and data extraction.
- Financial memo and summary drafting.
- Client communication templates.
- Anomaly detection and review assistance.
- Report narrative generation.

### Marketing Prompts

Prompts used for brand and growth activities:

- Website copy and landing page content.
- Blog posts and educational articles.
- Social media content.
- Email campaign copy.
- SEO metadata generation.

## Supported Models

Prompts may be designed for use with any of the following:

- **Anthropic Claude** (Claude Sonnet, Claude Opus)
- **OpenAI ChatGPT** (GPT-4, GPT-4o)
- **Google Gemini**

Each prompt file specifies which model it was designed and tested against.

## File Conventions

- One prompt per file, saved as Markdown (`.md`).
- Use descriptive, lowercase filenames with hyphens (e.g., `claude-website-redesign-v2.md`).
- Include the following metadata block at the top of every prompt file:

```markdown
# [Prompt Title]

- **Model:** Claude Sonnet 4.6
- **Version:** 1.0
- **Purpose:** [One-line description of what this prompt produces]
- **Last Used:** [Date]
- **Status:** Active | Archived
```

- When updating a prompt, increment the version number and commit. Git history preserves every previous version automatically.
- Prompts that are no longer in use should be marked `Status: Archived` rather than deleted.

## Security

- **Never include real client data in a prompt file.** Use sample or fictional data only.
- **Never embed API keys or credentials** in prompt text.
- Review the [Security Guidelines](../docs/SECURITY.md) before adding any new prompt.

---

*Well-crafted prompts are a competitive advantage. Invest in them.*
