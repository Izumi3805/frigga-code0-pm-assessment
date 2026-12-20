# 05. Feature Proposal 01: Pre-Flight Blast Radius & Cross-Repo Impact Gate

**Section Label:** `PROPOSED` (Grounded in `OBSERVED` Code0 v2.3.5 architecture `EV-002` & `RESEARCHED` industry data)

---

## 1. Executive Summary
**Pre-Flight Blast Radius & Cross-Repo Impact Gate** automatically computes a deterministic structural impact report—affected callers, HTTP routes, database tables, test files, and uncloned cross-repo consumers—*before* Code0 executes an edit in `Planned`, `Auto`, or `Coffee` mode. Instead of relying on an LLM to guess what might break, Code0 queries its local Tree-sitter index and Frigga organisation graph up front and presents a concise **Impact Card** with a risk score and affected-file checklist.

## 2. Problem Statement & Existing Workflow Limits
* **The Problem:** AI coding agents frequently produce *"almost right"* multi-file edits (cited by 66% of developers in the 2025 Stack Overflow survey) because they miss implicit callers, downstream endpoints, or cross-repository consumers.
* **Existing Code0 Workflow & Limits (`OBSERVED`, `EV-002`):** Code0 v2.3.5 includes `Graph` (`codezero.tool.codegraph`) and `Planned` mode (`codezero.tool.tasks`), but they are decoupled: `Graph` is a passive visual explorer, while `Planned` mode relies on the agent's chat turns to manually search references. Furthermore, indexing runs over the *default branch* (`readme.md` L193), so local feature-branch edits aren't reflected in the graph during multi-step plans.

## 3. Target Personas & User Needs
* **Senior Engineer:** Needs to verify second-order effects (e.g., changing `solve_dependencies` in `fastapi/dependencies/utils.py:742`) without manually grepping 50+ files.
* **AI-Assisted Developer:** Needs guardrails so `Auto` or `Coffee` mode doesn't silently break downstream callers or uncloned sibling services.
* **Team Lead:** Needs confidence that multi-repo changes respect API and schema contracts before PRs are opened.

## 4. Proposed Solution & Functionality
1. **Automatic Pre-Flight Trigger:** Whenever a plan is drafted (`Planned`/`Coffee`) or a multi-file edit is proposed (`Auto`), Code0 extracts target symbols/files from the proposed plan.
2. **Deterministic Graph Query:** Queries local Tree-sitter AST + `sql.js` index + Frigga Org Graph for:
   - **Direct & Transitive Callers** (1–3 hops)
   - **Entrypoints Affected** (HTTP routes, CLI commands, queue consumers)
   - **Cross-Repo Consumers** (uncloned repos in the Frigga org referencing the symbol/route)
   - **Linked Test Files** (tests importing or calling affected symbols)
3. **Blast Radius Card & Risk Gate:** Renders a compact card inside `Tasks` and `Chat` showing **Low / Medium / High** risk, impacted count, and a toggle to *"Auto-include affected tests in plan"*. High-risk changes (e.g., >10 callers or cross-repo consumers) require explicit user acknowledgement before `Coffee` mode can start.

## 5. Step-by-Step User Workflow
1. Developer asks Code0 in `Planned` mode to modify `solve_dependencies` in `fastapi/dependencies/utils.py`.
2. Code0 drafts the plan and automatically attaches the **Pre-Flight Blast Radius Card** (e.g., *"3 internal callers in `routing.py` & `websockets.py`, 12 test modules, 0 cross-repo consumers — Medium Risk"*).
3. Developer clicks **Inspect in Graph** (jumps to `codezero.tool.codegraph` with affected nodes highlighted) or clicks **Add Affected Tests to Plan**.
4. Developer approves the plan; Code0 executes with the exact impacted files pinned in context.

## 6. Use Cases & Benefits
* **Use Case A (Core Refactor):** Modifying a shared utility (`solve_dependencies`) surfaces `APIRoute.get_route_handler` (`routing.py:1328`) and WebSocket handlers automatically.
* **Use Case B (Microservice API Change):** Changing a response field in Repo A flags Repo B's frontend/client consumer in the Frigga org graph before a single line is edited.
* **Benefits:** Cuts post-AI-edit debugging time, prevents silent cross-repo regressions, and turns Code0's graph from a passive viewer into an active safety gate.

## 7. Technical Architecture, Dependencies & Integrations
* **Local Engine:** Uses existing `@vscode/tree-sitter-wasm` + `sql.js` (`EV-002`) to compute 1–3 hop reverse-dependency closures and active working-tree deltas in <500ms.
* **Backend Integration:** Queries `code0.backendUrl` org-graph endpoint for cross-repo edges where `target_repo != current_repo`.
* **UI Surfaces:** Embedded React component inside `Chat` / `Tasks` webviews + highlight state passed to `codezero.tool.codegraph`.

## 8. Risks & Edge Cases
* **Dynamic Dispatch / Reflection:** Python/JS dynamic calls (`getattr`, decorators) may under-report edges → **Mitigation:** Label confidence (`Static Exact` vs `Heuristic/Dynamic`) and fall back to text-reference scan.
* **Latency on Large Monorepos:** Deep transitive queries could lag → **Mitigation:** Cap default depth at 2 hops with lazy "Expand 3+ hops" button and 500ms timeout.

## 9. Success Metrics
* **Primary:** % of `Planned`/`Auto` edits with Pre-Flight check run; reduction in post-edit test failures / reverted commits (baseline: *to be measured*).
* **Secondary:** Click-through rate from Blast Radius Card to `Graph` or "Add Tests to Plan".

## 10. MVP Scope & Future Enhancements
* **MVP (4 weeks):** 2-hop local + org-graph caller/route/test lookup for `Planned` mode + Blast Radius Card in `Tasks`.
* **Future:** Dynamic call-graph enrichment from test runs; CI/CD GitHub Action running the same pre-flight gate on PRs.

## 11. The 10 PM Questions
1. **Who is it for?** Senior engineers, AI-assisted devs, and team leads working in multi-module or multi-repo codebases.
2. **How often is it used?** Every `Planned`, `Auto`, or `Coffee` mode task involving >1 file or shared symbol (daily).
3. **Why does the existing workflow fail?** `Graph` is passive and disconnected from `Planned` edits; LLMs guess dependencies via grep and miss cross-repo/transitive callers.
4. **Why Code0?** Code0 already indexes symbols, routes, tables, and cross-repo edges (`EV-002`); Cursor/Aider lack a persistent org-wide graph.
5. **Smallest useful solution?** A 2-hop reverse-dependency + test-file summary card shown during plan approval.
6. **How is success measured?** Pre-flight adoption rate, test-failure reduction after AI edits, and user override/approval rate.
7. **Is it technically feasible?** Yes—built directly on `web-tree-sitter`, `sql.js`, and `code0.backendUrl` already shipped in v2.3.5.
8. **What are the biggest risks?** False negatives from dynamic languages; noisy blast radius on ubiquitous utilities (mitigated by depth cap + grouping).
9. **Why is it prioritised #1?** It operationalizes Code0's core promise (*"Context first. Then code"*) and prevents the #1 AI coding failure mode.
10. **What happens if we don't build it?** Code0's graph remains a "nice-to-have" visualization while users still suffer the same "almost right" multi-file bugs as Copilot/Cursor.
