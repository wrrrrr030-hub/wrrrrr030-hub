# IELTS Learning Ecosystem · English reviewer walkthrough

**Vera Wan — Industrial Design / HCI / Interaction Design**

[← Portfolio](../README.md) · [Full case study](../ielts-learning-ecosystem.md) · [Design iterations](./design-iterations.md)

A short, account-free reading guide through four independently deployed learning tools. The screenshots are real product interfaces, not speculative renders. The English commentary explains Chinese UI labels; the deployed applications remain oriented toward Chinese-speaking IELTS learners. No account creation, JSON upload or AI request is required to read this walkthrough.

For a hands-on English experience without opening or importing into the live products, try the independent [Listening Lab simulation](https://wrrrrr030-hub.github.io/wrrrrr030-hub/#listening) or [Writing Lab simulation](https://wrrrrr030-hub.github.io/wrrrrr030-hub/#writing). These use fictional records and reset on refresh. The screenshots below remain actual product evidence.

## Listening Lab — locate the reason, not just the answer

[Launch application](https://wrrrrr030-hub.github.io/ielts-listening-lab/) · [V3 release QA](https://github.com/wrrrrr030-hub/ielts-listening-lab/actions/runs/50773293077) · [Detailed design case](./case-studies/listening-lab.md)

![V3 Follow the Flow actual desktop test screenshot](../assets/screenshots/listening-flow-ci-20261221.png)

1. **Question and response:** the synthetic learner selected A, while A and B are correct.
2. **Answer evidence:** the transcript says pupils feel *less nervous*. The interface connects that phrase to the option *more confident*.
3. **Information flow:** transcript segments are linked to information nodes and question evidence.
4. **Learner control:** mark the actual error cause or choose the optional deeper review; AI recommendations are not confirmed facts.

![Actual mobile answer window and semantic match](../assets/screenshots/listening-flow-mobile-ci-20261221.png)

Chinese labels: 信息流地图 = Information flow; 逐题联动 = Question link; 答案窗口 = Answer window; 选项与原文语义匹配 = Option-to-transcript semantic match; 深入复盘（可选） = Optional deep review.

*Captured in the release's isolated browser test on 21 Dec 2026. Synthetic exercise, not a real exam. The [original demo JSON](../listening-lab-example-v2.json) is a different fictional example. Optional live preview: open Import → JSON, paste the example and validate; stop before confirming if you use an existing learning profile.*

## Writing Lab — compare, retrieve and reuse

[Launch application](https://wrrrrr030-hub.github.io/ielts-writing-lab/) · [Release browser CI](https://github.com/wrrrrr030-hub/ielts-writing-lab/actions/runs/50731877455) · [Detailed design case](./case-studies/writing-lab.md)

![Actual side-by-side original and revision comparison](../assets/screenshots/writing-comparison-ci-20261221.png)

1. **Compare:** original and independent revision remain separately editable or protected according to their roles.
2. **Inspect:** change highlights and annotations expose what was modified.
3. **Retrieve:** open the resource library by chart type, paragraph, or writing function.
4. **Reuse:** check conditions of use and source before collecting an item or using it in an outline.

![Actual resource library in its three-panel layout](../assets/screenshots/writing-library-ci-20261221.png)

Chinese labels: 学习资料库 = Resource library; 语料检索 = Corpus search; 语料分类 = Categories; 收藏至笔记本 = Save to notebook; 我的原文 = My original; 版本对比 = Version comparison.

*Release CI, 21 Dec 2026. Synthetic writing and corpus records. No displayed numbers establish an IELTS rating or learning outcome.*

## Reading Lab — move from reading evidence to active retrieval

[Launch application](https://wrrrrr030-hub.github.io/ielts-reading-lab/) · [V18 design evidence](./design-iterations.md#reading-lab--a-review-is-not-the-same-as-mastery)

![V18 Q2 error diagnosis: answers, source quote and next action](../assets/screenshots/interaction-20261226/reading-diagnosis.png)

1. **Diagnose:** the fictional learner confuses the scope of “only”.
2. **Locate:** jump to the highlighted original sentence and return to the question.

![V18 highlighted bilingual passage with return to Q2](../assets/screenshots/interaction-20261226/reading-evidence.png)

3. **Retrieve:** a source-linked paraphrase, *optional* → *not compulsory*, becomes a recall card.
4. **Reflect:** reveal, self-rate, and practise weak items without rewriting the original score.

![V18 recall with complete source and self-rating controls](../assets/screenshots/interaction-20261226/reading-recall.png)

Chinese labels: 定位原文 = Locate passage; 同义替换回忆 = Paraphrase recall; 不确定 = Unsure; 记住了 = Remembered.

*Actual isolated browser QA, 26 Dec 2026. [All seven screens](./core-interaction-walkthroughs.md#reading-lab-v18) · [Passed test](https://github.com/wrrrrr030-hub/ielts-reading-lab/actions/runs/51969671295).*

## Spellbook — distinguish correction from independent recall

[Launch](https://visionary-kangaroo-3617bf.netlify.app/) · [Public guide](../spellbook-guide.md)

![V9.2.0 recent-independent-accuracy filter results](../assets/screenshots/interaction-20261226/spellbook-filter-results.png)

1. **Choose:** recent-five accuracy below 80% and at least four attempts selects three fictional words.
2. **Attempt:** spell independently from a meaning prompt.
3. **Inspect:** the letter-level comparison shows the missing final n.

![V9.2.0 spelling comparison shows missing n in accommodation](../assets/screenshots/interaction-20261226/spellbook-feedback.png)

4. **Correct and verify:** preserve first-pass accuracy; track correction and retest separately.

![V9.2.0 separate deep-review retest state](../assets/screenshots/interaction-20261226/spellbook-retest.png)

Chinese labels: 仍需巩固 = Needs consolidation; 近 5 次正确率 = Recent-five accuracy; 首次正确率 = First-pass accuracy; 纠错训练 = Correction; 本轮复测 = Retest.

*Actual V9.2.0 application running in an isolated browser with fictional records and mocked login, backend and audio callbacks. Actual pronunciation and production cloud sync were not tested. [All eleven screens](./core-interaction-walkthroughs.md#spellbook-v920).*

## What the four tools share

A consistent evidence-led loop: capture the original attempt → understand why it differs from the evidence → practise the underlying skill → reflect and choose the next action. They share a design philosophy, not a database or automatically synced records.

[Case study and personal contribution](../ielts-learning-ecosystem.md) · [Planned usability study](./usability-study-plan.md) · [Technical release audit](./release-audit-2026-12-26.md)
