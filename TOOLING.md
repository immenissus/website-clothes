# Tooling — Ostrelle

Installed and verified on 2026-12-11 (see PROJECT_PLAN.md §2 for the preflight).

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

Next.js, React, TypeScript and the Playwright test runner are recorded in `package.json` and
documented in `README.md`.
No UI kit, icon pack, animation library or CSS framework is added — the Taste Skill kit is the
design system.

## Verification

Last recorded run on 2026-12-11:

| Check | Result |
| --- | --- |
| `npm run build` | Passed; routes statically exported to `out/` |
| `npm run typecheck` | Passed |
| `npm run test:e2e` | 14 tests passed |
| Taste Skill homepage gate | `GATE: PASS`; one documented product-title false-positive waiver |

The Taste gate still reports non-blocking warnings for the sample photography, motion/section
rhythm and mailto form handoffs. Visual checks for the collection and product pages, final
responsive screenshots and the complete Vercel guideline pass remain to be recorded.

The project-scoped skill files and Taste reports are local tooling state and are not committed.
Reinstall the skills using the commands above when setting up another checkout. The `playwright`
MCP entry is configured in `opencode.json`, but the current OpenCode session previously reported
it as pending; the local Playwright test runner is verified and used for browser tests.
