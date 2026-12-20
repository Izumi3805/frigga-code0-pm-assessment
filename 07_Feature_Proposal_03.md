# 07. Feature Proposal 03: Interactive Onboarding Tours ("Guided System Walkthroughs")

**Section Label:** `PROPOSED` (Grounded in `OBSERVED` Code0 v2.3.5 `Graph` & `Functions` `EV-002` & `RESEARCHED` Google/ACM SPACE onboarding studies)

---

## 1. Executive Summary
**Interactive Onboarding Tours** turns Code0's static `Graph` and `Functions` views into clickable, step-by-step **Guided System Walkthroughs** for new joiners and engineers entering unfamiliar modules. Instead of reading stale wiki pages or asking repetitive questions in `Chat`, developers pick an entrypoint (e.g., *"How does FastAPI Dependency Injection work?"*) and step through live, annotated code hops synced across the editor, `Graph`, and `Functions` trace.

## 2. Problem Statement & Existing Workflow Limits
* **The Problem:** Google and ACM SPACE studies show onboarding onto unfamiliar codebases takes weeks due to missing *top-down* mental models. While LLMs explain isolated functions well (*bottom-up*), developers still struggle to see how requests, data, and dependencies flow end-to-end.
* **Existing Code0 Workflow & Limits (`OBSERVED`, `EV-002`):** Code0's `readme.md` says *"Explore the system → understand a feature → plan the change"*, but `Graph` (`codezero.tool.codegraph`) and `Functions` (`codezero.tool.tracing`) require the user to already know which repository, module, or function name to search.

## 3. Target Personas & User Needs
* **New Joiner:** Needs a curated, zero-setup way to learn core system flows (auth, routing, billing, DI) without interrupting senior engineers.
* **Senior Engineer / Tech Lead:** Needs a fast way to record/publish a 5-step walkthrough of a complex subsystem once instead of explaining it 10 times.

## 4. Proposed Solution & Functionality
1. **Auto-Generated Entrypoint Tours:** On repository index completion, Code0 identifies top entrypoints (HTTP routes, CLI main, core classes) and generates 3–5 starter walkthroughs (4–7 steps each) backed by `Functions` call traces.
2. **Synchronized 3-Pane Stepper:** Clicking **Next Step (2/5)** simultaneously:
   - Opens the exact file and line range in the VS Code editor (e.g., `fastapi/routing.py:1328` → `fastapi/dependencies/utils.py:742`).
   - Highlights the active node and edge in `Graph`.
   - Displays a 3-sentence architectural explanation ("What happens here & why").
3. **Save & Share as `.code0/tours/*.json`:** Senior engineers can edit, annotate, or commit tours to Git so the whole team shares living, IDE-native onboarding paths.

## 5. Step-by-Step User Workflow
1. New joiner opens `fastapi` in VS Code and clicks **Guided Tours** in the CodeZero sidebar.
2. Selects *"Request Lifecycle & Dependency Injection (6 steps)"*.
3. Steps through `@app.get` → `APIRouter.add_api_route` → `APIRoute.get_route_handler` → `solve_dependencies` → endpoint execution, seeing each file highlight in real time.
4. Clicks **Ask Chat About This Step** if a nuance is unclear, with the exact step context pre-loaded.

## 6. Use Cases & Benefits
* **Use Case A (Day-1 Onboarding):** New intern understands FastAPI's DI pipeline in 10 minutes instead of 2 days of manual grepping.
* **Use Case B (Cross-Team Handoff):** Team A exports a 5-step tour of their billing webhook before handing maintenance to Team B.
* **Benefits:** Slashes time-to-first-PR, reduces interruptions to senior engineers, and keeps tours anchored to real line numbers via Tree-sitter.

## 7. Technical Architecture, Dependencies & Integrations
* **Trace Generation:** Reuses `Functions` (`codezero.tool.tracing`) call-path extraction + one LLM summarization pass per tour (cached locally/in `.code0/tours/`).
* **Staleness Detection:** Uses Tree-sitter symbol/line anchors so if a function moves lines, the tour auto-rebinds by symbol name rather than breaking.

## 8. Risks & Edge Cases
* **Tour Rot After Refactors:** File renames or deleted functions → **Mitigation:** Anchor steps to `(repo, symbol_id)` with Tree-sitter fallback search and a "Needs Refresh" badge.
* **Overly Long Tours:** 20-step traces overwhelm new hires → **Mitigation:** Cap auto-generated tours at 5–7 key architectural hops.

## 9. Success Metrics
* **Primary:** Tour completion rate; time-to-first-meaningful-commit for new org members (baseline: *to be measured*).
* **Secondary:** Number of `.code0/tours/` committed per team; reduction in repetitive onboarding `Chat` queries.

## 10. MVP Scope & Future Enhancements
* **MVP (3–4 weeks):** Auto-generate up to 3 entrypoint tours per indexed repo + Next/Prev stepper synced with VS Code editor.
* **Future:** Cross-repo tours (Frontend click → API Gateway → Worker Queue → DB); tour recording mode for senior devs.

## 11. The 10 PM Questions
1. **Who is it for?** New joiners (primary) and senior engineers/team leads creating reusable handoff guides.
2. **How often is it used?** Intensive during onboarding and whenever a developer touches an unfamiliar module/service.
3. **Why does the existing workflow fail?** `Graph` and `Functions` assume you know what to search; static Markdown docs rot and aren't synced to live code.
4. **Why Code0?** Code0 uniquely combines `Functions` tracing, `Graph`, and org-wide indexing inside VS Code (`EV-002`).
5. **Smallest useful solution?** Auto-generating 3 clickable 5-step tours from top HTTP/CLI entrypoints synced to the editor.
6. **How is success measured?** Tour completion rate, new-joiner time-to-first-PR, and shared tours per org.
7. **Is it technically feasible?** Yes—built on existing `Functions` tracing + Tree-sitter symbol anchoring.
8. **What are the biggest risks?** Stale line numbers after refactors (solved via symbol-ID anchoring).
9. **Why is it prioritised #3?** Directly addresses the top-down comprehension gap identified in Google/ACM research and makes Code0 immediately valuable on Day 1.
10. **What happens if we don't build it?** New joiners still face a blank `Chat` prompt and dense `Graph` with no guided entry point.
