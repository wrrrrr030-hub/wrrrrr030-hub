# Exploratory usability study plan

[← Design case study](../ielts-learning-ecosystem.md) · [Reviewer walkthrough](./reviewer-walkthrough.md)

**Status: proposed, not conducted.** No participants, task times, completion rates, usability scores or learning outcomes are being reported. This is a formative plan for finding problems and prioritising design changes, not a study of IELTS score gains.

## Research questions

1. Can a learner find and explain evidence in a listening question without following unnecessary mandatory steps?
2. Can a learner select a writing expression for the right chart purpose, checking its conditions of use?
3. Can a learner distinguish immediate correction, recent independent performance and lifetime errors?
4. Can a new reviewer understand the four tools without first generating an AI JSON file?

## Participants and procedure

- Recruit 3–5 consenting adult IELTS learners for exploratory, moderated sessions (about 20–30 minutes each). Record prior familiarity only in broad categories; participation is voluntary and not tied to grades.
- Give a short introduction and seek permission before recording or quoting. Use original synthetic fixtures, a separate clean test browser profile, and a dedicated synthetic account only if testing Spellbook; never import into real learning profiles.
- Use a consistent start state and scripts. Ask participants to think aloud. Explain that this evaluates the interface, not their ability. Do not provide hints unless needed; record assistance.
- For an optional before/after Listening comparison, use safely isolated version snapshots and equivalent original tasks. Counterbalance order and note practice effects; do not assume a causal result from a small sample.

| Task | Starting state | Success marker |
| --- | --- | --- |
| Find listening evidence | Synthetic transcript archive with a wrong option | Locates the supporting phrase, explains its relation to the option, distinguishes AI suggestion from own cause |
| Retrieve writing knowledge | Synthetic writing library, chart prompt and original draft | Locates a relevant expression, states condition of use, keeps original intact |
| Choose reading practice | Original reviewed passage in clean profile | Selects a scoped practice mode and describes its purpose |
| Select spelling practice | Synthetic older and newly practised words in test account | Identifies a suitable recent/independent-review filter and distinguishes correction from retest |

If only the browser walkthrough is used, evaluate understanding of the documented flow rather than claiming live task completion.

## Record sheet

Use participant pseudonyms locally; do not commit raw data, identities, account credentials, private transcripts or recordings to GitHub. Record, with consent:

| Participant code | Task | Outcome (unassisted / assisted / not completed) | Time | Detours / errors | Observed issue | Severity |
| --- | --- | --- | --- | --- | --- | --- |
| — | — | — | — | — | — | — |

After each task ask: “What did you expect to happen?”, “How confident are you in the selected evidence?”, and “What was hardest to understand?” Optionally ask for a 1–7 task-ease rating using the same scale for each task.

## Analysis and next iteration

- Report observed counts and denominators, task boundaries, and missing data; use median/range for times when useful. Separate observation from participant statement, interpretation and design proposal.
- Group usability issues by navigation, evidence comprehension, feedback, wording, trust, and accessibility. Prioritise issues that block completion before convenience.
- Run a keyboard-only walkthrough (focus, tab order, Enter/Escape), contrast/readability checks in both themes, viewport checks and text zoom. Record actual observed issues; no compliance claim without testing.
- Delayed recall should be evaluated separately with an ethically appropriate follow-up, equivalent materials and consent. Do not infer learning efficacy from one immediate interaction.
- Publish only anonymised aggregated findings and permitted quotes/screenshots after conducting the study. Retain raw records privately only as long as needed and allow withdrawal as agreed.

## Technical versus human evidence

Existing automated CI checks validate behaviour, synthetic data safety and browser layouts. They do not establish user satisfaction, cognitive load, usability scores or learning gains. This plan is the next step, not a retrospective invention of research results.
