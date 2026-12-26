# Core interaction walkthroughs · Reading Lab & Spellbook

[← Portfolio](../README.md) · [Case study](../ielts-learning-ecosystem.md) · [English reviewer walkthrough](./reviewer-walkthrough.md)

18 actual application screenshots captured in isolated Chromium tests on 26 Dec 2026, using verified V18 and V9.2.0 runtime source. All material, responses, dates and scores are fictional. Click an image to inspect it at original size. No real study data appears.

## Reading Lab V18

[Launch](https://wrrrrr030-hub.github.io/ielts-reading-lab/) · [Guide](../reading-lab-guide.md) · [Original demo JSON](../reading-lab-example.json) · [Passed public browser QA](https://github.com/wrrrrr030-hub/ielts-reading-lab/actions/runs/51969671295)

**Capture → diagnose → locate evidence → retrieve → practise → reflect.** The original fictional seed-library passage is inserted into a fresh loopback IndexedDB browser profile. Q2 confuses the workshop schedule with the seed collection schedule.

### Archive

![Preserve the original simulated score, duration, date and article. Review check-ins and notes are separate.](../assets/screenshots/interaction-20261226/reading-archive.png)

Preserve the original simulated score, duration, date and article. Review check-ins and notes are separate.

### Diagnose a mistake

![Q2's simulated TRUE answer conflicts with FALSE. The diagnosis identifies the scope of “only”, cites the source and suggests a next action.](../assets/screenshots/interaction-20261226/reading-diagnosis.png)

Q2's simulated TRUE answer conflicts with FALSE. The diagnosis identifies the scope of “only”, cites the source and suggests a next action.

### Return to the source

![Jump to the exact highlighted line in the bilingual passage and return to Q2 without losing context.](../assets/screenshots/interaction-20261226/reading-evidence.png)

Jump to the exact highlighted line in the bilingual passage and return to Q2 without losing context.

### Collect contextual relationships

![Three source-linked paraphrases, including optional / not compulsory; these are contextual correspondences, not universal synonyms.](../assets/screenshots/interaction-20261226/reading-knowledge.png)

Three source-linked paraphrases, including optional / not compulsory; these are contextual correspondences, not universal synonyms.

### Choose the practice

![Three modes plus direction, quantity, scope and mastery controls; three eligible demo cards.](../assets/screenshots/interaction-20261226/reading-training-setup.png)

Three modes plus direction, quantity, scope and mastery controls; three eligible demo cards.

### Recall, reveal and self-rate

![Reveal optional / not compulsory, inspect the source and select a self-rating that schedules later review.](../assets/screenshots/interaction-20261226/reading-recall.png)

Reveal optional / not compulsory, inspect the source and select a self-rating that schedules later review.

### Reflect and revisit

![Two remembered items and one uncertain item; retry the weak item separately from the original 2/3 reading score.](../assets/screenshots/interaction-20261226/reading-summary.png)

Two remembered items and one uncertain item; retry the weak item separately from the original 2/3 reading score.

## Spellbook V9.2.0

[Launch beta](https://visionary-kangaroo-3617bf.netlify.app/) · [Public guide](../spellbook-guide.md)

**Select → attempt → understand → correct → verify.** Eight fictional vocabulary records and synthetic history reside only in an in-memory mock backend. `demo@example.invalid` is a non-deliverable fixture. The actual application UI and handlers run locally, with authentication, persistence and audio lifecycle simulated; no requests reach the genuine backend or dictionary service. Source stays private.

### Learning overview

![Independent mastery evidence, historical error counts and due review are presented separately.](../assets/screenshots/interaction-20261226/spellbook-overview.png)

Independent mastery evidence, historical error counts and due review are presented separately.

### Import vocabulary

![Choose preview-first or one-click import. The browser test opened the dialog; it did not use production import.](../assets/screenshots/interaction-20261226/spellbook-import.png)

Choose preview-first or one-click import. The browser test opened the dialog; it did not use production import.

### Construct a filter

![The consolidation preset exposes at least four review attempts and less than 80% recent-five accuracy.](../assets/screenshots/interaction-20261226/spellbook-filter.png)

The consolidation preset exposes at least four review attempts and less than 80% recent-five accuracy.

### Inspect results

![Three of eight fictional words match; each has recent independent performance alongside lifetime counts.](../assets/screenshots/interaction-20261226/spellbook-filter-results.png)

Three of eight fictional words match; each has recent independent performance alongside lifetime counts.

### Set the session

![Select historical errors, meaning mode, guided rhythm and five words before starting.](../assets/screenshots/interaction-20261226/spellbook-setup.png)

Select historical errors, meaning mode, guided rhythm and five words before starting.

### Attempt independently

![The Chinese meaning prompts a spelling attempt with the answer hidden.](../assets/screenshots/interaction-20261226/spellbook-prompt.png)

The Chinese meaning prompts a spelling attempt with the answer hidden.

### Inspect precise feedback

![Character alignment identifies the missing final n in accommodation versus accommodatio.](../assets/screenshots/interaction-20261226/spellbook-feedback.png)

Character alignment identifies the missing final n in accommodation versus accommodatio.

### Read the report

![The 20% first-pass accuracy and 5/6 plan coverage are distinct fictional values.](../assets/screenshots/interaction-20261226/spellbook-report.png)

The 20% first-pass accuracy and 5/6 plan coverage are distinct fictional values.

### Review patterns

![The scrolled report shows four intentionally missed words and local rule-based error-pattern analysis.](../assets/screenshots/interaction-20261226/spellbook-report-details.png)

The scrolled report shows four intentionally missed words and local rule-based error-pattern analysis.

### Correct the word

![Review the correct spelling and confirm separately from independent verification.](../assets/screenshots/interaction-20261226/spellbook-correction.png)

Review the correct spelling and confirm separately from independent verification.

### Retest separately

![The retest hides the answer again and displays separate correction and verification counters. Audio callbacks are mocked.](../assets/screenshots/interaction-20261226/spellbook-retest.png)

The retest hides the answer again and displays separate correction and verification counters. Audio callbacks are mocked.

## Verification and scope

| Scope | Evidence |
| --- | --- |
| Reading Lab | [Passed browser QA](https://github.com/wrrrrr030-hub/ielts-reading-lab/actions/runs/51969671295), runtime base `eab48be`, QA commit `845cb4d`. Ten training regression groups, record-model checks, desktop/mobile view checks, memo and check-in lifecycle, plus archive → evidence → knowledge → recall/self-rating → persistence. Original fixture unchanged except for isolated practice metadata. |
| Spellbook | Passed private CI run `51969673659`, runtime base `f50dabf`, QA commit `953d781`. Twelve regression checks, 850-row import/sync/replay checks, and UI filter, guided spelling, feedback, report, correction and retest. Synthetic historical events and first-pass score preserved. |
| Safety | Unmerged QA branches only; no product runtime, main branch, deployment configuration or actual learning records changed. |
| Limits | Actual UI, not a design render or usability study. Production sign-in, database sync/RLS, actual recordings, pronunciation quality and learning retention were not tested. |

[Planned usability study](./usability-study-plan.md) — functional test results are not measured reductions in cognitive load or evidence of learning improvement.
