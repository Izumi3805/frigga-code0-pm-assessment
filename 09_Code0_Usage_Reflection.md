# 09. Code0 Usage Reflection

**Honesty Rule Compliance:** Every example below traces directly to `EVIDENCE_LOG.md`. Because Antigravity cannot drive the desktop VS Code GUI (`EV-005`–`EV-009` remain `NOT PERFORMED`), this reflection grounds its examples in **directly observed** `frigga.code0-2.3.5` extension artifacts (`EV-001`, `EV-002`) and **independently verified** `fastapi/fastapi` source structure (`EV-004`).

---

## Example 1: Local-First Cross-Repo Indexing & Default-Branch Constraint (`EV-002`)
* **Objective:** Understand how Code0 builds its cross-repository structural graph without uploading source files.
* **Repo & Module:** `frigga.code0-2.3.5` (`readme.md` L191–193, `package.json` L356–360).
* **Action Performed:** Inspected installed extension manifest and README.
* **What Code0 Provided (`OBSERVED`):** Local Tree-sitter WASM (`@vscode/tree-sitter-wasm`, `web-tree-sitter`) + `sql.js` parse the *default branch* of user-added checkouts into a structural code map (symbols, line numbers, edges, HTTP routes, DB tables) synced to the Frigga org graph; uncommitted work is read from the local working tree.
* **Independently Verified (`OBSERVED`):** Confirmed `web-tree-sitter`, `@vscode/tree-sitter-wasm`, and `sql.js` are bundled in `package.json` dependencies.
* **Result:** Strong privacy-first architecture, but default-branch-only indexing leaves feature-branch structural changes out of the org graph until merge.
* **Product Insight (`PROPOSED`):** Add **Branch-Aware Delta Indexing** (#3) and a **Pre-Flight Blast Radius Gate** (#1) that merges local AST deltas with the org graph before edits.

---

## Example 2: Multi-Specialist Orchestration & Helper Token Budget (`EV-002`)
* **Objective:** Evaluate how Code0 coordinates its lead agent (`Code-Zero`) and 5 specialists (`PR Reviewer`, `Security Reviewer`, `Git Helper`, `Bug Hunter`, `Test Writer`).
* **Repo & Module:** `frigga.code0-2.3.5` (`readme.md` L74–90, `package.json` L264–269).
* **Action Performed:** Reviewed `code0.agent.helperTokenBudget` configuration and agent team documentation.
* **What Code0 Provided (`OBSERVED`):** Up to 3 read-only specialists run in parallel with a default `2,000,000` token budget per user message; when exhausted, helpers stop and their results aren't forwarded.
* **Independently Verified (`OBSERVED`):** Confirmed `Session Usage` (`codezero.sessionUsage`) is collapsed by default in `package.json` L66–70.
* **Result:** Parallel read-only specialists are a major differentiator, but silent budget cutoffs and a collapsed usage view reduce visibility during complex tasks.
* **Product Insight (`PROPOSED`):** Surface a **Live Helper Token & Cost Guardrail HUD** (#7) inside `Chat`/`Tasks`.

---

## Example 3: FastAPI Dependency Injection Verification Target (`EV-004`, `EV-006`–`EV-009`)
* **Objective:** Prepare and verify the ground-truth call path in `fastapi/fastapi` for Code0 exploration tasks.
* **Repo & Module:** `fastapi/fastapi` (`fastapi/dependencies/utils.py`, `fastapi/routing.py`).
* **Action Performed:** Cloned `fastapi/fastapi` (`EV-004`) and ran PowerShell `Select-String` across `fastapi/**/*.py`.
* **What Code0 Provided:** *Interactive GUI runs (`EV-005`–`EV-009`) are `NOT PERFORMED` from CLI; awaiting user VS Code screenshots.*
* **Independently Verified (`OBSERVED`):** Verified `async def solve_dependencies` at `fastapi/dependencies/utils.py:742`, `class APIRoute` at `fastapi/routing.py:1222`, and `def get_route_handler` at `fastapi/routing.py:1328`.
* **Result:** Ground-truth symbols and line numbers are ready to validate Code0's `Graph`, `Functions`, and `Planned` mode outputs once captured in VS Code.
* **Product Insight (`PROPOSED`):** Binding `solve_dependencies` callers (`APIRoute.get_route_handler`) directly into a **Pre-Flight Blast Radius Card** (`08_PRD.md`) prevents agents from missing route/WebSocket/test impacts.

---

## Example 4: Windows CLI Provider Friction (`EV-002`)
* **Objective:** Assess onboarding friction for Code0's bring-your-own-CLI model (`claude`, `codex`, `copilot`, `cursor-agent`).
* **Repo & Module:** `frigga.code0-2.3.5` (`package.json` L290–313, `readme.md` L260–263).
* **Action Performed:** Inspected `code0.providerPaths` schema and FAQ troubleshooting table.
* **What Code0 Provided (`OBSERVED`):** On Windows, `claude.cmd` and `copilot.cmd` cannot be started by the Claude/Copilot SDKs—users must point to native `.exe` or JS entrypoints, and desktop-launched VS Code may have a different `PATH` than terminal shells.
* **Independently Verified (`OBSERVED`):** Confirmed `anthropic.claude-code` is installed in the user's VS Code extensions (`EV-001`).
* **Result:** A clear, documented onboarding cliff for Windows developers before they even send their first prompt.
* **Product Insight (`PROPOSED`):** Ship a 1-click **Local CLI & Provider Health Pre-Check Wizard** (#13) in `Settings`.
