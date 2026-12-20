# Evidence Log (`EVIDENCE_LOG.md`)

All claims about CodeZero (Code0) in this assessment must trace to an entry below. Entries are strictly tagged as `OBSERVED`, `RESEARCHED`, or `NOT PERFORMED`.

---

## EV-001: Environment & Extension Installation Check (`OBSERVED`)
- **Timestamp:** 2026-12-20 20:51 IST
- **Action Performed:** Ran `code --list-extensions` and inspected `C:\Users\Harsh\.vscode\extensions\frigga.code0*` via PowerShell.
- **Raw Output:**
  - `frigga.code0` listed in `code --list-extensions`
  - Directory: `C:\Users\Harsh\.vscode\extensions\frigga.code0-2.3.5` (contains `dist/`, `media/`, `.vsixmanifest`, `LICENSE.txt`, `package.json`, `readme.md`)
  - CLI toolchain: `git version 2.52.0.windows.1`, `Python 3.13.14`, `Node v24.11.1`, `npm 11.6.2`
- **Status:** `OBSERVED`

## EV-002: Extension Manifest & Official README Inspection (`OBSERVED`)
- **Timestamp:** 2026-12-20 20:52 IST
- **Action Performed:** Read `C:\Users\Harsh\.vscode\extensions\frigga.code0-2.3.5\package.json` (367 lines) and `readme.md` (305 lines).
- **Key Observed Facts:**
  - Name/Display Name: `code0` / `CodeZero AI IDE`, Version `2.3.5`, Build `53`, Built `2026-12-18T06:56:50.926Z`, Publisher `frigga`, Repo `https://github.com/frigga-cloud/code-zero.git`.
  - Dependencies: `@anthropic-ai/claude-agent-sdk`, `@microsoft/copilot-sdk`, `@modelcontextprotocol/sdk`, `@vscode/tree-sitter-wasm`, `web-tree-sitter`, `sql.js`, `js-yaml`, `zod`.
  - Views (`activitybar` -> `codezero`): `Files` (`codezero.files`), `Settings` (`codezero.settings`, collapsed), `Session Usage` (`codezero.sessionUsage`, collapsed).
  - Core Tools/Commands: `Chat` (`codezero.tool.chat`), `Graph` (`codezero.tool.codegraph`), `Functions` (`codezero.tool.tracing`), `Git Tree` (`codezero.tool.graph`), `Tasks` (`codezero.tool.tasks`), `Open Repository Graph`, `Show Repository in Graph`, `Toggle Inline Blame`, `Add/Remove/Re-index/Share Repository`, `Show Indexing Status`, `OpenRouter` connect/key/status/disconnect, `Sign In/Out`.
  - Official Claims in `readme.md`: Local Tree-sitter indexing over default branch; structural code map (symbols, file paths, line numbers, edges, HTTP routes, DB tables, queue/service refs) synced to Frigga org graph; source files stay local; 4 modes (`Normal`, `Auto`, `Planned`, `Coffee`); 5 built-in specialists (`PR Reviewer`, `Security Reviewer`, `Git Helper`, `Bug Hunter`, `Test Writer`); agent diary + fact sheets + skills (`.agents/skills`, `~/.code0/skills`, `~/.claude/skills`); supports OpenRouter free models or local CLIs (`claude`, `codex`, `copilot`, `cursor-agent`).
- **Status:** `OBSERVED`

## EV-003: Web Product & Marketplace Research (`RESEARCHED`)
- **Timestamp:** 2026-12-20 20:51–20:53 IST
- **Action Performed:** Searched VS Code Marketplace (`https://marketplace.visualstudio.com/items?itemName=frigga.code0`) and `https://www.frigga.cloud` via web search.
- **Key Findings:** Confirmed positioning as an AI-native cross-repository engineering workspace and context layer for VS Code, requiring VS Code `^1.90.0` and a Frigga account.
- **Status:** `RESEARCHED`

## EV-004: Target Repository Clone (`OBSERVED`)
- **Timestamp:** 2026-12-20 20:53 IST
- **Action Performed:** Cloned `https://github.com/fastapi/fastapi.git` to `C:\Users\Harsh\Desktop\FRIGGA_CODE0_ASSESSMENT\repos\fastapi` (`3304` files checked out).
- **Status:** `OBSERVED`

---

## Interactive Code0 Exploration Tasks (Phase 1)

> **Honesty Rule 2:** Antigravity cannot drive the desktop VS Code GUI or sign in to the user's Frigga/OpenRouter account. Therefore, Tasks 1–5 are logged below as `NOT PERFORMED` until the user executes them in VS Code and provides the outputs/screenshots.

## EV-005: Task 1 — Understand Overall Architecture (`NOT PERFORMED`)
- **Goal:** Use Code0 (`Graph` / `Chat`) on `fastapi/fastapi` to map overall module architecture.
- **Status:** `NOT PERFORMED` — Awaiting user execution in VS Code GUI (Checkpoint B).

## EV-006: Task 2 — Locate Where a Specific Feature Is Implemented (`NOT PERFORMED`)
- **Goal:** Use Code0 (`Chat` / `Files`) to locate FastAPI's Dependency Injection (`Depends`) resolution logic.
- **Status:** `NOT PERFORMED` — Awaiting user execution in VS Code GUI (Checkpoint B).

## EV-007: Task 3 — Trace a Call Path / Dependencies (`NOT PERFORMED`)
- **Goal:** Use Code0 (`Functions` / `Chat`) to trace an HTTP request from `FastAPI.get()` / `APIRouter` through `solve_dependencies` to endpoint execution.
- **Status:** `NOT PERFORMED` — Awaiting user execution in VS Code GUI (Checkpoint B).

## EV-008: Task 4 — Understand an Unfamiliar File or Module (`NOT PERFORMED`)
- **Goal:** Use Code0 (`Chat` / `Inline Blame` / `Git Tree`) to explain `fastapi/dependencies/utils.py` and its role/recent history.
- **Status:** `NOT PERFORMED` — Awaiting user execution in VS Code GUI (Checkpoint B).

## EV-009: Task 5 — Change Location & Blast Radius Analysis (`NOT PERFORMED`)
- **Goal:** Use Code0 (`Graph` + `Planned` mode / `Chat`) to determine where to add a custom hook/validation in `solve_dependencies` or `APIRoute` and assess its blast radius.
- **Status:** `NOT PERFORMED` — Awaiting user execution in VS Code GUI (Checkpoint B).
