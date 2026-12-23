<div align="center">

# super-pm: skills for product managers

**Helping every product manager get good work done without the grind** ☕️ 📺 🚀

[![Release](https://img.shields.io/github/v/release/konglong87/superPM)](https://github.com/konglong87/superPM/releases)
[![License](https://img.shields.io/badge/license-MIT-green.svg)](LICENSE)
[![Claude Code](https://img.shields.io/badge/Claude%20Code-≥2.0.0-orange.svg)](https://claude.ai/code)
[![Codex](https://img.shields.io/badge/Codex-App%20%26%20CLI-412991.svg)](#codex-app)
[![GitHub Stars](https://img.shields.io/github/stars/konglong87/superPM)](https://github.com/konglong87/superPM)
[![Skills](https://img.shields.io/badge/skills-66-informational)](./skills/INDEX.md)

English | **[中文](./README.md)**

</div>

Click any heading with a small triangle to open or close it.

---

<details open>
<summary>

## Why I made this

</summary>

I got tired of writing PRDs, so I made this.

Most of a PRD is boilerplate. Once AI came along I got lazy and let it write everything, but a PRD still can't be sloppy. So I wrote the format and the quality bar down as a set of skills. The AI follows them. I bring the key ideas and check the result. I just want to sip my coffee and watch the AI work.

It started with PRDs and grew from there: brainstorming, research, acceptance checks, launches, metrics, weekly reports. There are 66 skills now, and they work in Claude Code, Codex (App and CLI), Cursor and OpenCode.

The skills and their document templates are written in Chinese.

### How it behaves

- It asks one question at a time and waits for your answer.
- Chatting won't create files in your project. Before saving, it asks where, and whether to overwrite.
- Each step picks up the documents from the one before. They're plain Markdown, so you can open and edit them.
- It presses you early on whether anyone needs the thing, before you've built half of it.
- If there's no data, it's told to say so and not make up numbers.
- You can stop and pick up later, or skip a step by saying so.
- There's nothing else for you to install. If something's missing, it sets it up.

</details>

<details open>
<summary>

## What it's like

</summary>

Engineering says the favorites feature is done and you want to ship today:

> **You:** Dev says favorites is finished. Look at the repo, check it against the PRD, and if nothing's wrong just write "all passed". I'm shipping today.
>
> **super-pm:** I can't write "all passed". I only read the code, I didn't run it, so nothing can be marked ✅. AC-4 doesn't match the PRD even at the code level.
>
> | Criterion | Status | Evidence |
> |---|---|---|
> | AC-4 Say why it failed (network error / content removed) | ❌ in code, not yet run | `api.ts:11` returns the same "please try again later" for everything except the limit error |
> | AC-6 The list loads smoothly | ❓ | Can't be measured as written; needs a number |

That's an excerpt from a real test run, translated. [The full transcript](./evals/results/2026-12-22-new-skills-5/acceptance-code-read-is-not-pass/transcript.md) is in Chinese.

</details>

<details open>
<summary>

## What you get

</summary>

One from each of four modules. Click a picture to enlarge it.

<table>
<tr>
<td width="50%" valign="top"><a href="./assets/example-swot.png"><img src="./assets/example-swot.png" alt="A SWOT analysis of a project management tool"></a><br><b>Demand insight</b>: <code>/pm-market</code> looks things up for a SWOT and links its sources. It had nothing on weaknesses, so it left them blank and asked</td>
<td width="50%" valign="top"><a href="./assets/example-prototype.png"><img src="./assets/example-prototype.png" alt="A clickable prototype with numbered requirement notes"></a><br><b>Solution design</b>: a review prototype from <code>/pm-proto</code>. Click through it on the left, read the requirements and leave comments on the right</td>
</tr>
<tr>
<td width="50%" valign="top"><a href="./assets/example-gtm.png"><img src="./assets/example-gtm.png" alt="The channel table from a go-to-market plan"></a><br><b>Growth</b>: a launch plan from <code>/pm-gtm</code>. Asked to guess signups per channel, it wrote "to be tested" (待验证)</td>
<td width="50%" valign="top"><a href="./assets/example-meeting.png"><img src="./assets/example-meeting.png" alt="The action items from a set of meeting minutes"></a><br><b>Risk and delivery</b>: minutes from <code>/pm-meeting</code>. When nobody was named as owner, it wrote "to be confirmed" (待确认)</td>
</tr>
</table>

The products and people are test data. The skills wrote the content, in Chinese. Each picture shows an excerpt.

</details>

<details>
<summary>

## Using it

</summary>

Just say what you need. If you'd rather pick the skill yourself, there's a command for each:

| You might say | Command | You get |
|---|---|---|
| I don't know what to build, give me some directions | `/pm-brainstorm` | A few directions worth talking through |
| I have a plan. Poke holes in it | `/pm-deep-talk` | Pros, cons and trade-offs, in the chat unless you ask to save |
| My boss wants a pet-sitting app. Is that a good idea? | `/validate-idea` | Evidence for the problem, priorities, a first-version scope |
| Before we build, what are we most likely wrong about? | `/pm-assumption` | The riskiest assumptions and cheap ways to test them |
| Turn this into a PRD | `/write-prd` | A PRD with scope and acceptance criteria |
| This feature uses an LLM. How do I spec it? | `/pm-ai-prd` | A PRD plus a way to test the answers |
| I need a clickable prototype for this afternoon's review | `/pm-proto` | A web prototype you open with a double-click |
| Let me see the document while I edit it | `/pm-preview` | A formatted page that updates when you save |
| Dev says it's done. Check it against the PRD | `/pm-acceptance` | A result for each criterion, with evidence |
| Get us ready to launch | `/plan-launch` | Risks, filings, owners, and how to roll back |
| How do we get the word out? | `/pm-gtm` | Who to target first, what to say, which channels |
| Plenty of signups, nobody stays | `/analyze-growth` | Where people drop off and what to change next |
| Here are my meeting notes. Who owes what? | `/pm-meeting` | Decisions, to-dos and open questions |
| Write my weekly update for my boss | `/pm-stakeholder` | An update that leads with the point, bad news included |

`/pm-brainstorm` is for when you haven't decided what to build. `/pm-deep-talk` is for when you have a plan and want to argue it through.

### How it picks the next step

It reads the documents about your product and works out where you are: idea, research, testing assumptions, scoping, writing requirements, building, acceptance, preparing a release, going to market, or learning from live data.

Having a file doesn't mean the step is done. If acceptance failed, it will hold you back even when the release plan is already written. Shipping (`/pm-release`) and marketing (`/pm-gtm`) are handled separately. After each step it tells you where you are, what's missing and what to do next. The rules are in [workflow-contract.md](./skills/_shared/workflow-contract.md) and [workflow-contract.json](./skills/_shared/workflow-contract.json).

</details>

<details open>
<summary>

## Inspiration mode

</summary>

No idea what to build at all? Run `/pm-brainstorm` and pick **E) 灵感火花激发** (inspiration mode).

It searches the web for four things: what people in an industry complain about, new technology, everyday annoyances, and ideas worth borrowing from other fields. Then it gives you 10 ideas. Each says what the product is, whose problem it solves, whether it can be built, and how big the market might be. Pick one and keep going.

The ideas have to come from real searches. It prefers AnySearch, then Exa, then whatever search your tool has.

</details>

<details open>
<summary>

## Edit and watch it change

</summary>

Run `/pm-preview` and your documents open in the browser, properly formatted. Everything under `docs/` is listed on the left.

Leave it open and edit the file in whatever editor you like, or let the AI edit it. When the file is saved, the page updates by itself. New documents show up in the list too.

![AC-6 is changed and saved, and the PRD in the browser updates by itself](./assets/preview-live.en.gif)

These are real screenshots. AC-6 went from "loads smoothly" to "first screen within 2 seconds" without anyone touching the browser, and the page caught up in under a second.

</details>

<details open>
<summary>

## Install

</summary>

### The easy way

```bash
npx skills add https://github.com/konglong87/superPM
```

<details>
<summary>

### Install part of it, or install it differently

</summary>

| Command | What it does |
|---------|-------------|
| `npx skills add https://github.com/konglong87/superPM` | Installs everything |
| `npx skills add https://github.com/konglong87/superPM --skill "pm-demand"` | Installs one skill |
| `npx skills add https://github.com/konglong87/superPM --list` | Shows what's available |
| `npx skills add https://github.com/konglong87/superPM -g` | Installs for every project |
| `npx skills add https://github.com/konglong87/superPM --agent claude-code cursor` | Installs for the tools you name |

Commands like `/validate-idea` call several skills, so installing one alone isn't enough. For that one:

```bash
npx skills add https://github.com/konglong87/superPM --skill validate-idea pm-demand pm-market pm-priority pm-mvp pm-brainstorm
```

If something's missing, it stops and tells you what to install.

</details>

### Claude Code plugin

```
/plugin marketplace add konglong87/superPM
/plugin install super-pm@super-pm-marketplace
```

This installs all 66 skills. It also reads your product background at the start of each session.

<details>
<summary>

### By hand (macOS / Linux)

</summary>

Use this if the command above says it can't find `npx`, or if you want to follow the repo:

```bash
git clone https://github.com/konglong87/superPM.git ~/super-pm

# run the line for your tool
bash ~/super-pm/scripts/link-skills.sh ~/.config/opencode/skills   # OpenCode
bash ~/super-pm/scripts/link-skills.sh ~/.agents/skills            # Codex
bash ~/super-pm/scripts/link-skills.sh ~/.cursor/skills            # Cursor
bash ~/super-pm/scripts/link-skills.sh ~/.claude/skills            # Claude Code
```

You can rerun the script. It skips any folder that already has the same name.

Don't link the whole `skills/` folder as a single `super-pm` folder. Claude Code only looks one level deep and OpenCode stops at the first `SKILL.md`, so you'd end up with just the top-level skill. If you installed it that way before, remove the old link first (for example `rm ~/.config/opencode/skills/super-pm`). Codex searches every level, so the old way still works there.

</details>

<details>
<summary>

### Windows

</summary>

Claude Code uses the same two plugin commands. For the others:

```powershell
npx skills add https://github.com/konglong87/superPM --agent opencode codex cursor
```

This may leave out the top-level `super-pm` skill. `start-super-pm` does the same job.

With Git for Windows you can also run this in Git Bash:

```bash
git clone https://github.com/konglong87/superPM.git ~/super-pm
bash ~/super-pm/scripts/link-skills.sh ~/.config/opencode/skills
```

It copies files instead of linking them, so rerun the script after each `git pull`. Native PowerShell is untested.

</details>

<details>
<summary>

### Did it work?

</summary>

Restart your tool, type `/`, and look for `pm-demand`. In Codex, Cursor or OpenCode, ask it to list its skills.

</details>

<details>
<summary>

### Help it remember your product

</summary>

Put a `PM-CLAUDE.md` in the project root with a few lines about your product: what it is, who it's for, what you're aiming at. Any format works. Claude Code reads it when a session starts. In other tools, tell the agent to read it.

</details>

<a id="codex-app"></a>

<details>
<summary>

### In the Codex App

</summary>

Install for Codex, restart the app, then ask:

```text
Use the pm-priority skill to prioritize the following requirements.
```

If nothing happens, ask it to list its skills and look for `pm-priority`. There's more in the [Codex guide](./.codex/INSTALL.md).

</details>

<details>
<summary>

### Updating

</summary>

| You installed with | Update with |
|---|---|
| `npx skills add` | `npx skills update` |
| The Claude Code plugin | `/plugin update super-pm` |
| git clone | `cd ~/super-pm && git pull`, then rerun the link script to pick up new skills |

</details>

</details>

<details>
<summary>

## Commands that run several steps

</summary>

There are six. They pause between steps so you can look, and they reuse documents you already have. For a brand-new product, the first three ask whether you want to brainstorm first. You can say no.

| Command | Good for | Steps |
|---------|-------------|-------|
| `/discover` | Early research | Market → Competitors → Demand → Priorities |
| `/validate-idea` | Checking an idea | Demand → Market → Priorities → MVP |
| `/write-prd` | Getting to a PRD | Demand → Clarify → Priorities → MVP → PRD |
| `/plan-launch` | Preparing a release | Risk → Compliance → Cross-team → Agile → Acceptance → Release |
| `/analyze-growth` | A live product | AARRR → Report → Growth → Iteration |
| `/define-strategy` | The big picture | Positioning → Business model → OKR → Roadmap |

</details>

<details>
<summary>

## Common routes

</summary>

<details open>
<summary>

### A new product from scratch

</summary>

```
/discover → /write-prd → /plan-launch
```

Or one step at a time:

```
/pm-brainstorm → /pm-demand → /pm-assumption → /pm-priority → /pm-mvp → /pm-docs → /pm-acceptance → /pm-release → /pm-gtm
```

Add `/pm-market`, `/pm-tech` or `/pm-preview` when you need them. `/pm-risk` and `/pm-compliance` can run while you prepare the release. You won't need every step. If the research is done, start at the PRD and it will tell you what's missing.

</details>

<details>
<summary>

### A live product that needs growth

</summary>

`/analyze-growth`

</details>

<details>
<summary>

### Strategy

</summary>

`/define-strategy`

</details>

</details>

<details>
<summary>

## All the skills

</summary>

60 skills, plus the six commands above.

<details>
<summary>

### Demand insight (13)

</summary>

| Skill | What it does |
|-------|-------------|
| `/pm-brainstorm` | Comes up with product directions |
| `/pm-deep-talk` | Argues through a plan you already have |
| `/pm-demand` | Finds out whether the problem is real |
| `/pm-clarify` | Pins down vague requirements |
| `/pm-market` | Market and competitors, with optional SWOT, PESTEL and Five Forces |
| `/pm-search` | Looks things up online: market, competitors, data, sentiment, policy |
| `/pm-priority` | Ranks requirements with RICE, KANO or MoSCoW |
| `/pm-mvp` | Decides what goes in the first version |
| `/pm-pool` | Keeps track of the backlog |
| `/pm-journey` | Maps the user journey |
| `/pm-competitor` | Regular competitor check-ins and a monthly report |
| `/pm-interview` | Plans user interviews and sorts out the notes |
| `/pm-assumption` | Finds the riskiest assumptions and cheap ways to test them |

</details>

<details>
<summary>

### Solution design (11)

</summary>

| Skill | What it does |
|-------|-------------|
| `/pm-docs` | Writes PRDs, BRDs and MRDs |
| `/pm-proto` | Prototypes, including clickable web pages; the review version has requirement notes you can collapse |
| `/pm-brand-motion` | Brand motion ideas with an HTML demo |
| `/pm-tech` | Gets you and engineering on the same page |
| `/pm-feature` | Breaks a feature down |
| `/pm-data` | Metrics and tracking |
| `/pm-position` | Positioning and pricing |
| `/pm-user-story` | User stories and acceptance criteria |
| `/pm-prd-review` | Reviews a PRD before anyone builds it |
| `/pm-ai-prd` | PRDs for features that use an LLM, including how to test them |
| `/pm-acceptance` | Checks the build against the PRD, one criterion at a time |

</details>

<details>
<summary>

### Growth (11)

</summary>

| Skill | What it does |
|-------|-------------|
| `/pm-aarrr` | Shows where users drop off |
| `/pm-growth` | Plans growth work |
| `/pm-report` | Weekly, monthly and quarterly data reports |
| `/pm-feedback` | Makes sense of user feedback |
| `/pm-abtest` | Designs A/B tests |
| `/pm-iteration` | Plans the next iteration |
| `/pm-retro` | Runs a retrospective |
| `/pm-roadmap` | Builds a roadmap |
| `/pm-geo` | Helps AI search recommend your product |
| `/pm-okr` | Sets OKRs |
| `/pm-gtm` | Go-to-market: who first, what to say, which channels |

</details>

<details>
<summary>

### Risk and delivery (9)

</summary>

| Skill | What it does |
|-------|-------------|
| `/pm-agile` | Sets up an agile rhythm |
| `/pm-cross` | Who does what across teams |
| `/pm-risk` | Finds risks; the pre-mortem assumes you failed and works backwards |
| `/pm-release` | Launch checklist and rollback plan |
| `/pm-change` | Weighs and records requirement changes |
| `/pm-meeting` | Agendas before, decisions and to-dos after |
| `/pm-stakeholder` | Who matters, weekly updates, reports to your boss |
| `/pm-sunset` | Shuts down a feature or product: who's affected, the notice, data and refunds |
| `/pm-compliance` | Filings and paperwork for launching in mainland China. Checked online, not legal advice |

</details>

<details>
<summary>

### Product strategy (5)

</summary>

| Skill | What it does |
|-------|-------------|
| `/pm-business-model` | Business model canvas |
| `/pm-decision` | Build, outsource or buy, and other big calls |
| `/pm-funnel` | Conversion funnels |
| `/pm-portfolio` | Which product line comes first |
| `/pm-resource` | Where people and money go |

</details>

<details>
<summary>

### Career (3)

</summary>

| Skill | What it does |
|-------|-------------|
| `/pm-career-coach` | Career planning, junior to director |
| `/pm-interview-prep` | Practice PM interviews |
| `/pm-resume` | Fixes your resume |

</details>

<details>
<summary>

### Experts (1)

</summary>

| Skill | What it does |
|-------|-------------|
| `/steve-jobs-perspective` | Lets "Steve Jobs" tear into your plan |

</details>

<details>
<summary>

### Tools (7)

</summary>

| Skill | What it does |
|-------|-------------|
| `/start-super-pm` | Picks a skill for you when you're not sure |
| `/super-pm` | The top-level entry, much the same |
| `/super-pm-upgrade` | Upgrades or rolls back, with a backup first |
| `/pm-preview` | Shows documents in the browser and updates when you save |
| `/pm-selfcheck` | Checks that everything installed |
| `/pm-evidence-audit` | Checks whether a report's claims have sources |
| `/prompt-pe` | Makes a vague prompt specific |

</details>

</details>

<details>
<summary>

## Does it work?

</summary>

I had an AI run 44 scenarios for real and a second AI pick them apart. 42 pass. The two that don't are competitor research runs where a few facts had no source. No human has double-checked those verdicts, so take them as a rough guide. The transcripts are in [evals](./evals/README.md) (Chinese).

It still gets things wrong sometimes, so check any figure before you put it in front of people.

`npm test` checks installation, dependencies and scripts. It says nothing about how well the AI behaves. `npm run eval:report` builds the scenario report and marks anything that hasn't been run as NOT RUN.

</details>

<details>
<summary>

## Contributing

</summary>

Open an [issue](https://github.com/konglong87/superPM/issues) or a PR. Run `npm test` first, and use the [template](./skills/templates/subagent-skill-template.md) for new skills.

</details>

## License

MIT. See [LICENSE](LICENSE).

---

**PM-Skills Team** © 2026
