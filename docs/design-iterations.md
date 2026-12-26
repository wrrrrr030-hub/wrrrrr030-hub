# Design iterations · evidence to agency

[← Case study](../ielts-learning-ecosystem.md) · [Reviewer walkthrough](./reviewer-walkthrough.md)

These retrospective design cases are grounded in personal-use feedback, dated repository changes and synthetic browser-test captures. They explain reasoning and resulting interfaces, not completed external user research. Hypotheses below remain to be tested.

## Listening Lab — from a required process to a flexible evidence space

[Full design case and alternatives](./case-studies/listening-lab.md) · [Hands-on English interaction](https://wrrrrr030-hub.github.io/wrrrrr030-hub/#listening)

**Observation from personal use:** a review workflow that asks for multiple structured steps before moving on can be cumbersome when the real difficulty is identifying a semantic relationship in the transcript. A suggested cause is not necessarily the learner's actual mistake.

| Earlier V2 interaction | V3 design response |
| --- | --- |
| Attribution → focused listening → decomposition → shadowing → consolidation | Full transcript → information flow → answer evidence → option comparison → one-click error mark |
| Five-step workbench was the default path | Deep review remains optional |
| Knowledge candidates required additional confirmation | Suggestion is inspectable without making confirmation a prerequisite to complete the review |
| Question-centric excerpts | Ordered transcript segments shared by a complete archive |

**Design rationale:** give the evidence immediate visibility, reduce mandatory interactions, and preserve the longer route for complex listening difficulty. The trade-off is a denser evidence view that must communicate reading order and AI uncertainty clearly.

![V3 actual automated browser screenshot](../assets/screenshots/listening-flow-ci-20261221.png)

*V3 desktop layout, synthetic browser fixture from [release CI](https://github.com/wrrrrr030-hub/ielts-listening-lab/actions/runs/50773293077). This is evidence of the implemented new interface, not a measured reduction in cognitive load.*

**Traceable changes:** [optional five-step review](https://github.com/wrrrrr030-hub/ielts-listening-lab/commit/9bf43dc777955db1605e174cd9a8e582519cb285) · [complete option evidence](https://github.com/wrrrrr030-hub/ielts-listening-lab/commit/770499a0702627ea691996ae7c6598a035092bea) · [logic-signal highlights](https://github.com/wrrrrr030-hub/ielts-listening-lab/commit/e6fea516a31578c3d117a7469c08739a71098193) · [V3 release](https://github.com/wrrrrr030-hub/ielts-listening-lab/commit/fa1da0fa85622d12efc8df09a18e4c764d58ced4).

**Research question:** can learners locate and explain paraphrased evidence with fewer detours, without over-trusting a generated recommendation?

## Writing Lab — from collection to contextual retrieval

[Full design case and alternatives](./case-studies/writing-lab.md) · [Hands-on English interaction](https://wrrrrr030-hub.github.io/wrrrrr030-hub/#writing)

**Observation from personal use:** collecting useful phrases is not enough if their purpose, source and conditions cannot be retrieved during the next writing task. Long or crowded layouts can interrupt the transition between searching and reading.

| Earlier iteration | Design response |
| --- | --- |
| V1.5.0 compact knowledge notebook, purpose organisation and recall | V1.5.1 three-column categories / list / detail layout |
| Resource Library 3.0 compact retrieval workspace | Resource Library 4.1 scoped navigation: chart guide, search, scoring expressions, personal corpus, pending items |
| Comparing corrections or generated target texts | Review Workspace 2.0 keeps originals, independent revisions and knowledge associations distinct |

![Three-column knowledge notebook, actual browser-test fixture](../assets/screenshots/writing-notebook-ci-20261221.png)

*V1.5.1 notebook: select a category, pick the expression, inspect contextual meaning and source without leaving the list.*

![Resource Library 4.1 actual test screenshot](../assets/screenshots/writing-library-ci-20261221.png)

*Current resource library in the tested release: scoped retrieval and applicability in a separate detail area. Both images are from [release browser CI](https://github.com/wrrrrr030-hub/ielts-writing-lab/actions/runs/50731877455) with synthetic learning data.*

**Design rationale:** progressive disclosure and persistent selection context. Dense information becomes navigable without hiding the source or collapsing different kinds of evidence into a single rating. The trade-off is less horizontal space on smaller screens, requiring mobile-specific layouts.

**Traceable changes:** [V1.5.0 compact notebook](https://github.com/wrrrrr030-hub/ielts-writing-lab/commit/ebf1e8c0dbb5c9521213d3db376cd7c4cc0cd9df) · [V1.5.1 three-column refinement](https://github.com/wrrrrr030-hub/ielts-writing-lab/commit/05424ba59f51d57ab837298297255c3855fc2964) · [Review Workspace 2.0](https://github.com/wrrrrr030-hub/ielts-writing-lab/commit/b7871e8842bdb20200298e606d55b203d4435e93) · [Library 4.1 navigation](https://github.com/wrrrrr030-hub/ielts-writing-lab/commit/87e3132c37961a707caf2d1dfe2555dd8a20a51e).

**Research question:** can learners find an appropriate comparison or trend expression, explain why it fits and retain the independent original?

## Reading Lab — a review is not the same as mastery

V16 archived article reviews; V17 added cross-passage knowledge and V18 redesigned practice as recall, matching and review. Subsequent private memo and seven-day review check-in features supported reflection without rewriting the original scores or source sections.

**Design rationale:** move from passive collections toward scoped active retrieval, while keeping review activity distinct from demonstrated performance. The trade-off is that a first-time user has no eligible practice material until an example or actual review is available.

![V18 evidence jump in real browser test](../assets/screenshots/interaction-20261226/reading-evidence.png)

*Source-link and return interaction, actual synthetic-data test. [Complete V18 walkthrough](./core-interaction-walkthroughs.md#reading-lab-v18).*

**Traceable changes:** [V17 cross-passage knowledge](https://github.com/wrrrrr030-hub/ielts-reading-lab/commit/bc56d65e85bdb91321fd7bba4f7354b69f1b38aa) · [V18 practice redesign](https://github.com/wrrrrr030-hub/ielts-reading-lab/commit/0a6c099e0f3822cff065e27c9e2214f811860b60) · [private memos](https://github.com/wrrrrr030-hub/ielts-reading-lab/commit/4d4c770d62585df59c5632b57e01e93d9c5b824a) · [check-ins](https://github.com/wrrrrr030-hub/ielts-reading-lab/commit/eab48be52461b9f70e23e8f8a7db3664499c7c39).

**Research question:** can learners locate the evidence for a selected weakness and pick appropriate recall practice without mistaking frequency of review for improvement?

## Spellbook — prioritise recent independent performance

**Observation from personal use:** a word practised many times in the past may have a higher lifetime error count than a newly imported word, causing cumulative counts to conceal more recent difficulties. A successful immediate correction is not the same as independent mastery.

**Design response:** V9.1 introduced advanced vocabulary filters; V9.2.0 added independent-test tiers, study presets and recent-accuracy ordering. Keep lifetime history for diagnosis, but distinguish learning stage and current independent evidence for selection.

**Design trade-off:** a more nuanced practice model needs understandable labels and scope. More filters can add complexity; presets provide a starting point while advanced controls remain available.

![V9.2.0 preset reveals its filter criteria](../assets/screenshots/interaction-20261226/spellbook-filter.png)

![V9.2.0 filtered results show recent and historical evidence](../assets/screenshots/interaction-20261226/spellbook-filter-results.png)

*Actual V9.2.0 runtime with synthetic vocabulary and mock authentication/backend. [Full current correction and retest walkthrough](./core-interaction-walkthroughs.md#spellbook-v920). No production auth, audio reliability or learner retention claim.*

## Personal contribution and traceability

| Design work | Evidence available |
| --- | --- |
| Define problems and requirements from personal study workflows | Four project problems, change history and detailed rationales |
| Specify IA, interaction states and visual hierarchy | Flow-first review, three-column information structure, scope/filter and review rules |
| Iterate through concrete feedback with AI-assisted prototyping | Dated source changes, pull requests, released interfaces and automated tests |
| Evaluate functional behaviour and identify risks | Synthetic QA, release audit, documented limitations; real usability study remains planned |

I am presenting my design decisions and product direction, not claiming every line of code was manually authored. Further external research should begin with the [study protocol](./usability-study-plan.md).
