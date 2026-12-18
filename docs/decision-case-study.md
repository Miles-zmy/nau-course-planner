# Decision Case Study: Stopping a Feature Before Building It

## Context

NAU Course Planner already answered one question: *"Which courses can I take
next?"* The proposed next feature was a **graduation-risk detector**:
students would enter completed courses and a target graduation semester, and
the tool would compute, for each remaining required course, how many
semesters it could be postponed before the target became unreachable
(forced-postponement simulation over the prerequisite graph, under an
optimistic best-case model).

Estimated cost: **32 hours** total, including data audits, algorithm,
tests, and UI integration. The project had zero users and no distribution
channel, so the key risk was not engineering feasibility — it was whether
the demand justified the investment.

## Pre-registered decision rule

Before any development, a public demand-evidence audit was designed with
thresholds frozen in advance:

- **Strong evidence** had to satisfy all five conditions: a real personal
  case, a concrete course decision (postpone / skip / fail / withdraw), an
  explicit graduation-delay consequence, a prerequisite-dependency
  mechanism, and direct product fit. The student's CS major had to be
  explicit. Only public content from the previous 24 months counted; weak
  evidence could not be converted into strong evidence.
- **Full build (32h):** at least 3 independent NAU CS strong-evidence cases
  and at least 5 NAU cases in total.
- **Minimal build (26h):** at least 2 NAU CS cases, or 1 NAU CS case plus
  at least 3 NAU cases and at least 3 comparable cases from other schools.
- **Pause (2h):** anything else.

The thresholds were explicitly *not* adjustable after seeing the results.

## Audit result

Four candidate cases were found. Three were weak evidence (for example, a
student who skipped a prerequisite and worried about keeping up, without
mentioning graduation timing; a student who failed calculus and dropped two
dependent courses, without stating a graduation consequence). One was
excluded (a credit-count problem with no prerequisite dependency).

| Metric | Result |
|---|---:|
| NAU CS strong evidence (A) | 0 |
| NAU other/unknown-major strong evidence (B) | 0 |
| Other-school CS strong evidence (C) | 0 |
| Weak / excluded candidates | 3 / 1 |

## Decision

**Pause.** The project entered maintenance-only status: the existing site
and 31 course pages stay online, the graduation-risk feature is frozen, and
the decision released ~30 hours of previously allocated development time
before implementation began.

Restart condition: new, verifiable public strong evidence appears naturally
and, merged with the rolling 24-month window, meets the original threshold.
No periodic re-searching, no lowered bar.

The audit found insufficient qualifying public evidence to justify further
development under the predefined investment criteria. This does not
establish that student demand is absent.

## Limitations of the audit

- Public evidence is incomplete: relevant discussion may happen in private
  or offline channels. "Insufficient public evidence to justify investment"
  is not the same claim as "the demand does not exist."
- The audit was executed with web search plus read-only in-site search of
  the NAU subreddit; its coverage equivalence to a fully manual protocol was
  not independently verified.
- Even a passing audit would not have solved distribution: the project has
  no existing users or channel, and demand validation and acquisition
  validation are separate conditions.

## What this demonstrates

- Defining a falsifiable investment gate *before* building, with evidence
  standards strict enough to fail.
- Distinguishing adjacent pain ("prerequisites affect my plan") from the
  specific product claim ("students need to judge postponement against a
  graduation target").
- Treating sunk cost (31 existing course pages) as irrelevant to the next
  investment decision.
- Documenting limitations honestly instead of converting a zero-user
  project into a success story.
