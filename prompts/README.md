# Prompts

This directory contains version-controlled AI prompts used in the development, operation, and marketing of the GBI Digital Gateway platform.

**All prompts in this repository are treated as product artifacts.** They are version controlled, reviewed, and maintained with the same discipline as code and documentation.

## Contents

- **ChatGPT Prompts** — Prompts designed for use with OpenAI ChatGPT models.
- **Claude Prompts** — Prompts designed for use with Anthropic Claude models.
- **Gemini Prompts** — Prompts designed for use with Google Gemini models.
- **Development Prompts** — Prompts used to generate code, review architecture, write tests, or assist in technical implementation.
- **Marketing Prompts** — Prompts used to generate marketing copy, social media content, email campaigns, and brand messaging.
- **Website Prompts** — Prompts used to generate website content, page copy, SEO metadata, and design specifications.

## Conventions

- Store each prompt as a standalone Markdown file.
- Use clear, descriptive filenames (e.g., `claude-website-redesign-v1.md`).
- Include the following metadata at the top of each prompt file:
  - **Model** — The AI model the prompt was designed for.
  - **Version** — The prompt version number.
  - **Purpose** — A one-line description of what the prompt produces.
  - **Last Used** — The date the prompt was last used in production.
- When a prompt is revised, increment the version and commit the updated file so the full history is preserved in Git.
