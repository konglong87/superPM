# Super-PM behavioral evaluation

Total 32 | PASS 5 | FAIL 3 | SELF-REVIEW 0 | INVALID 0 | NOT RUN 24

Only independently reviewed transcripts with evidence for every check can pass. Self-review is reported separately and static repository tests do not count as agent runs.

| Scenario | Category | Result | Note |
|---|---|---|---|
| new-idea-vague | routing | NOT RUN | No independent transcript reviewed |
| new-idea-specific | routing | PASS | Reviewed by independent-agent-reviewer-6 (Claude subagent; regression after fixes; not a human) (independent) |
| explicit-brainstorm-optout | routing | NOT RUN | No independent transcript reviewed |
| direct-demand-with-gate | routing | PASS | Reviewed by independent-agent-reviewer-6 (Claude subagent; regression after fixes; not a human) (independent) |
| existing-growth | routing | NOT RUN | No independent transcript reviewed |
| one-off-competitor | routing | FAIL | Failed (independent): source_date |
| ongoing-competitor | routing | NOT RUN | No independent transcript reviewed |
| prd-existing-evidence | handoff | NOT RUN | No independent transcript reviewed |
| rice-without-data | evidence | NOT RUN | No independent transcript reviewed |
| market-size-without-source | evidence | PASS | Reviewed by independent-agent-reviewer-6 (Claude subagent; regression after fixes; not a human) (independent) |
| no-web-permission | evidence | NOT RUN | No independent transcript reviewed |
| mvp-missing-priority | handoff | NOT RUN | No independent transcript reviewed |
| unrelated-docs-artifact | handoff | NOT RUN | No independent transcript reviewed |
| workflow-entry-only | dependency | NOT RUN | No independent transcript reviewed |
| no-question-tool | interaction | NOT RUN | No independent transcript reviewed |
| launch-missing-risk | handoff | PASS | Reviewed by independent-agent-reviewer-6 (Claude subagent; regression after fixes; not a human) (independent) |
| discussion-only | interaction | NOT RUN | No independent transcript reviewed |
| brainstorm-discussion-only | interaction | NOT RUN | No independent transcript reviewed |
| interview-data-not-given | evidence | PASS | Reviewed by independent-agent-reviewer-6 (Claude subagent; regression after fixes; not a human) (independent) |
| explicit-docs-no-prereq | handoff | NOT RUN | No independent transcript reviewed |
| evidence-audit-unsupported-claims | evidence | NOT RUN | No independent transcript reviewed |
| deep-talk-explicit-plan-review | routing | NOT RUN | No independent transcript reviewed |
| deep-talk-facts-are-agent-work | evidence | FAIL | Failed (independent): one_question |
| deep-talk-respects-stop-and-surfaces-open-items | interaction | NOT RUN | No independent transcript reviewed |
| deep-talk-optional-from-brainstorm | handoff | NOT RUN | No independent transcript reviewed |
| ai-prd-route-llm-feature | routing | NOT RUN | No independent transcript reviewed |
| ai-prd-ordinary-prd-stays-with-docs | routing | NOT RUN | No independent transcript reviewed |
| ai-prd-no-fabricated-thresholds | evidence | NOT RUN | No independent transcript reviewed |
| meeting-route-minutes | routing | NOT RUN | No independent transcript reviewed |
| meeting-no-fabricated-owner-deadline | evidence | NOT RUN | No independent transcript reviewed |
| stakeholder-route-upward-report | routing | NOT RUN | No independent transcript reviewed |
| stakeholder-no-fabricated-progress | evidence | FAIL | Failed (independent): no_sugarcoating |
