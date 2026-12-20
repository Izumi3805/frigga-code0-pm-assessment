# 04. Feature Prioritisation

**Section Label:** `PROPOSED` (Grounded in `OBSERVED` Code0 v2.3.5 capabilities and `RESEARCHED` industry bottlenecks.)

---

## 1. Scoring Model & Explicit Assumptions

We use a **Weighted Value-vs-Cost Score** aligned with RICE principles so that high-frequency, high-impact developer workflows beat speculative moonshots:

$$\text{Priority Score} = \frac{(\text{User Impact} \times 3) + (\text{Frequency} \times 2)}{\text{Effort} + (\text{Risk} \times 0.5)}$$

### Explicit Assumptions
1. **Scale (1–5):**
   - **User Impact (1–5):** 5 = eliminates major rework/production risk or cuts onboarding time significantly; 1 = minor cosmetic improvement.
   - **Frequency (1–5):** 5 = used on nearly every PR/coding session; 1 = occasional setup or quarterly task.
   - **Effort (1–5):** 1 = < 1 sprint (local UI/extension logic using existing Tree-sitter/Git data); 3 = 2–4 sprints (graph queries + workflow hooks); 5 = 5+ sprints (backend schema + multi-repo orchestration).
   - **Risk (1–5):** Technical, UX, or AI-hallucination risk (1 = deterministic local check, 5 = complex distributed state).
2. **Team Constraint:** Assumes a lean Frigga Labs engineering team shipping iteratively on top of the existing Code0 v2.3.5 extension (`Tree-sitter`, `sql.js`, `Graph`, `Functions`, `Git Tree`, `Tasks`).

---

## 2. Prioritisation Scoring Table (All 15 Opportunities)

| # | Feature | User Impact | Frequency | Effort | Risk | Priority Score | Quadrant | Rationale |
| :-: | :--- | :-: | :-: | :-: | :-: | :-: | :--- | :--- |
| **4** | **PR Context & Verification Pack Generator** | 5 | 5 | 2 | 1 | **10.00** | Quick Win | Reuses existing `Graph` + `Functions` + `PR Reviewer` data; solves the #1 industry bottleneck (PR review queues) with minimal risk. |
| **1** | **Pre-Flight Blast Radius & Cross-Repo Impact Gate** | 5 | 5 | 3 | 2 | **6.25** | Strategic Bet | Directly operationalizes Code0's core promise ("understand before you change it") inside `Planned`/`Auto` modes before edits happen. |
| **2** | **Interactive Onboarding Tours ("Guided System Walkthroughs")** | 5 | 4 | 3 | 2 | **5.75** | Strategic Bet | Solves top-down comprehension for new joiners by binding `Graph` + `Functions` into clickable walkthroughs. |
| **10** | **Graph-to-Context Pinning ("Context Basket")** | 4 | 5 | 2 | 1 | **8.80** | Quick Win | Deterministic, low-effort way to let devs pin exact `Graph`/`Functions` nodes into `Chat`, cutting RAG noise. |
| **13** | **Local CLI & Provider Health Pre-Check Wizard** | 4 | 3 | 1 | 1 | **12.00*** *(Setup)* | Quick Win | Tiny engineering effort; removes documented Windows `.cmd`/PATH/auth onboarding cliffs (`EV-002`), though frequency is setup-only. |
| **3** | **Branch-Aware Delta Indexing** | 5 | 5 | 3 | 3 | **5.56** | Strategic Bet | Fixes the default-branch-only indexing gap (`EV-002`), ensuring feature-branch edits are visible to the graph. |
| **7** | **Live Helper Token & Cost Guardrail HUD** | 3 | 4 | 1 | 1 | **11.33*** *(UX)* | Quick Win | Prevents silent 2M token budget cutoffs (`EV-002`) with a simple UI bar in `Chat`/`Tasks`. |
| **6** | **Team-Shared Architectural Decision & Fact Memory** | 4 | 4 | 2 | 2 | **6.67** | Quick Win | Upgrades local `diarySweep` fact sheets into a PR-reviewed `.code0/facts.md` shared across the org. |
| **11** | **Stale Docs & Comment Drift Linter** | 3 | 4 | 2 | 1 | **6.80** | Quick Win | Deterministic Tree-sitter check on save/pre-PR; zero LLM cost. |
| **12** | **Legacy Module "Complexity & Hotspot" Heatmap** | 3 | 3 | 2 | 1 | **6.00** | Quick Win | Combines existing `Git Tree` churn + `Graph` centrality into one visual overlay. |
| **9** | **Dependency-Aware `Coffee Mode` Checkpoints** | 4 | 3 | 3 | 2 | **4.50** | Strategic Bet | Adds deterministic typecheck/blast-radius gates between `Tasks` phases during unattended runs. |
| **8** | **Test-Gap & Uncovered-Path Overlay in `Functions`** | 4 | 4 | 3 | 3 | **4.44** | Strategic Bet | High value for reducing "almost right" AI bugs, but requires parsing heterogeneous test/coverage formats. |
| **5** | **Cross-Repo API Contract Drift Detector** | 5 | 3 | 4 | 3 | **3.82** | Longer-Term | High enterprise differentiation, but requires reliable multi-language route/schema extraction across repos. |
| **14** | **Semantic Blame ("Why Was This Written?")** | 3 | 3 | 3 | 2 | **3.75** | Longer-Term | Useful for legacy archaeology, but depends on teams consistently using `Tasks` and PR packs first. |
| **15** | **Cross-Repo Task & Plan Dependency Orchestrator** | 4 | 2 | 5 | 4 | **2.29** | Longer-Term | Powerful for monorepo/multi-repo releases, but high coordination and rollback complexity. |

*\*Note: #13 (CLI Wizard) and #7 (Token HUD) score high on ratio due to Effort=1, so we treat them as **immediate hygiene Quick Wins**, while selecting our **Top 3 Core Product Features** based on combined Strategic Impact × Frequency × Differentiation.*

---

## 3. Impact vs. Effort 2×2 Matrix

See [diagrams/prioritisation_quadrant.mmd](file:///C:/Users/Harsh/Desktop/FRIGGA_CODE0_ASSESSMENT/diagrams/prioritisation_quadrant.mmd):

```mermaid
quadrantChart
    title Code0 Feature Opportunities: Impact vs. Effort
    x-axis Low Effort --> High Effort
    y-axis Low Impact --> High Impact
    quadrant-1 Strategic Bets
    quadrant-2 Quick Wins
    quadrant-3 Low Priority / Hygiene
    quadrant-4 Longer-Term / Complex
    "4. PR Context Pack": [0.25, 0.90]
    "10. Context Basket": [0.25, 0.72]
    "6. Shared Fact Memory": [0.30, 0.68]
    "11. Docs Drift Linter": [0.30, 0.55]
    "13. CLI Health Wizard": [0.15, 0.65]
    "7. Helper Token HUD": [0.15, 0.52]
    "1. Pre-Flight Blast Radius": [0.55, 0.95]
    "2. Onboarding Tours": [0.55, 0.85]
    "3. Branch Delta Index": [0.60, 0.88]
    "9. Coffee Checkpoints": [0.55, 0.75]
    "8. Test-Gap Overlay": [0.62, 0.78]
    "5. Contract Drift": [0.82, 0.88]
    "15. Cross-Repo DAG": [0.90, 0.72]
    "14. Semantic Blame": [0.58, 0.54]
    "12. Hotspot Heatmap": [0.32, 0.58]
```

---

## 4. Portfolio Buckets & Why the Top 3 Won

### Quick Wins (Ship in 1–2 Sprints)
- **#4 PR Context & Verification Pack Generator** (Top 3 Winner)
- **#10 Graph-to-Context Pinning ("Context Basket")**
- **#13 Local CLI & Provider Health Pre-Check Wizard** & **#7 Helper Token HUD** (hygiene)
- **#6 Team-Shared Fact Memory**, **#11 Docs Drift Linter**, **#12 Hotspot Heatmap**

### Strategic Bets (Core Differentiation, 2–4 Sprints)
- **#1 Pre-Flight Blast Radius & Cross-Repo Impact Gate** (Top 3 Winner — **Selected for Full PRD**)
- **#2 Interactive Onboarding Tours ("Guided System Walkthroughs")** (Top 3 Winner)
- **#3 Branch-Aware Delta Indexing**, **#9 Coffee Mode Checkpoints**, **#8 Test-Gap Overlay**

### Longer-Term Items (4+ Sprints)
- **#5 Cross-Repo API Contract Drift Detector**, **#14 Semantic Blame**, **#15 Cross-Repo Task DAG Orchestrator**

### Why the Top 3 Won
1. **#1 Pre-Flight Blast Radius & Cross-Repo Impact Gate (PRD Feature):** Directly fulfills Code0's tagline (*"Context first. Then code."*), prevents the #1 AI coding failure mode (*"almost right"* multi-file breakage), and leverages Code0's unique cross-repo structural graph that Cursor/Aider lack.
2. **#4 PR Context & Verification Pack Generator:** Solves the downstream PR review bottleneck (DX/LinearB research) with low effort by packaging Code0's existing `Graph` + `Functions` insights into every PR.
3. **#2 Interactive Onboarding Tours:** Solves top-down comprehension for new joiners (Google/ACM research) by turning passive `Graph` and `Functions` panels into guided, clickable system walkthroughs.

Together, the Top 3 form a cohesive loop: **Learn the system (#2) → Change it safely (#1) → Prove it in PR review (#4).**
