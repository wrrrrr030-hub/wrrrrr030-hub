# IELTS Learning Ecosystem

**Vera Wan · Product design / HCI / AI-assisted prototyping**

[← Portfolio](./README.md) · [Verified release snapshot](./docs/release-audit-2026-12-26.md)

Four independently deployed learning workspaces, developed around my own IELTS preparation. The goal is not to provide another question bank or an automatic score predictor, but to help learners understand *why* a mistake happened, revisit the evidence, and practise the underlying skill independently.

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

<img src="./assets/screenshots/reading-training-20261226.jpg" alt="Actual Reading Lab V18 training workspace with three modes and scope, direction and mastery controls" width="100%">

*Actual live V18 screenshot, 26 Dec 2026; empty learning-record state. The disabled start button correctly reflects the absence of eligible practice material.*

**Design decisions**

- Keep the original passage beside the evidence, rather than separating answers from context.
- Carry the same date and Part scope through the archive, knowledge index and training; the learner decides what to practise.
- Separate subjective recall ratings and review check-ins from original reading scores, so activity is not mistaken for achievement.

**Design trade-off.** Importing structured JSON and maintaining browser-local data gives the learner control, but requires preparation and regular backups. The first-run experience needs a clearly labelled demo.

## Listening Lab — Follow the Flow

[Live application](https://wrrrrr030-hub.github.io/ielts-listening-lab/) · [Source](https://github.com/wrrrrr030-hub/ielts-listening-lab) · [Guide](./listening-lab-guide.md)

**Problem.** A correct answer is sometimes expressed through a change in wording or emotional polarity rather than the same keyword. Checking one answer sentence alone can hide how a speaker reaches it.

**Interaction flow.** Import a full transcript archive → inspect ordered segments, information-flow nodes and logic signals → open the question's answer window → compare each option with quoted evidence and distractors → mark the actual error cause → optionally deepen the review and schedule targeted practice.

<img src="./assets/screenshots/listening-evidence-preview-20261226.jpg" alt="Actual Listening Lab V3 import preview with a synthetic transcript archive, question, answer comparison and option-level semantic evidence" width="100%">

*Actual live V3.0 screenshot, 26 Dec 2026. Original fictional community-library example; validated preview only, not saved to a learning record. This is the intake preview, not the subsequent full flow workspace.*

**Design decisions**

- Preserve the complete transcript and its ordered segments once, rather than duplicating disconnected excerpts.
- Connect each option to traceable source text; an AI suggestion remains a suggestion until the learner evaluates it.
- Replace a mandatory five-step form with a flow-first view and one-click error marking; optional deep review retains the longer path for questions that need it.

**Design trade-off.** Quote consistency can be checked against the supplied transcript, but neither transcript quality nor real listening comprehension can be inferred from a generated JSON file. Real audio must be checked at its source.

## Writing Lab — feedback into reusable knowledge

[Live application](https://wrrrrr030-hub.github.io/ielts-writing-lab/) · [Source](https://github.com/wrrrrr030-hub/ielts-writing-lab) · [Quick start](https://github.com/wrrrrr030-hub/ielts-writing-lab#quick-start--快速上手)

**Problem.** An improved sample essay may address the immediate task without helping the writer choose structures and comparison logic for a different chart.

**Interaction flow.** Import or enter the independent essay and target versions → compare changes and source evidence → connect useful expressions with chart type, writing intent and knowledge sources → save selected knowledge → independently rewrite → review prior feedback.

<img src="./assets/screenshots/writing-review-preview-20261226.jpg" alt="Actual Writing Lab review import preview displaying independent original and two illustrative target versions" width="100%">

*Actual live Writing Lab screenshot, 26 Dec 2026. A short fictional chart example, with illustrative target fields rather than assessed IELTS bands; preview only, no essay was saved.*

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

<table>
<tr><td width="50%"><img src="./assets/spellbook/answer.jpg" alt="Historical spelling feedback comparing correct and entered spelling"></td><td width="50%"><img src="./assets/spellbook/retest.jpg" alt="Historical delayed retest interface"></td></tr>
<tr><td>Letter-level feedback</td><td>Delayed independent retest</td></tr>
</table>

*Earlier real product screenshots from the public V8.8.3 walkthrough, with simulated learning data; not screenshots of the V9.2.0 signed-in interface.*

**Design decisions**

- Make mistakes concrete by aligning characters, rather than showing only a red incorrect status.
- Separate correction from independent retesting, and distinguish cumulative history from recent performance and learning stage.
- Retain account-based cloud records for cross-device access, while keeping the source private. Show transparent scope and filtering choices; account-specific records are never used in public demos.

**Design trade-off.** Cloud persistence provides continuity but introduces authentication, network and pronunciation-quality dependencies. Technical readiness and actual learning outcomes need separate validation.

## My role and evaluation approach

- **My design contribution:** problem definition based on personal learning workflows, information architecture, interaction rules, visual direction, requirements, iterative product feedback and prioritisation.
- **AI-assisted implementation:** code and documentation were developed with AI support; I direct the product decisions and review the behaviour. This portfolio does not present every implementation detail as manually authored.
- **Evidence of iteration:** [Reading check-ins](https://github.com/wrrrrr030-hub/ielts-reading-lab/commit/eab48be52461b9f70e23e8f8a7db3664499c7c39), [Listening flow-first release](https://github.com/wrrrrr030-hub/ielts-listening-lab/commit/fa1da0fa85622d12efc8df09a18e4c764d58ced4), [Writing Library 4.1 navigation](https://github.com/wrrrrr030-hub/ielts-writing-lab/commit/87e3132c37961a707caf2d1dfe2555dd8a20a51e).
- **Validation boundary:** personal-use iteration, source/CI/deployment evidence and inspected interface states are documented. Formal comparative usability research, independent user outcomes and causal IELTS-score improvement have not been established here. Future evaluation should measure task completion, time to finding evidence, usability issues and independent delayed recall with consenting learners.

The public repositories contain source and original demonstration material; private study records, credentials and database configuration are not part of this case study. The four cover images on the portfolio homepage remain illustrative launch artwork, distinct from the real UI screenshots above.
