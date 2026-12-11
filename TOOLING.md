# Tooling — Ostrelle

Installed and verified on 2026-12-10 (see PROJECT_PLAN.md §2 for the preflight).

## Runtime

| Tool | Version | Notes |
| --- | --- | --- |
| Node.js | v24.19.0 | ≥ 22.20 required by Taste Skill |
| npm | 12.2.2 | project-local installs only |
| OpenCode CLI | v2.5.1 | |
| Chrome | installed | `C:\Program Files\Google\Chrome\Application\chrome.exe` |
| Edge | installed | fallback for the Taste Skill scripts |

## Skills (project scope, `.agents/skills/`)

| Skill | Source | Version | Verified |
| --- | --- | --- | --- |
| `design-taste-frontend` | `github.com/Leonxlnx/taste-skill` | 2.5.1 | `npx skills list`; `SKILL.md` read in full |
| `web-design-guidelines` | `vercel-labs/agent-skills` | 1.1.0 | `npx skills list`; guidelines are bundled in `references/command.md` and pinned to a commit (the skill says not to fetch at review time — recorded deviation from AGENTS.md §2.3) |

Install commands used:

```bash
npx skills add https://github.com/Leonxlnx/taste-skill --skill design-taste-frontend -a opencode -y
npx skills add vercel-labs/agent-skills --skill web-design-guidelines -a opencode -y
```

## MCP servers (`opencode.json`)

| Server | Type | Status |
| --- | --- | --- |
| `context7` | remote `https://mcp.context7.com/mcp` | connected |
| `playwright` | local `npx -y @playwright/mcp@latest` | configured; Playwright tools are also available in this session |

`opencode mcp add playwright -- npx -y @playwright/mcp@latest` failed in this CLI version
(`ERROR: Unrecognized flag: -y`), so the server was written into `opencode.json` in the documented
config format. `opencode mcp list` reports `playwright  pending` until a session reload; the
session's Playwright toolset is used for browser checks in the meantime.

## Blockers recorded

1. `websearch` tool returns HTTP 402 (no search quota). Brand-name verification used direct fetches.
2. DuckDuckGo/Bing/Mojeek block automated queries after the first result page (HTTP 202 / 403 /
   irrelevant locale results). Only one brand query completed ("Veranne" — a real fashion brand,
   rejected). Recorded in `names.json`.
3. Photograph library `assets/photos/img` ships no files; Wikimedia live search returns no
   fashion-quality frames. Licence-clean Pexels stand-ins are used and recorded in
   `ASSET_CREDITS.md`.
4. No paid/hey accounts exist: no Unsplash/Pexels API key, no commerce backend, no deployment
   target. All integrations remain adapter-based and unconfigured.

## Project dependencies

Documented in `README.md` after installation (Next.js, React, TypeScript, Playwright test runner).
No UI kit, icon pack, animation library or CSS framework is added — the Taste Skill kit is the
design system.
