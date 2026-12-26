# Writing Lab — Feedback into reusable knowledge

**Vera Wan · Product & interaction design · Personal-learning project**

[IELTS Learning Ecosystem](../../ielts-learning-ecosystem.md) · [English interactive walkthrough](https://wrrrrr030-hub.github.io/wrrrrr030-hub/#writing) · [Live product](https://wrrrrr030-hub.github.io/ielts-writing-lab/) · [Source & quick start](https://github.com/wrrrrr030-hub/ielts-writing-lab#quick-start--快速上手)

> **Design question:** How might feedback from one Academic Task 1 draft become knowledge that a learner can retrieve, evaluate and independently apply to a different chart?

I designed the writing-review workflow, information architecture, knowledge organisation and interaction requirements based on my own IELTS learning. I used AI-assisted implementation, debugging and iterative feedback. This case is a retrospective supported by actual repository changes and isolated product screenshots, not a fabricated external research process.

![Actual Writing Lab three-panel resource library with categories, results and selected detail](../../assets/screenshots/writing-library-ci-20261221.png)

*Resource Library 4.1, actual browser-test capture with fictional corpus, 21 Dec 2026. [Passed release browser CI](https://github.com/wrrrrr030-hub/ielts-writing-lab/actions/runs/50731877455).*

## 1 · Discovery and framing

An improved model essay may be useful for a particular chart but may not support a future independent draft. In my own preparation I struggled to choose the right comparison and trend logic and retrieve relevant phrases at the moment of writing. A large list of memorised expressions did not explain when a phrase was appropriate. Crowded interfaces also interrupted the transition between finding an expression and inspecting its context.

I reframed the problem as contextual retrieval and transfer rather than collecting more phrases or predicting a higher band.

| Learner need | Design requirement |
| --- | --- |
| Understand what changed between drafts | Keep original, suggestions and independent revisions distinguishable; expose a specific change and rationale. |
| Retrieve an applicable expression | Organise by writing purpose and chart context, not solely by words or source documents. |
| Retain usable knowledge | Keep meaning, source, conditions and cautions accessible; let the learner select what to keep. |
| Practise independently | Preserve the original and make a separate rewrite, not an automatic replacement. |

**Intended users:** IELTS Academic Task 1 learners with a chart, draft and feedback who need structured review and knowledge retrieval. The application is not an official IELTS marking service; generated band estimates and extracted material require verification.

## 2 · Explore the interaction structure

The following diagrams are retrospective design models, not original dated wireframes or measured comparisons.

```mermaid
flowchart LR
    A[Draft] --> B[Feedback or suggested essay]
    B --> C[Collect phrases]
    C --> D[Search notes later]
```

A linear list of corrections is straightforward, but it disconnects the expression from its chart-specific purpose. I chose to keep review and retrieval connected instead.

```mermaid
flowchart TD
    A[Independent original] --> B[Compare suggested or revised versions]
    B --> C[Inspect change and source evidence]
    C --> D[Retrieve by chart and writing function]
    D --> E[Check condition and keep knowledge]
    E --> F[Independent rewrite]
    F --> B
```

| Direction | Benefit | Trade-off |
| --- | --- | --- |
| One long notebook or correction list | Simple collection and browsing | Context gets lost as entries grow |
| Separate search-only library | Compact, familiar search | Weak support for deciding which wording fits this chart |
| **Three-panel contextual library with connected review (implemented)** | Category, result and selected context stay visible | Three panels demand careful spacing and compact mobile navigation |

## 3 · Information architecture

| Layer | Information | Relationship |
| --- | --- | --- |
| Archive | Chart, title, original draft, historical review | Stable source of the learning record |
| Review workspace | Original, suggested version, independent revision, evidence/change | Versions remain separate |
| Knowledge notebook | Expressions, organised purpose, source, mastery/recall status | Select useful knowledge without duplicating the draft |
| Resource Library | Chart guide, scoring expressions, personal corpus, search and pending material | Retrieve by context and inspect applicability |
| Reflection | Later self-written text, review of prior feedback | Revisit evidence without treating a suggested band as achieved |

## 4 · Core interactions and visual decisions

### A — compare versions without overwriting the source

![Actual live review preview with independent original and illustrative target versions](../../assets/screenshots/writing-review-preview-20261226.jpg)

*26 Dec 2026: actual live import preview with original fictional material, no study record saved; target fields are illustrative, not official assessed scores.*

![Original and independent revision comparison from actual Writing Lab browser test](../../assets/screenshots/writing-comparison-ci-20261221.png)

*The implemented review workspace makes the original and subsequent versions inspectable. Synthetic browser-test data, 21 Dec 2026.*

The improvement is not simply “a better phrase”. The review interaction links a replacement to the excerpt and the reason/condition. This distinction matters: a stylistic suggestion is not necessarily an error.

### B — from crowded collection to contextual retrieval

![Actual V1.5.1 three-column notebook showing category selection, item list and detail](../../assets/screenshots/writing-notebook-ci-20261221.png)

*Actual browser-test notebook state. The three-column layout preserves category and result context while showing selected detail.*

V1.5.0 compacted the collection and introduced purpose organisation and recall-oriented functions. After feedback on layout and density, V1.5.1 separated categories, results and detail. I extended that approach in Resource Library 4.1 with scoped navigation for chart guidance, expressions and personal corpus. This keeps source and conditions available rather than showing every field in the results list.

The trade-off is horizontal space. The real product adapts the workspace for smaller screens; the English demonstration uses stacked panels on mobile. No accessibility-compliance or measured usability claim is being made.

### C — apply a pattern, not an answer

[**Try the English guided interaction**](https://wrrrrr030-hub.github.io/wrrrrr030-hub/#writing). Inspect the original and suggestion, find the relevant percentage-point expression, examine its condition, keep it in the temporary notebook, and write a new independent version. The example is based on the [synthetic software-test fixture](https://github.com/wrrrrr030-hub/ielts-writing-lab/blob/752657097a473be5726421be085fd6b3293abccf/resources/examples/demo-review.json): a change from 19% to 6% is 13 percentage points. Additional search entries are original teaching examples for this simulation.

The demo deliberately excludes AI scoring and persistent storage. The full product retains its bilingual review system, imports, corpus, backup and existing study data; the simulation neither reads nor writes them.

## 5 · Iteration and traceability

| Source change | Design decision | Evidence of implementation |
| --- | --- | --- |
| [V1.5.0 compact notebook](https://github.com/wrrrrr030-hub/ielts-writing-lab/commit/ebf1e8c0dbb5c9521213d3db376cd7c4cc0cd9df) | Purpose-based organisation and recall | Notebook and compact entry list |
| [V1.5.1 three columns](https://github.com/wrrrrr030-hub/ielts-writing-lab/commit/05424ba59f51d57ab837298297255c3855fc2964) | Retain selection context, respond to density feedback | Category / list / detail |
| [Review Workspace 2.0](https://github.com/wrrrrr030-hub/ielts-writing-lab/commit/b7871e8842bdb20200298e606d55b203d4435e93) | Distinguish originals, suggestions and revisions | Version comparison and associations |
| [Library 4.1 navigation](https://github.com/wrrrrr030-hub/ielts-writing-lab/commit/87e3132c37961a707caf2d1dfe2555dd8a20a51e) | Scope retrieval with clear information categories | Chart guide, search and corpus navigation |

## 6 · Evaluation and future work

**Technical evidence:** [release CI](https://github.com/wrrrrr030-hub/ielts-writing-lab/actions/runs/50731877455) covers implemented review/knowledge workflows using fictional materials. [Release audit](../release-audit-2026-12-26.md) documents inspected versions. It does not demonstrate a band increase or successful learning transfer.

**Proposed formative evaluation:** give consenting learners a fictional chart, an independent draft and a synthetic corpus. Ask them to retrieve an expression, explain its conditions, and adapt it to a new sentence without overwriting the draft. Record completion, search detours, incorrect applicability judgments, and preservation of the original. Delayed transfer to another chart is a separate future study. [Usability protocol](../usability-study-plan.md).

**Limitations:** the quality of AI feedback, chart extraction and imported PDF material varies. A larger corpus can increase retrieval complexity; direct links from feedback may over-narrow the learner's search. Further work should test whether purpose-based filtering and the visible applicability conditions provide the right balance of guidance and freedom.

[Back to ecosystem](../../ielts-learning-ecosystem.md) · [Explore Listening Lab](./listening-lab.md)
