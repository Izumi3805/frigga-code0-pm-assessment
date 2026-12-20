# 06. Feature Proposal 02: PR Context & Verification Pack Generator

**Section Label:** `PROPOSED` (Grounded in `OBSERVED` Code0 v2.3.5 capabilities `EV-002` & `RESEARCHED` DX/LinearB PR bottleneck data)

---

## 1. Executive Summary
**PR Context & Verification Pack Generator** turns Code0's local `Graph`, `Functions`, and `PR Reviewer` specialist outputs into a structured, reviewer-ready **PR Context Pack** (Markdown + Mermaid call-path delta + cross-repo impact + test-gap checklist) that developers can copy or push to GitHub/GitLab PR descriptions in one click.

## 2. Problem Statement & Existing Workflow Limits
* **The Problem:** Industry benchmarks (DX, LinearB) show AI-accelerated coding has shifted the engineering bottleneck from *writing* code to *reviewing* PRs. Reviewers suffer "verification fatigue" because PRs arrive with terse descriptions, stale docs, and no clear map of what callers or downstream services are impacted.
* **Existing Code0 Workflow & Limits (`OBSERVED`, `EV-002`):** Code0 has a `PR Reviewer` specialist (`readme.md` L80) and `Git Tree` diffs, but its output lives inside a private local VS Code chat tab. Reviewers on GitHub/GitLab cannot see the `Graph` or `Functions` traces that justified the change.

## 3. Target Personas & User Needs
* **Senior Engineer (Reviewer):** Needs to understand *what changed structurally, what callers are affected, and what tests were verified* in <2 minutes before reading line-by-line diffs.
* **AI-Assisted Developer (Author):** Needs a fast, credible way to prove an AI-assisted PR is safe and architecturally sound without spending 20 minutes writing a PR description.
* **Team Lead:** Needs standardized, auditable PR context across teams.

## 4. Proposed Solution & Functionality
1. **1-Click "Generate PR Pack" in `Git Tree` / `Tasks`:** Compares current branch against base branch (`main`) using local Tree-sitter AST diff + `Functions` traces.
2. **Structured Output Sections:**
   - **Architectural Summary:** Modules/classes modified and *why* (pulled from `Tasks` plan title if present).
   - **Call-Path Delta (Mermaid):** Compact before/after or affected-flow diagram.
   - **Cross-Repo & Route Impact:** Any HTTP routes, DB tables, or org-graph consumers touched.
   - **Verification Checklist:** Commands run, `Test Writer` / `Security Reviewer` status, and any untested changed functions.
3. **Export Options:** Copy as GitHub/GitLab-flavored Markdown, or update current PR body via `gh pr edit` / Git CLI.

## 5. Step-by-Step User Workflow
1. Developer finishes a feature branch in Code0.
2. Opens `Git Tree` (`codezero.tool.graph`) and clicks **Generate PR Context Pack**.
3. Code0 runs a fast local AST diff + `PR Reviewer` verification pass and previews the Markdown + Mermaid card.
4. Developer clicks **Copy to Clipboard** (or **Update PR Description**), pastes into GitHub, and reviewers immediately see the structural blast radius.

## 6. Use Cases & Benefits
* **Use Case:** A developer modifies `APIRoute.get_route_handler` (`routing.py:1328`) and opens a PR. The PR Pack automatically lists the 4 affected route types and attaches a 5-node Mermaid request-flow diagram.
* **Benefits:** Cuts reviewer ramp-up time, reduces back-and-forth "what does this break?" comments, and distributes Code0's value to teammates who haven't opened VS Code yet (organic team virality).

## 7. Technical Architecture, Dependencies & Integrations
* **Local Diff Engine:** `git diff <base>..HEAD` + Tree-sitter symbol diffing.
* **Agent Integration:** Optional lightweight pass by `PR Reviewer` + `Security Reviewer` specialists (`EV-002`).
* **Export:** Clipboard API + optional `gh` CLI detection (zero new GitHub OAuth permissions required for MVP).

## 8. Risks & Edge Cases
* **Noisy Diagrams on Large PRs:** >30 changed files produce unreadable Mermaid graphs → **Mitigation:** Group by top-level module/package and cap diagram at 12 nodes.
* **Sensitive Internal Paths:** Org-graph repo names in public/external PRs → **Mitigation:** Redact or toggle cross-repo names for public repositories.

## 9. Success Metrics
* **Primary:** PR Packs generated per active developer per week; % of generated packs copied/exported (baseline: *to be measured*).
* **Secondary:** Time-to-first-review and review-cycle count on Code0-assisted PRs vs. non-Code0 PRs.

## 10. MVP Scope & Future Enhancements
* **MVP (2–3 weeks):** Local AST diff + `Tasks` summary + Mermaid call-path + Copy-to-Markdown button in `Git Tree`.
* **Future:** Direct GitHub/GitLab App integration; automated stale-doc check attached to the PR Pack.

## 11. The 10 PM Questions
1. **Who is it for?** PR authors (AI-assisted devs) and PR reviewers (senior engineers, team leads).
2. **How often is it used?** Multiple times per week (every PR).
3. **Why does the existing workflow fail?** `PR Reviewer` output stays trapped in local VS Code chat; GitHub diffs lack structural blast-radius context.
4. **Why Code0?** Code0 already has `Git Tree`, `Graph`, `Functions`, and `PR Reviewer` in one workspace (`EV-002`).
5. **Smallest useful solution?** A "Copy PR Context Pack (Markdown)" button in `Git Tree` combining AST diff + `Tasks` goal + Mermaid flow.
6. **How is success measured?** Copy/export rate, PR review turnaround time, and team adoption/invites.
7. **Is it technically feasible?** Very high—uses existing local `git`, Tree-sitter, and Markdown export.
8. **What are the biggest risks?** Oversized diagrams on huge PRs (solved by module grouping).
9. **Why is it prioritised #2?** Highest Impact/Effort Quick Win (#4 in matrix, score 10.00) that solves the #1 downstream bottleneck (PR review) and drives viral team adoption.
10. **What happens if we don't build it?** Code0 remains a single-player local tool during PR review, missing its strongest team-level distribution loop.
