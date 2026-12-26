# IELTS Learning Ecosystem

**Vera Wan · Product design / HCI / AI-assisted prototyping**

[← Portfolio](./README.md) · [English reviewer walkthrough](./docs/reviewer-walkthrough.md) · [Design iterations](./docs/design-iterations.md) · [Core interactions](./docs/core-interaction-walkthroughs.md) · [Release evidence](./docs/release-audit-2026-12-26.md)

Four independently deployed learning workspaces, developed around my own IELTS preparation. The goal is not to provide another question bank or an automatic score predictor, but to help learners understand *why* a mistake happened, revisit the evidence, and practise the underlying skill independently.

## Research interests

Cognitive interaction, information architecture and human–AI collaboration: making complex evidence understandable and preserving the learner's agency. These are the design questions investigated through personal-use iteration, not claims of established research results.

## Problem framing

Answer lists, transcripts, feedback and vocabulary often live in separate places. Correcting a question once does not necessarily mean that the learner can explain the mistake or avoid it next time. I treated this as an interaction and information-architecture problem: how can the learner move from raw evidence to a useful next action without losing context?

## Shared interaction model

| Capture | Understand | Practice | Reflect |
| :--- | :--- | :--- | :--- |
| Bring in a completed exercise, essay or word list | Compare the actual response with source evidence | Revisit the relevant expression, structure or spelling pattern | Return to the original record and decide what to work on next |

Each product implements this loop differently. The applications do not automatically share a database, account, or learning records.

## Reading Lab — evidence to active recall

[Live application](https://wrrrrr030-hub.github.io/ielts-reading-lab/) · [Source](https://github.com/wrrrrr030-hub/ielts-reading-lab) · [Guide](./reading-lab-guide.md)

**Problem.** A reading review can turn into a passive collection of translations and isolated words. Learners need to recognise the relationship between a question, its supporting passage and repeated weaknesses.

**Interaction flow.** Import reviewed passage → locate answer evidence in the bilingual reader → connect vocabulary, paraphrases and error tags across articles → select a targeted recall/matching exercise → revisit the article and record review check-ins.

**Core workflow — actual V18 browser evidence**

![Highlighted bilingual passage and return-to-Q2 action](./assets/screenshots/interaction-20261226/reading-evidence.png)

*Keep source evidence visible and preserve the learner's location.*

![Paraphrase recall, answer reveal, source link and three self-ratings](./assets/screenshots/interaction-20261226/reading-recall.png)

*Turn a contextual phrase into practice; self-rating remains separate from reading performance.*

[All seven Reading Lab screens](./docs/core-interaction-walkthroughs.md#reading-lab-v18) · [Passed QA](https://github.com/wrrrrr030-hub/ielts-reading-lab/actions/runs/51969671295) · fictional demo, 26 Dec 2026.

**Design decisions**

- Keep the original passage beside the evidence, rather than separating answers from context.
- Carry the same date and Part scope through the archive, knowledge index and training; the learner decides what to practise.
- Separate subjective recall ratings and review check-ins from original reading scores, so activity is not mistaken for achievement.

**Design trade-off.** Importing structured JSON and maintaining browser-local data gives the learner control, but requires preparation and regular backups. The first-run experience needs a clearly labelled demo.

## Listening Lab — Follow the Flow

[Live application](https://wrrrrr030-hub.github.io/ielts-listening-lab/) · [Source](https://github.com/wrrrrr030-hub/ielts-listening-lab) · [Guide](./listening-lab-guide.md)

[Detailed design case](./docs/case-studies/listening-lab.md) · [Interactive English demo](https://wrrrrr030-hub.github.io/wrrrrr030-hub/#listening) (simulated, no study records)

**Problem.** A correct answer is sometimes expressed through a change in wording or emotional polarity rather than the same keyword. Checking one answer sentence alone can hide how a speaker reaches it.

**Interaction flow.** Import a full transcript archive → inspect ordered segments, information-flow nodes and logic signals → open the question's answer window → compare each option with quoted evidence and distractors → mark the actual error cause → optionally deepen the review and schedule targeted practice.

<img src="./assets/screenshots/listening-evidence-preview-20261226.jpg" alt="Actual Listening Lab V3 import preview with a synthetic transcript archive, question, answer comparison and option-level semantic evidence" width="100%">

*Actual live V3.0 screenshot, 26 Dec 2026. Original fictional community-library example; validated preview only, not saved to a learning record. This is the intake preview, not the subsequent full flow workspace.*

**Core workflow — actual release-test evidence**

<img src="./assets/screenshots/listening-flow-ci-20261221.png" alt="Follow the Flow V3 desktop question page, original answer A versus A and B, transcript evidence and an information-flow node" width="100%">

*21 Dec 2026 · [Release QA run](https://github.com/wrrrrr030-hub/ielts-listening-lab/actions/runs/50773293077) · isolated Chromium browser with a synthetic question (not a real exam or learner record). The learner sees the answer and transcript in context; optional deep review is available at the upper right.*

<table>
<tr><td width="34%"><img src="./assets/screenshots/listening-flow-mobile-ci-20261221.png" alt="Mobile answer window and semantic match showing less nervous versus more confident"></td><td><strong>Responsive information priority</strong><p>The mobile layout places question links, answer evidence and semantic comparison in reading order. The example links “less nervous” to “more confident” instead of relying on identical words. The screenshot verifies the interface state, not listening ability.</p></td></tr>
</table>

**Design decisions**

- Preserve the complete transcript and its ordered segments once, rather than duplicating disconnected excerpts.
- Connect each option to traceable source text; an AI suggestion remains a suggestion until the learner evaluates it.
- Replace a mandatory five-step form with a flow-first view and one-click error marking; optional deep review retains the longer path for questions that need it.

**Design trade-off.** Quote consistency can be checked against the supplied transcript, but neither transcript quality nor real listening comprehension can be inferred from a generated JSON file. Real audio must be checked at its source.

## Writing Lab — feedback into reusable knowledge

[Live application](https://wrrrrr030-hub.github.io/ielts-writing-lab/) · [Source](https://github.com/wrrrrr030-hub/ielts-writing-lab) · [Quick start](https://github.com/wrrrrr030-hub/ielts-writing-lab#quick-start--快速上手)

[Detailed design case](./docs/case-studies/writing-lab.md) · [Interactive English demo](https://wrrrrr030-hub.github.io/wrrrrr030-hub/#writing) (simulated, no study records)

**Problem.** An improved sample essay may address the immediate task without helping the writer choose structures and comparison logic for a different chart.

**Interaction flow.** Import or enter the independent essay and target versions → compare changes and source evidence → connect useful expressions with chart type, writing intent and knowledge sources → save selected knowledge → independently rewrite → review prior feedback.

<img src="./assets/screenshots/writing-review-preview-20261226.jpg" alt="Actual Writing Lab review import preview displaying independent original and two illustrative target versions" width="100%">

*Actual live Writing Lab screenshot, 26 Dec 2026. A short fictional chart example, with illustrative target fields rather than assessed IELTS bands; preview only, no essay was saved.*

**Core workflow — actual release-test evidence**

<img src="./assets/screenshots/writing-comparison-ci-20261221.png" alt="Side-by-side original essay and self revision, changes and associated knowledge panels" width="100%">

*21 Dec 2026 · [Release browser CI](https://github.com/wrrrrr030-hub/ielts-writing-lab/actions/runs/50731877455) · synthetic software test of original/revision comparison; numbers and band-target controls are fixtures, not official scores.*

<img src="./assets/screenshots/writing-library-ci-20261221.png" alt="Resource Library 4.1 showing purpose-based categories, filtered results and selected knowledge detail" width="100%">

*Same release browser CI · synthetic corpus. Three panels preserve category context, result list and selected knowledge detail, including conditions of use.*

**Design decisions**

- Preserve the independent original and distinguish it from suggested versions and subsequent rewrites.
- Organise Resource Library 4.1 by writing function, chart type and paragraph needs, so the learner can retrieve an expression for a specific purpose rather than memorise an undifferentiated list.
- Keep review evidence and knowledge references separate from AI band estimates; the learner controls what is applied to a draft.

**Design trade-off.** A rich library offers precise retrieval, but needs filtering, compact layouts and source verification. PDF extraction and AI feedback can be incomplete, so neither is treated as automatically authoritative.

## Spellbook — mistakes into independent mastery

[Live beta](https://visionary-kangaroo-3617bf.netlify.app/) · [Public guide](./spellbook-guide.md)

**Problem.** Counting lifetime errors alone can prioritise old, frequently practised words over new or recently fragile ones. Immediate correction also does not prove independent recall.

**Interaction flow.** Import vocabulary or genuine spelling events → select a practice scope → submit a spelling attempt → inspect letter-level differences and error patterns → correct and retest → use independent attempts and recent accuracy to decide what needs practice.

<img src="./assets/screenshots/spellbook-entry-20261226.jpg" alt="Actual Spellbook V9.2.0 signed-out entry screen with account-based vocabulary access" width="100%">

*Actual deployed V9.2.0 sign-in screen, 26 Dec 2026; no user account information. The source repository remains private.*

**Core workflow — actual V9.2.0 browser evidence**

![Vocabulary filter results separate recent accuracy and lifetime mistakes](./assets/screenshots/interaction-20261226/spellbook-filter-results.png)

*Recent-performance criteria remain visible, and historical counts are retained.*

![Letter-level feedback reveals the missing n](./assets/screenshots/interaction-20261226/spellbook-feedback.png)

*Make the error concrete and actionable.*

![Separate retest state with correction and verification progress](./assets/screenshots/interaction-20261226/spellbook-retest.png)

[All eleven Spellbook screens](./docs/core-interaction-walkthroughs.md#spellbook-v920) · passed private CI, 26 Dec 2026. Synthetic vocabulary and mock authentication, backend and audio lifecycle; real cloud sync and pronunciation not tested.

**Design decisions**

- Make mistakes concrete by aligning characters, rather than showing only a red incorrect status.
- Separate correction from independent retesting, and distinguish cumulative history from recent performance and learning stage.
- Retain account-based cloud records for cross-device access, while keeping the source private. Show transparent scope and filtering choices; account-specific records are never used in public demos.

**Design trade-off.** Cloud persistence provides continuity but introduces authentication, network and pronunciation-quality dependencies. Technical readiness and actual learning outcomes need separate validation.

## Design process and evaluation

[Version-by-version design decisions, change evidence and trade-offs](./docs/design-iterations.md) · [Exploratory usability study protocol](./docs/usability-study-plan.md) (planned, not yet conducted).

## My role and evaluation approach

- **My design contribution:** problem definition based on personal learning workflows, information architecture, interaction rules, visual direction, requirements, iterative product feedback and prioritisation.
- **AI-assisted implementation:** I define requirements, interaction states, information structure, behaviour and release priorities; I use AI-assisted prototyping, code generation and debugging, then review behaviour and iterate. GitHub commits and CI provide technical traceability, not a claim that I manually wrote all code.
- **What I want to investigate next:** how progressive disclosure, evidence traceability and choice of review depth affect task completion, cognitive effort and independent learning.
- **Evidence of iteration:** [Reading check-ins](https://github.com/wrrrrr030-hub/ielts-reading-lab/commit/eab48be52461b9f70e23e8f8a7db3664499c7c39), [Listening flow-first release](https://github.com/wrrrrr030-hub/ielts-listening-lab/commit/fa1da0fa85622d12efc8df09a18e4c764d58ced4), [Writing Library 4.1 navigation](https://github.com/wrrrrr030-hub/ielts-writing-lab/commit/87e3132c37961a707caf2d1dfe2555dd8a20a51e).
- **Validation boundary:** personal-use iteration, source/CI/deployment evidence and inspected interface states are documented. Formal comparative usability research, independent user outcomes and causal IELTS-score improvement have not been established here. Future evaluation should measure task completion, time to finding evidence, usability issues and independent delayed recall with consenting learners.

The public repositories contain source and original demonstration material; private study records, credentials and database configuration are not part of this case study. The four cover images on the portfolio homepage remain illustrative launch artwork, distinct from the real UI screenshots above.
