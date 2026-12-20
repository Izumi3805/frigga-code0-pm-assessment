# 08. Product Requirements Document (PRD): Pre-Flight Blast Radius & Cross-Repo Impact Gate

**Feature Name:** Pre-Flight Blast Radius & Cross-Repo Impact Gate  
**Owner:** Product Management Intern Assessment (Harsh Sharma)  
**Target Product:** CodeZero AI IDE (`frigga.code0`, v2.3.5+)  
**Status:** `PROPOSED`  

---

## 1. Overview

### 1.1 Background
CodeZero (`EV-002`) indexes local repositories via Tree-sitter WASM + `sql.js` into an organisation-wide structural graph (`Graph` / `Functions`) while orchestrating coding agents across four modes (`Normal`, `Auto`, `Planned`, `Coffee`). Today, however, structural graph exploration and agent execution are disconnected: `Graph` is a passive viewer, and `Planned`/`Auto` edits rely on LLM tool calls to guess what might break.

### 1.2 Problem Statement
When developers or AI agents modify shared functions, route handlers, or schemas, they frequently miss transitive callers, affected test suites, or uncloned cross-repository consumers. Industry data (`02_Developer_Research.md`) shows **66% of developers** struggle with AI outputs that are *"almost right, but not quite"*, and multi-file AI edits incur high human supervision and rework costs.

### 1.3 Product Vision
Operationalize CodeZero's core promise—*"Context first. Then code."*—by embedding a **deterministic, sub-second Pre-Flight Blast Radius Gate** directly into `Planned`, `Auto`, and `Coffee` workflows before a single line of code is modified.

### 1.4 Business Rationale
- **Differentiation:** Cursor and Aider operate within a single local workspace; Code0 uniquely holds an org-wide cross-repo structural graph (`EV-002`). Turning that graph into an active pre-edit safety gate creates a defensible moat.
- **Retention & Team Expansion:** Preventing cross-repo breakages gives Engineering Managers and Team Leads a concrete reason to standardize on Code0 across multi-service teams.

---

## 2. Goals & Non-Goals

### Goals
1. Compute and display a deterministic **Blast Radius Report** (1–2 hop callers, affected HTTP/CLI entrypoints, linked tests, and cross-repo consumers) before plan approval or multi-file `Auto` execution.
2. Allow 1-click **Pin Affected Tests to Plan** and **Inspect in Graph** directly from the Impact Card.
3. Enforce an explicit acknowledgement gate in `Coffee` mode when **High Risk** (cross-repo consumers or >10 callers) is detected.
4. Preserve Code0's privacy-first guarantee: source code never leaves the machine; only symbol IDs/metadata are queried against `code0.backendUrl`.

### Non-Goals
- **Not a runtime profiler or APM:** Does not instrument live production traffic.
- **Not a full CI/CD merge blocker in MVP:** GitHub Action / CI enforcement is deferred to Phase 3.
- **Not a replacement for `Test Writer` or `PR Reviewer`:** Complements them by feeding exact impacted files before edits start.

---

## 3. Target Personas

| Persona | Primary Goal | Key Pain Without Feature |
| :--- | :--- | :--- |
| **1. New Joiner** | Make a safe first fix without breaking hidden callers | Doesn't know which core functions (e.g., `solve_dependencies`) have wide downstream impact |
| **2. Senior Engineer** | Verify second-order architectural effects quickly | Wastes time manually grepping callers and checking uncloned sibling repos |
| **3. AI-Assisted Developer** | Run `Auto` / `Coffee` mode with confidence | Suffers "almost right" multi-file breakages when the agent misses a caller or test |
| **4. Team Lead** | Prevent silent cross-repo API/schema regressions | Discovers broken downstream services only after PR merge or staging deploy |

---

## 4. User Stories & Acceptance Criteria

* **US-01 (Pre-Plan Impact):** *As an AI-assisted developer in `Planned` mode, I want to see all callers, routes, and tests affected by my proposed change before approving the plan, so I don't approve an incomplete plan.*
  - **AC:** Submitting a prompt in `Planned` mode displays a **Pre-Flight Impact Card** inside `Tasks`/`Chat` before the **Approve Plan** button becomes active.
* **US-02 (Cross-Repo Warning):** *As a senior engineer editing a backend endpoint, I want to be alerted if an uncloned frontend or consumer repo in my Frigga org calls this route, so I can coordinate the change.*
  - **AC:** If the Frigga Org Graph returns ≥1 external repo edge, the card displays a **Cross-Repo Consumer** badge with repo name, file path, and symbol.
* **US-03 (Test Auto-Inclusion):** *As a developer, I want to click "Add Affected Tests to Plan" so the agent runs and updates the right test suite.*
  - **AC:** Clicking the button appends the discovered test file paths to the plan's allowed-commands/test scope.
* **US-04 (Coffee Mode Safety Gate):** *As a team lead, I want `Coffee` mode to require explicit risk acknowledgement on High-Risk changes before running unattended.*
  - **AC:** When Risk = `High`, `Start Coffee Mode` is disabled until the user checks *"I have reviewed the blast radius"*.

---

## 5. Functional Requirements

| ID | Requirement | Priority |
| :--- | :--- | :---: |
| **FR-01** | **Target Symbol Extraction:** Parse proposed plan files/symbols (or `Auto` edit targets) into canonical `(repo_id, file_path, symbol_name)` tuples. | P0 |
| **FR-02** | **Local 2-Hop Reverse Dependency Query:** Query local Tree-sitter + `sql.js` index for 1-hop direct callers and 2-hop transitive callers, plus active working-tree delta. | P0 |
| **FR-03** | **Entrypoint & Route Mapping:** Map impacted symbols upward to HTTP routes, WebSocket handlers, or CLI commands indexed by Code0. | P0 |
| **FR-04** | **Linked Test Discovery:** Identify test files (`test_*.py`, `*.test.ts`, etc.) that import or reference any impacted symbol/module. | P0 |
| **FR-05** | **Cross-Repo Org Graph Query:** Query `code0.backendUrl` with target symbol/route IDs to retrieve uncloned consumer edges within the active Frigga organisation. | P0 |
| **FR-06** | **Deterministic Risk Scoring:** Classify blast radius as `Low` (≤3 local callers, 0 cross-repo), `Medium` (4–10 callers or ≥1 route), or `High` (>10 callers or ≥1 cross-repo consumer). | P0 |
| **FR-07** | **Pre-Flight Impact Card UI:** Render summary metrics, expandable caller/test/cross-repo lists, **Inspect in Graph**, and **Add Affected Tests to Plan** actions. | P0 |
| **FR-08** | **Graph Deep-Link Highlight:** Clicking **Inspect in Graph** opens `codezero.tool.codegraph` with impacted nodes pre-selected and highlighted. | P1 |
| **FR-09** | **Coffee Mode High-Risk Gate:** Require explicit checkbox acknowledgement before starting `Coffee` mode on `High` risk plans. | P1 |
| **FR-10** | **Graceful Offline / Partial Fallback:** If Org Graph is unreachable or local index is stale, display a clear `Partial` / `Cross-Repo Unverified` banner and fall back to local ripgrep scan. | P0 |

---

## 6. Non-Functional Requirements (NFRs)

* **Performance:** Local 2-hop query must complete in **< 500ms** (95th percentile) on repos up to 10,000 files; hard timeout at 1,500ms with 1-hop fallback.
* **Reliability:** Zero blocking crashes if `sql.js` or Org Graph API fails; always allow user override with an explicit warning.
* **Security & Privacy:** Strictly metadata-only queries (`symbol_id`, `route_signature`) sent to `code0.backendUrl`; raw source code remains local (`EV-002`).
* **Scalability:** Support organisations with 50+ indexed repositories without returning >100 ungrouped edges to the UI (group by repository/module).
* **Usability:** Compact card footprint (< 220px collapsed height) matching VS Code light/dark themes; keyboard accessible.
* **Compatibility:** VS Code `^1.90.0` (Windows, macOS, Linux), compatible with all Code0 providers (`OpenRouter`, `claude`, `codex`, `copilot`, `cursor-agent`).
* **AI Quality:** Risk scoring and caller lists must be **100% deterministic** (no LLM hallucination); optional LLM summary must cite only returned graph IDs.

---

## 7. User Journey

1. **Trigger:** Developer opens `fastapi` in VS Code and asks Code0 (`Planned` mode) to add a timing hook to `solve_dependencies` (`fastapi/dependencies/utils.py:742`).
2. **Analysis (< 1s):** Code0 extracts `solve_dependencies`, queries local `sql.js` + Org Graph, and computes `Medium Risk` (callers in `fastapi/routing.py:1328` `APIRoute.get_route_handler`, `websockets.py`, and 12 test files).
3. **Review:** Developer sees the **Pre-Flight Impact Card** above the plan, clicks **Add Affected Tests to Plan**, and optionally clicks **Inspect in Graph**.
4. **Execute:** Developer clicks **Approve Plan**; agent executes with impacted callers and tests pinned in context.

---

## 8. Architecture & Processing Diagrams

1. **Interaction Flow:** [diagrams/prd_interaction_flow.mmd](file:///C:/Users/Harsh/Desktop/FRIGGA_CODE0_ASSESSMENT/diagrams/prd_interaction_flow.mmd)
2. **System Architecture:** [diagrams/prd_system_architecture.mmd](file:///C:/Users/Harsh/Desktop/FRIGGA_CODE0_ASSESSMENT/diagrams/prd_system_architecture.mmd)
3. **AI Processing Flow:** [diagrams/prd_ai_processing_flow.mmd](file:///C:/Users/Harsh/Desktop/FRIGGA_CODE0_ASSESSMENT/diagrams/prd_ai_processing_flow.mmd)
4. **Error & Fallback Flow:** [diagrams/prd_error_fallback_flow.mmd](file:///C:/Users/Harsh/Desktop/FRIGGA_CODE0_ASSESSMENT/diagrams/prd_error_fallback_flow.mmd)

---

## 9. Implementation Plan

| Phase | Deliverables | Dependencies | Key Risks | Target Outcome |
| :--- | :--- | :--- | :--- | :--- |
| **MVP (Sprints 1–2)** | `FR-01`–`FR-07`, `FR-10`: Local 2-hop query, Org Graph lookup, Impact Card in `Planned` mode, Add Tests button | Existing `web-tree-sitter`, `sql.js`, `code0.backendUrl` | Dynamic Python/JS dispatch under-reporting | Every `Planned` edit shows deterministic blast radius before approval |
| **Phase 2 (Sprints 3–4)** | `FR-08`, `FR-09`, `Auto` mode trigger, working-tree branch delta indexing | MVP + `codezero.tool.codegraph` selection API | Latency spikes on rapid `Auto` edits | `Auto` & `Coffee` modes protected; seamless Graph jump |
| **Phase 3 (Sprints 5–6)** | PR Context Pack export (`Feature 02`), CI/CD headless pre-flight check | Phase 2 + GitHub/GitLab CLI/App | Auth/permission friction in CI | End-to-end safety from IDE pre-edit to PR review |

---

## 10. KPIs & Success Metrics

> **Honesty Rule:** Current Code0 production analytics are not observable from outside Frigga; all baselines are marked **"to be measured"** post-instrumentation.

| Metric | Baseline | Target (90 Days Post-Launch) | Measurement Method |
| :--- | :---: | :---: | :--- |
| **Pre-Flight Check Completion Rate** (`Planned` / `Auto`) | *To be measured* | ≥ 85% of multi-file plans | Extension telemetry (metadata only) |
| **"Add Affected Tests" Adoption** | *To be measured* | ≥ 35% of Medium/High risk plans | Button click event in `Tasks` |
| **Post-Edit Test Failure / Revert Rate** | *To be measured* | -25% vs. pre-feature baseline | `git` revert / failed test-run ratio |
| **P95 Local Query Latency** | *To be measured* | < 500 ms | Local extension timing log |

---

## 11. Testable Acceptance Criteria (Summary)
- [ ] Given a symbol with ≥1 caller in `sql.js`, drafting a `Planned` change renders the Impact Card with exact file paths and line numbers.
- [ ] Given an offline network state, the Impact Card still renders local callers within 1,500ms with a visible `Cross-Repo Unverified` badge.
- [ ] Given a `High` risk plan, `Coffee` mode cannot start until the acknowledgement checkbox is checked.
- [ ] Zero raw source file contents are transmitted in the `code0.backendUrl` blast-radius request payload.

---

## 12. Interactive Wireframe Prototype
A standalone React + TypeScript + Tailwind + `lucide-react` concept prototype (2 IDE-style screens, light/dark toggle) is located at [wireframes/prototype/](file:///C:/Users/Harsh/Desktop/FRIGGA_CODE0_ASSESSMENT/wireframes/prototype/) and clearly labelled **"Concept prototype – not an official Code0 implementation"**.
