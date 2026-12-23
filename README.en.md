<div align="center">

# super-pm — Product Manager Skills Pack

**Empowering every product manager to work efficiently** ☕️ 📺 🚀

[![License](https://img.shields.io/badge/license-MIT-green.svg)](LICENSE)
[![Claude Code](https://img.shields.io/badge/Claude%20Code-≥2.0.0-orange.svg)](https://claude.ai/code)
[![Codex](https://img.shields.io/badge/Codex-App%20%26%20CLI-412991.svg)](#codex-app)
[![GitHub Stars](https://img.shields.io/github/stars/konglong87/superPM)](https://github.com/konglong87/superPM)
[![Skills](https://img.shields.io/badge/skills-66-informational)](./skills/INDEX.md)

</div>

---

## 📖 About

**super-pm** is a comprehensive AI skill pack for product managers, supporting Claude Code, Codex (App / CLI), Cursor, and OpenCode. It provides full lifecycle product management workflow support through **60 functional/tool skills and 6 installable workflows** across **7 modules**.

### Key Features

- ✅ **66 discoverable entries** (60 skills + 6 workflows) — Covering demand insight, solution design, growth iteration, risk management, product strategy, career development, and expert perspectives
- ✅ **6 chain workflows** — Predefined multi-step commands for common PM scenarios
- ✅ **Lightweight core** — Markdown skills; optional preview requires Node.js (no npm install or CDN)
- ✅ **Smart interaction** — One question at a time, step-by-step guidance
- ✅ **Data flow** — Markdown documents auto-propagate between skills, human-readable
- ✅ **Discussion without writes** — Preambles do not create directories; confirm the destination and overwrite choice before saving an artifact
- ✅ **Risk-first** — Validate assumptions early, avoid wasted effort
- ✅ **Graceful fallbacks** — Error handling, cross-session recovery, flexible skipping

---

## Start with a task

| Goal | Entry point | Checkable result |
|---|---|---|
| Explore ideas when the direction is unclear | `/pm-brainstorm` | Candidate directions and exploration focus |
| Deep-dive an existing plan or decision | `/pm-deep-talk` | Decision brief (in conversation by default) |
| Validate a new idea | `/validate-idea` | Evidence, priorities and MVP boundary |
| Test the riskiest assumptions before building | `/pm-assumption` | Assumption map and experiments with pre-set pass/fail criteria |
| Accept delivered work against the PRD | `/pm-acceptance` | Acceptance report with evidence for every criterion |
| Plan the market launch | `/pm-gtm` | Beachhead segment, message house, channels and launch phases |
| Write a PRD | `/write-prd` | Traceable requirements and acceptance criteria |
| Plan a launch | `/plan-launch` | Risks, owners and rollback plan |
| Improve a live product | `/analyze-growth` | Funnel diagnosis and iteration proposal |

Use `/pm-brainstorm` to explore ideas when the direction is unclear; use `/pm-deep-talk` to analyze trade-offs and constraints for an existing idea. It is optional and not part of the default golden path.

### How it picks the next step

super-pm derives the current stage (idea → discovery → assumption validation → scope → definition → delivery → acceptance → release readiness → GTM → live learning) from the content and evidence of artifacts relevant to your product. **A file existing does not mean a stage is done.** A failed or unverified acceptance criterion stays a blocker even if release or launch documents exist, and technical release (`/pm-release`) is kept separate from market launch (`/pm-gtm`). Core skills end with the same handoff: current stage, handled scope, confirmed inputs, outputs and status, open gaps, and one primary next action. Stages and contracts are defined in [`workflow-contract.json`](./skills/_shared/workflow-contract.json).

## 🚀 Quick Start

### One-line Install

```bash
npx skills add https://github.com/konglong87/superPM
```

| Command | Description |
|---------|-------------|
| `npx skills add https://github.com/konglong87/superPM` | Install all skills |
| `npx skills add https://github.com/konglong87/superPM --skill "pm-demand"` | Install a single skill |
| `npx skills add https://github.com/konglong87/superPM --list` | List available skills |
| `npx skills add https://github.com/konglong87/superPM -g` | Global install |
| `npx skills add https://github.com/konglong87/superPM --agent claude-code cursor` | Platform-specific install |

**Workflow dependencies:** Installing only `validate-idea` does not install the skills it invokes. To install that full chain:

```bash
npx skills add https://github.com/konglong87/superPM --skill validate-idea pm-demand pm-market pm-priority pm-mvp pm-brainstorm
```

The entry checks for missing skills and stops with an installation hint; it never claims skipped steps were completed. A relevant existing brainstorm artifact or explicit opt-out can bypass the new-idea gate.

### Claude Code (Marketplace install)

```
/plugin marketplace add konglong87/superPM
/plugin install super-pm@super-pm-marketplace
```

The plugin registers all 66 skills plus the SessionStart hook (discovered per module folder; the mechanism was verified with `claude plugin details super-pm` since v2.10.3).

### OpenCode, Codex, Cursor, or Claude Code manual install (macOS/Linux)

> ⚠️ **Do not link the whole `skills/` folder as a single `super-pm` folder.** Claude Code only scans the first level of a skills directory, and OpenCode stops descending once it finds the root `SKILL.md`; both then see only the `super-pm` router and none of the 60 sub-skills. Use `scripts/link-skills.sh`, which links every skill as its own top-level folder.

```bash
git clone https://github.com/konglong87/superPM.git ~/super-pm

bash ~/super-pm/scripts/link-skills.sh ~/.config/opencode/skills   # OpenCode
bash ~/super-pm/scripts/link-skills.sh ~/.agents/skills            # Codex (also works with the old whole-folder link, since Codex scans recursively)
bash ~/super-pm/scripts/link-skills.sh ~/.cursor/skills            # Cursor
bash ~/super-pm/scripts/link-skills.sh ~/.claude/skills            # Claude Code manual install
```

The script is idempotent and never overwrites an existing folder with the same name. If you previously linked the whole folder, remove that link first (e.g. `rm ~/.config/opencode/skills/super-pm`).

### Windows

```powershell
# Claude Code (Marketplace install)
/plugin marketplace add konglong87/superPM
/plugin install super-pm@super-pm-marketplace

# Other platforms: npx installs each skill as its own folder
npx skills add https://github.com/konglong87/superPM --agent opencode codex cursor

# Or run the link script from Git Bash
git clone https://github.com/konglong87/superPM.git ~/super-pm
bash ~/super-pm/scripts/link-skills.sh ~/.config/opencode/skills
```

> Prefer `npx skills add` on Windows. In Git Bash, `ln -s` copies files by default instead of linking, so the script still works but `git pull` will not update the copies until you rerun it; it is untested in native PowerShell. `npx skills add` installs the sub-skills but may skip the root `super-pm` router; `start-super-pm` works as an entry point.

---

<a id="codex-app"></a>

### Using Super-PM in the Codex App

After running the link script, restart the Codex App and ask for a task, for example:

```text
Use the pm-priority skill to prioritize the following requirements.
```

You can also ask Codex to list available skills and confirm that `pm-priority` is discovered. See the [Codex installation guide](./.codex/INSTALL.md) for details.

## 🛤️ Chain Workflows

Six chain commands guide multi-step PM processes. Existing relevant artifacts may be reused; new ideas first check the brainstorming gate unless you explicitly opt out. Confirm before creating or overwriting artifacts. See [`workflow-contract.md`](./skills/_shared/workflow-contract.md) for handoffs and evidence rules.

| Command | Description | Chain |
|---------|-------------|-------|
| `/discover` | Product discovery | Market → Competitor → Demand → Priority |
| `/write-prd` | Write PRD | Demand → Clarify → Priority → MVP → Docs |
| `/plan-launch` | Launch planning | Risk → Compliance → Cross-team → Agile → Acceptance → Release |
| `/analyze-growth` | Growth analysis | AARRR → Report → Growth → Iteration |
| `/define-strategy` | Product strategy | Position → Business Model → OKR → Roadmap |
| `/validate-idea` | Idea validation | Brainstorm gate → Demand → Market → Priority → MVP |

---

## 🗺️ Golden Paths

### Path A: New Product from Zero to One (Most Common ⭐)

```
/discover → /write-prd → /plan-launch
```

Or step by step:
```
/pm-brainstorm → /pm-demand → /pm-assumption → /pm-priority → /pm-mvp → /pm-docs → /pm-acceptance → /pm-release → /pm-gtm
```

Add as needed: `/pm-market`, `/pm-tech`, `/pm-preview`, and `/pm-risk` / `/pm-compliance` (can run in parallel with release readiness). With relevant artifacts or an explicit skip, you can enter at any step; missing prerequisites are reported as gaps instead of forcing a restart.

### Path B: Existing Product Growth

```
/analyze-growth
```

### Path C: Strategic Decision

```
/define-strategy
```

---

## Verification

Run `npm test` for installation, workflow-dependency, preview, and script checks. `npm run eval:report` shows **NOT RUN** without a run file. Static tests do not certify model behavior; see [`evals/README.md`](./evals/README.md) for scenarios, review format and current evaluation status.

## 📊 Skill Catalog (60 skills + 6 workflows)

### Demand Insight (13 skills)

| Skill | Description |
|-------|-------------|
| `/pm-brainstorm` | Brainstorming — generate and explore product directions |
| `/pm-deep-talk` | Deep decision dialogue — review goals, evidence, constraints, and trade-offs |
| `/pm-demand` | Demand validation — systematic pain point analysis |
| `/pm-clarify` | Requirement clarification — define details and edge cases |
| `/pm-market` | Market analysis — competitive and industry research, optional SWOT / PESTEL / Five Forces |
| `/pm-search` | Online research — market/competitor/data/sentiment/compliance |
| `/pm-priority` | Prioritization — RICE/KANO/MoSCoW models |
| `/pm-mvp` | MVP scoping — minimum viable product definition |
| `/pm-pool` | Backlog management |
| `/pm-journey` | User journey mapping |
| `/pm-competitor` | Competitor monitoring — ongoing tracking with anomaly alerts |
| `/pm-interview` | User interview — qualitative research design and execution |
| `/pm-assumption` | Assumption mapping — find the riskiest assumptions and test them cheaply with criteria set in advance |

### Solution Design (11 skills)

| Skill | Description |
|-------|-------------|
| `/pm-docs` | Document generation (BRD/MRD/PRD) |
| `/pm-proto` | Prototyping guidance, plus a clickable self-contained HTML prototype; the review version adds collapsible requirement notes |
| `/pm-brand-motion` | Brand motion design with demo HTML |
| `/pm-tech` | Technical feasibility analysis |
| `/pm-feature` | Feature detail breakdown |
| `/pm-data` | Data metrics framework |
| `/pm-position` | Product positioning |
| `/pm-user-story` | User story writing |
| `/pm-prd-review` | PRD/BRD/MRD review — completeness, feasibility, risk |
| `/pm-ai-prd` | AI feature PRD + eval design — evals as spec (baseline, eval set, thresholds, fallback) |
| `/pm-acceptance` | Acceptance check — verify the build against PRD criteria; reading code is not passing, every verdict cites evidence |

### Growth Iteration (11 skills)

| Skill | Description |
|-------|-------------|
| `/pm-aarrr` | AARRR growth analysis |
| `/pm-growth` | Growth strategy |
| `/pm-report` | Data reports (weekly/monthly/quarterly) |
| `/pm-feedback` | User feedback analysis |
| `/pm-abtest` | A/B test design |
| `/pm-iteration` | Iteration planning |
| `/pm-retro` | Iteration retrospective |
| `/pm-roadmap` | Product roadmap |
| `/pm-geo` | GEO / AI search optimization |
| `/pm-okr` | OKR goal management |
| `/pm-gtm` | Go-to-market — beachhead segment, ICP, message house, channels and launch phases; no invented channel results |

### Risk Management (9 skills)

| Skill | Description |
|-------|-------------|
| `/pm-agile` | Agile management |
| `/pm-cross` | Cross-team collaboration |
| `/pm-risk` | Risk management, including a pre-mortem mode |
| `/pm-release` | Launch execution plan |
| `/pm-change` | Requirement change management |
| `/pm-meeting` | Meeting agenda and minutes — decisions, action items, open questions; routes new needs, changes and risks onward |
| `/pm-stakeholder` | Stakeholder map and status reporting — weekly/upward reports and decision requests, no invented progress |
| `/pm-sunset` | Feature / product sunset — impact inventory, user notice, data and refund handling, timeline with rollback |
| `/pm-compliance` | Mainland China launch compliance checklist — filings, personal data, AI labeling; every item verified online, not legal advice |

### Product Strategy (5 skills)

| Skill | Description |
|-------|-------------|
| `/pm-business-model` | Business model canvas |
| `/pm-decision` | Strategic decision support |
| `/pm-funnel` | Funnel analysis |
| `/pm-portfolio` | Product portfolio management (BCG matrix) |
| `/pm-resource` | Resource allocation and ROI |

### Career Development (3 skills)

| Skill | Description |
|-------|-------------|
| `/pm-career-coach` | Career coach — junior to director level guidance |
| `/pm-interview-prep` | Interview preparation — product sense, execution, behavioral, strategy |
| `/pm-resume` | Resume optimization — STAR + metrics + ATS-ready |

### Expert Perspectives (1 skill)

| Skill | Description |
|-------|-------------|
| `/steve-jobs-perspective` | Steve Jobs thinking and expression DNA — conversational advisor |

### Tools (7 skills)

| Skill | Description |
|-------|-------------|
| `start-super-pm` | Entry point — auto-detect task type and route |
| `super-pm-upgrade` | Version upgrade tool |
| `/pm-preview` | Live document preview |
| `/pm-selfcheck` | Health check for skill pack integrity |
| `/pm-evidence-audit` | Audit claims against dated sources, inference and conflicting evidence |
| `/prompt-pe` | Clarify vague requests, complete entities and terminology, and produce a structured prompt |
| `/super-pm` | Root routing entry |
| `/super-pm` | Root entry — keyword semantic router plus flow recommendation engine |

---

## 💡 Inspiration Spark Mode ⭐

When you don't know what product to build, let AI spark inspiration!

Just run `/pm-brainstorm` and select **E) Inspiration Spark Mode**. The AI will search across 4 dimensions (industry pain points, tech trends, life scenarios, cross-domain inspiration) and generate 10 product ideas.

---

## 🤝 Contributing

Issues and pull requests are welcome. Run `npm test` before submitting, and follow the [skill template](./skills/templates/subagent-skill-template.md) for new skills.

---

## 📄 License

Distributed under the MIT License. See [LICENSE](LICENSE) for more information.

---

**PM-Skills Team** © 2026
