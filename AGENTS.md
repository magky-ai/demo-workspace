# AGENTS.md

Instructions for AI coding agents working inside this MagickMonkey workspace repository.

## Repository Layout

- `scripts/` — Browser Web Scripts (`*.ts` / `*.js`).
- `skills/` — Agent Skills (`*.skill.md` with YAML frontmatter).
- `config/` — Workspace runtime configuration (`*.json`).
- `.magickmonkey.json` — Workspace ownership marker. **Do not delete or rename.**

## Conventions

- **No secrets in Git**: Never commit API keys, OAuth tokens, cookies, or credentials.
- **No build artifacts**: Compiled JS bundles are managed by the MagickMonkey server in Turso (`compiled_artifacts`), not committed here.
- **Web Scripts (`scripts/`)**: Follow Tampermonkey / `GME_*` conventions, keep DOM side effects scoped, and avoid fragile selectors when stable attributes exist.
- **Agent Skills (`skills/`)**: Use `*.skill.md` with valid YAML frontmatter (`name`, `description`, etc.) and concise, actionable instructions.
- **Minimal diffs**: Preserve unrelated scripts, skills, and configs when editing.

## Git Workflow

- Use `dev` for development and iteration; promote tested changes to `main` for stable production use.
- Write clear, scoped commit messages (e.g. `feat(scripts): ...`, `feat(skills): ...`, `chore: ...`).
- Do not force-push over shared branches.
