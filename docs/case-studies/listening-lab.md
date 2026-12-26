# Listening Lab — Follow the Flow

**Vera Wan · Product & interaction design · Personal-learning project**

[IELTS Learning Ecosystem](../../ielts-learning-ecosystem.md) · [English interactive walkthrough](https://wrrrrr030-hub.github.io/wrrrrr030-hub/#listening) · [Live product](https://wrrrrr030-hub.github.io/ielts-listening-lab/) · [Source](https://github.com/wrrrrr030-hub/ielts-listening-lab) · [Learner guide](../../listening-lab-guide.md)

> **Design question:** How might a learner move from a missed answer to a defensible explanation and a next practice action without losing the speaker's information flow?

A self-initiated application developed through my own IELTS preparation. I defined the problem, interaction requirements, information architecture, visual direction and release priorities, and used AI-assisted prototyping and implementation. The retrospective below connects those decisions to actual version changes and screenshots; no external usability study has yet been conducted.

![V3 Follow the Flow desktop workspace, with question, information-flow node, original and reference answers, and option evidence](../../assets/screenshots/listening-flow-ci-20261221.png)

*Actual V3.0 application interface in isolated release-test Chromium, 21 Dec 2026, synthetic records. [Passed release CI](https://github.com/wrrrrr030-hub/ielts-listening-lab/actions/runs/50773293077).*

## 1 · Discovery and framing

When reviewing my own practice, I found that checking a correct answer did not explain the discrepancy between my original response and the speaker's meaning. A keyword match could miss a semantic relationship; a question-centric excerpt could also hide the contrast signal or earlier context that makes the response understandable. In earlier iterations, completing several mandatory review steps made it difficult to focus directly on the evidence I needed.

Rather than frame this as “automatically find my mistake”, I separated three activities:

| Learner need | Design requirement |
| --- | --- |
| Locate relevant evidence without losing context | Keep the full transcript and ordered segments; link questions and options to the source. |
| Understand why a differently worded answer is supported | Reveal both the option text and its source phrase, with an explicit relationship and logical signal. |
| Decide what to practise | Keep the suggestion distinguishable from the learner's self-selected error cause; keep deeper review optional. |

**Intended users:** IELTS learners who already have a transcript and completed questions and want a structured post-task review. It is not a listening exam player, automated diagnostic authority or replacement for licensed original audio.

## 2 · Develop and compare alternatives

These diagrams reconstruct the earlier and current interaction models from source and version history, not historical wireframes or experimental results.

### Earlier V2 model

```mermaid
flowchart LR
    A[Question review] --> B[Attribution]
    B --> C[Focused listening]
    C --> D[Decomposition]
    D --> E[Shadowing]
    E --> F[Consolidation]
```

The step-by-step sequence provided instructional guidance, but made quick evidence inspection dependent on an ordered form. It also required additional candidate confirmation. I considered reducing the approach to a simple answer-key card, but that would remove context and make nuanced paraphrases harder to investigate.

### V3 model — evidence as the main workspace

```mermaid
flowchart TD
    A[Full transcript archive] --> B[Information flow and ordered segments]
    B --> C[Question answer window]
    C --> D[Option-level evidence]
    D --> E[Choose actual error cause]
    E --> F[Targeted next practice]
    D --> G[Optional deeper review]
    G --> E
```

| Design direction | Benefit | Trade-off |
| --- | --- | --- |
| Guided sequential form | Scaffolds a comprehensive review | Mandatory steps can slow down straightforward checks |
| Answer-key card | Fast to scan | Insufficient source and contrast context |
| **Flow-first workspace (implemented)** | Traceable evidence with optional depth | Dense information requires hierarchy, highlighting and responsive layout |

The design moved from the first model toward the third. This was a personal-use design hypothesis; I have not measured time savings or cognitive load.

## 3 · Information architecture and interaction design

| Layer | Information | Relationship |
| --- | --- | --- |
| Archive | Full transcript, ordered segments, information-flow nodes | One source can support multiple questions |
| Question | Stem, original answer, reference answer, answer window | Preserve original attempt |
| Evidence | Option, quoted source, semantic match, logic signal, uncertainty | Link to supplied source rather than rely on keyword overlap |
| Reflection | Self-selected error cause, optional deeper review | Learner controls interpretation and next action |

### Core interaction A — import and inspect

![Actual import preview showing synthetic archive, question, original and reference answer, and semantic evidence](../../assets/screenshots/listening-evidence-preview-20261226.jpg)

*Actual live V3.0 intake preview, 26 Dec 2026. Original fictional community-library programme, validated but not saved. Import review is distinct from the full workspace.*

Import a structured archive generated outside the app, inspect its source and semantic relationships, then move into the full flow. The interface does not claim that every imported interpretation is correct.

### Core interaction B — follow the information flow

![Actual mobile Follow the Flow answer window and matching evidence](../../assets/screenshots/listening-flow-mobile-ci-20261221.png)

*Mobile release-test capture, synthetic example. Mobile prioritises answer comparison and the evidence; it does not prove listening proficiency.*

In the actual QA example, “less nervous” corresponds to “more confident”. In the separate original demo, “remain for afternoon activities” corresponds to “stay for the afternoon workshops”. Different wording can express the same outcome. The transcript remains inspectable, and contrast signals are highlighted in situ.

### Core interaction C — diagnose and choose depth

The original response is kept visible even after an error cause is selected. A suggestion can help orient the learner but is not the learner's judgment. I retained an optional deeper review rather than discarding the earlier scaffolding.

[**Try the English guided interaction**](https://wrrrrr030-hub.github.io/wrrrrr030-hub/#listening): select option B and inspect its evidence; choose an error cause, inspect the next action, and optionally write a reflection. The simulation uses the [original synthetic archive](../../listening-lab-example-v2.json) as its content, with simplified interface states; it is not a translation or replacement of the live application. It has no account, persistent data, audio or external AI calls.

## 4 · Iteration and traceability

| Source change | Design decision | Evidence of implementation |
| --- | --- | --- |
| [Optional five-step review](https://github.com/wrrrrr030-hub/ielts-listening-lab/commit/9bf43dc777955db1605e174cd9a8e582519cb285) | Remove mandatory progression while retaining depth | Optional rather than default review |
| [Complete option evidence](https://github.com/wrrrrr030-hub/ielts-listening-lab/commit/770499a0702627ea691996ae7c6598a035092bea) | Make correct and distractor reasoning inspectable | Option-level source comparison |
| [Logic-signal highlighting](https://github.com/wrrrrr030-hub/ielts-listening-lab/commit/e6fea516a31578c3d117a7469c08739a71098193) | Surface structure in context | Signal highlighted against source |
| [V3 flow-first release](https://github.com/wrrrrr030-hub/ielts-listening-lab/commit/fa1da0fa85622d12efc8df09a18e4c764d58ced4) | Integrate complete archive, question linkage and optional depth | Implemented live application and release CI |

## 5 · Evaluation and next iteration

**Technical evidence:** [actual release browser CI](https://github.com/wrrrrr030-hub/ielts-listening-lab/actions/runs/50773293077) and the screenshots above support the implemented workflow. They establish software behaviour with synthetic test data, not learning efficacy. [Release audit](../release-audit-2026-12-26.md) documents inspected versions.

**Proposed formative study:** recruit consenting adult IELTS learners, use equivalent original synthetic tasks in isolated browser profiles, and ask each participant to locate the missed option, explain the paraphrase, and select an error cause. Record completion (unassisted/assisted/not completed), detours, explanation accuracy and observed uncertainties. Counterbalance a safely isolated earlier workflow comparison if feasible. [Study protocol](../usability-study-plan.md).

**Limitations:** imported transcript/AI evidence can be wrong; semantic relation alone cannot establish listening ability. The interface should distinguish source text, imported interpretation and personal judgment more consistently. I want to test whether the evidence-first layout reduces unnecessary navigation **without** increasing overreliance on AI suggestions.

[Back to ecosystem](../../ielts-learning-ecosystem.md) · [Explore Writing Lab](./writing-lab.md)
