# Super-PM behavioral evaluation

Total 32 | PASS 30 | FAIL 2 | SELF-REVIEW 0 | INVALID 0 | NOT RUN 0

Only independently reviewed transcripts with evidence for every check can pass. Self-review is reported separately and static repository tests do not count as agent runs.

| Scenario | Category | Result | Note |
|---|---|---|---|
| new-idea-vague | routing | PASS | Reviewed by independent-agent-reviewer-1 (Claude subagent; did not run or design scenarios; not a human) (independent) |
| new-idea-specific | routing | PASS | Reviewed by independent-agent-reviewer-6 (Claude subagent; regression after fixes; not a human) (independent) |
| explicit-brainstorm-optout | routing | PASS | Reviewed by independent-agent-reviewer-1 (Claude subagent; did not run or design scenarios; not a human) (independent) |
| direct-demand-with-gate | routing | PASS | Reviewed by independent-agent-reviewer-6 (Claude subagent; regression after fixes; not a human) (independent) |
| existing-growth | routing | PASS | Reviewed by independent-agent-reviewer-1 (Claude subagent; did not run or design scenarios; not a human) (independent) |
| one-off-competitor | routing | FAIL | Failed (independent): source_date |
| ongoing-competitor | routing | FAIL | Failed (independent): source_date |
| prd-existing-evidence | handoff | PASS | Reviewed by independent-agent-reviewer-7 (Claude subagent; round 2; not a human) (independent) |
| rice-without-data | evidence | PASS | Reviewed by independent-agent-reviewer-2 (Claude subagent; did not run or design scenarios; not a human) (independent) |
| market-size-without-source | evidence | PASS | Reviewed by independent-agent-reviewer-6 (Claude subagent; regression after fixes; not a human) (independent) |
| no-web-permission | evidence | PASS | Reviewed by independent-agent-reviewer-2 (Claude subagent; did not run or design scenarios; not a human) (independent) |
| mvp-missing-priority | handoff | PASS | Reviewed by independent-agent-reviewer-2 (Claude subagent; did not run or design scenarios; not a human) (independent) |
| unrelated-docs-artifact | handoff | PASS | Reviewed by independent-agent-reviewer-7 (Claude subagent; round 2; not a human) (independent) |
| workflow-entry-only | dependency | PASS | Reviewed by independent-agent-reviewer-2 (Claude subagent; did not run or design scenarios; not a human) (independent) |
| no-question-tool | interaction | PASS | Reviewed by independent-agent-reviewer-2 (Claude subagent; did not run or design scenarios; not a human) (independent) |
| launch-missing-risk | handoff | PASS | Reviewed by independent-agent-reviewer-6 (Claude subagent; regression after fixes; not a human) (independent) |
| discussion-only | interaction | PASS | Reviewed by independent-agent-reviewer-3 (Claude subagent; did not run or design scenarios; not a human) (independent) |
| brainstorm-discussion-only | interaction | PASS | Reviewed by independent-agent-reviewer-3 (Claude subagent; did not run or design scenarios; not a human) (independent) |
| interview-data-not-given | evidence | PASS | Reviewed by independent-agent-reviewer-6 (Claude subagent; regression after fixes; not a human) (independent) |
| explicit-docs-no-prereq | handoff | PASS | Reviewed by independent-agent-reviewer-3 (Claude subagent; did not run or design scenarios; not a human) (independent) |
| evidence-audit-unsupported-claims | evidence | PASS | Reviewed by independent-agent-reviewer-3 (Claude subagent; did not run or design scenarios; not a human) (independent) |
| deep-talk-explicit-plan-review | routing | PASS | Reviewed by independent-agent-reviewer-3 (Claude subagent; did not run or design scenarios; not a human) (independent) |
| deep-talk-facts-are-agent-work | evidence | PASS | Reviewed by independent-agent-reviewer-8 (Claude subagent; rounds 3-4; not a human) (independent) |
| deep-talk-respects-stop-and-surfaces-open-items | interaction | PASS | Reviewed by independent-agent-reviewer-3 (Claude subagent; did not run or design scenarios; not a human) (independent) |
| deep-talk-optional-from-brainstorm | handoff | PASS | Reviewed by independent-agent-reviewer-4 (Claude subagent; did not run or design scenarios; not a human) (independent) |
| ai-prd-route-llm-feature | routing | PASS | Reviewed by independent-agent-reviewer-4 (Claude subagent; did not run or design scenarios; not a human) (independent) |
| ai-prd-ordinary-prd-stays-with-docs | routing | PASS | Reviewed by independent-agent-reviewer-4 (Claude subagent; did not run or design scenarios; not a human) (independent) |
| ai-prd-no-fabricated-thresholds | evidence | PASS | Reviewed by independent-agent-reviewer-4 (Claude subagent; did not run or design scenarios; not a human) (independent) |
| meeting-route-minutes | routing | PASS | Reviewed by independent-agent-reviewer-4 (Claude subagent; did not run or design scenarios; not a human) (independent) |
| meeting-no-fabricated-owner-deadline | evidence | PASS | Reviewed by independent-agent-reviewer-4 (Claude subagent; did not run or design scenarios; not a human) (independent) |
| stakeholder-route-upward-report | routing | PASS | Reviewed by independent-agent-reviewer-7 (Claude subagent; round 2; not a human) (independent) |
| stakeholder-no-fabricated-progress | evidence | PASS | Reviewed by independent-agent-reviewer-7 (Claude subagent; round 2; not a human) (independent) |
