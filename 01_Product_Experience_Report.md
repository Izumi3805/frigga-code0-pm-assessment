# 01. Product Experience Report: CodeZero (Code0)

---

## 1. Official Product Summary & Claims (`OBSERVED` & `RESEARCHED`)

### 1.1 Positioning & Architecture (`OBSERVED` from local `readme.md` & `package.json`, `v2.3.5`)
* **Identity:** **CodeZero AI IDE** (`frigga.code0`, v2.3.5, build 53, built 2026-12-18) by Frigga Labs (`https://github.com/frigga-cloud/code-zero.git`).
* **Core Promise:** *"Understand your codebase before you change it, with system-wide context for you and your coding agents."* (`readme.md`, line 3).
* **Local-First Indexing + Org Graph:** Uses local Tree-sitter WASM parsers (`@vscode/tree-sitter-wasm`, `web-tree-sitter`, `sql.js`) over the default branch of user-added checkouts to extract a structural code map (symbol names/kinds, file paths, line numbers, dependency edges, HTTP routes, DB tables, queue/service refs) without uploading raw source files. The structural graph is served to the user's Frigga organisation so teammates can query repos they haven't cloned locally.
* **Agent Orchestration (Not Replacement):** Drives existing local coding agent CLIs (`claude`, `codex`, `copilot`, `cursor-agent`) or free/paid OpenRouter models, supplying cross-repo index tools (text search, symbol lookup, references, remote file read, dependency graph) plus working-tree awareness.
* **Key Built-in Surfaces:**
  1. **Chat (`codezero.tool.chat`)** — Per-repo conversations, 4 execution modes (`Normal`, `Auto`, `Planned`, `Coffee`), 5 built-in read-only specialists (`PR Reviewer`, `Security Reviewer`, `Git Helper`, `Bug Hunter`, `Test Writer`), plus agent memory (diary + fact sheet) and skills (`.agents/skills`, `~/.code0/skills`, `~/.claude/skills`).
  2. **Graph (`codezero.tool.codegraph`)** — Organisation-wide module, service, endpoint, and cross-repo dependency graph for blast-radius analysis.
  3. **Functions (`codezero.tool.tracing`)** — End-to-end call/request path tracing across files, endpoints, and repositories.
  4. **Git Tree (`codezero.tool.graph`)** — Visual Git client (commit/branch history, diffs, inline blame, merge/rebase/stash, drag-and-merge).
  5. **Tasks (`codezero.tool.tasks`)** — Structured phase/task/subtask plans, open questions, command allow-lists, and team visibility (`Your work` vs `Team's work`).
  6. **Session Usage (`codezero.sessionUsage`)** — Per-day token, prompt, tool-call, and working-time tracking (1–90 days).

### 1.2 External Web Claims (`RESEARCHED`)
* **VS Code Marketplace (`https://marketplace.visualstudio.com/items?itemName=frigga.code0`):** Listed as Free, requiring VS Code `^1.90.0`, a Frigga account, and either OpenRouter or a supported agent CLI.
* **Frigga Cloud (`https://www.frigga.cloud`):** Emphasizes cross-repository development, Flow Trace, Code Graph & Feature Mapping, and privacy-first local execution.

---

## 2. Target Repository Selection & Justification (`OBSERVED`)

* **Repository:** `https://github.com/fastapi/fastapi` (cloned locally to `FRIGGA_CODE0_ASSESSMENT/repos/fastapi`, 3,304 total repo files).
* **Justification:**
  1. **Manageable yet Realistic Size:** The core `fastapi/` package contains 66 files across focused subpackages (`dependencies/`, `middleware/`, `openapi/`, `security/`, `telemetry/`, `_compat/`) alongside core modules (`applications.py`, `routing.py`, `params.py`, `encoders.py`, `exceptions.py`), making it large enough to require structural navigation without overwhelming local indexing.
  2. **Rich Dependency Relationships:** FastAPI's Dependency Injection (`Depends`), Starlette inheritance, Pydantic `_compat` layer, and OpenAPI schema generation form dense, non-trivial cross-module call chains ideal for testing Code0's `Graph` and `Functions` tracing.
  3. **High Signal for Verification:** Well-structured Python with type annotations and comprehensive tests makes it straightforward to independently verify every Code0 claim against actual source files.

---

## 3. Five-Task Exploration Script for VS Code (`NOT PERFORMED` — Run in VS Code)

> **Instructions for Harsh:**
> 1. Open `C:\Users\Harsh\Desktop\FRIGGA_CODE0_ASSESSMENT\repos\fastapi` in VS Code.
> 2. Open the **CodeZero** Activity Bar icon → Sign in to Frigga (if not already) → Ensure OpenRouter or a CLI (`claude`) is connected → Click **+** in **Files** (`Code Zero: Add a Repository to Your Team's Graph`) and wait for indexing to finish (`Code Zero: Show Indexing Status`).
> 3. Run the 5 tasks below in order, save screenshots into `C:\Users\Harsh\Desktop\FRIGGA_CODE0_ASSESSMENT\screenshots\`, and paste the raw Code0 responses + any friction you noticed back in chat.

### Task 1 — Understand Overall Architecture
* **Actions:**
  1. Run Command Palette → `CodeZero: Graph` (or `CodeZero: Open Repository Graph`). Screenshot the graph as `task1_graph.png`.
  2. Open `CodeZero: Chat` and send this exact prompt:
     > `Explain the high-level architecture of the fastapi core package. List the main modules, subpackages, and how they depend on each other.`
* **Capture:** Save chat response screenshot as `task1_chat.png` (and copy the text response).

### Task 2 — Locate Where a Specific Feature Is Implemented
* **Actions:**
  1. In `CodeZero: Chat`, send this exact prompt:
     > `Where is FastAPI's Dependency Injection (Depends) parsed, cached, and resolved at request time? Give exact file paths and symbol names.`
* **Capture:** Save screenshot as `task2_locate_depends.png` and copy the text response.

### Task 3 — Trace a Call Path / Dependencies
* **Actions:**
  1. Run Command Palette → `CodeZero: Functions` and search/trace `solve_dependencies` or `APIRoute.get_route_handler` (note if `Functions` works or has any UI friction!). Screenshot as `task3_functions.png`.
  2. In `CodeZero: Chat`, send this exact prompt:
     > `Trace the complete call path from a client HTTP request hitting a route registered with @app.get(...) through FastAPI, APIRouter, APIRoute, and solve_dependencies down to the endpoint function execution.`
* **Capture:** Save chat screenshot as `task3_trace_chat.png` and copy the text response.

### Task 4 — Understand an Unfamiliar File or Module
* **Actions:**
  1. Open `fastapi/dependencies/utils.py` in the editor. Run `CodeZero: Toggle Inline Blame` and open `CodeZero: Git Tree` to inspect recent commits on it. Screenshot as `task4_git_blame.png`.
  2. In `CodeZero: Chat`, send this exact prompt:
     > `Explain what fastapi/dependencies/utils.py does, its most important functions, and what external/internal modules depend on it.`
* **Capture:** Save screenshot as `task4_module_chat.png` and copy the text response.

### Task 5 — Change Location & Blast Radius Analysis
* **Actions:**
  1. Switch Chat mode to **Planned**.
  2. Send this exact prompt:
     > `Suppose we want to add a per-dependency execution timing hook whenever solve_dependencies resolves a dependency. Where should the change be made, what is the blast radius across fastapi/, and what tests or modules could be affected? Propose a plan without editing files.`
* **Capture:** Screenshot the plan/tasks output (and Graph if used) as `task5_blast_radius.png` and copy the text response.

---

## 4. Observed Results & Friction Log
*(To be completed immediately after Checkpoint B using `EVIDENCE_LOG.md` entries `EV-005`–`EV-009`.)*
