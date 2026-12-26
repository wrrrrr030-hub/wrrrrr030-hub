# IELTS Learning Ecosystem · English reviewer walkthrough

**Vera Wan — Industrial Design / HCI / Interaction Design**

[← Portfolio](../README.md) · [Full case study](../ielts-learning-ecosystem.md) · [Design iterations](./design-iterations.md)

A short, account-free reading guide through four independently deployed learning tools. The screenshots are real product interfaces, not speculative renders. The English commentary explains Chinese UI labels; the deployed applications remain oriented toward Chinese-speaking IELTS learners. No account creation, JSON upload or AI request is required to read this walkthrough.

## Listening Lab — locate the reason, not just the answer

[Launch application](https://wrrrrr030-hub.github.io/ielts-listening-lab/) · [V3 release QA](https://github.com/wrrrrr030-hub/ielts-listening-lab/actions/runs/50773293077)

![V3 Follow the Flow actual desktop test screenshot](../assets/screenshots/listening-flow-ci-20261221.png)

1. **Question and response:** the synthetic learner selected A, while A and B are correct.
2. **Answer evidence:** the transcript says pupils feel *less nervous*. The interface connects that phrase to the option *more confident*.
3. **Information flow:** transcript segments are linked to information nodes and question evidence.
4. **Learner control:** mark the actual error cause or choose the optional deeper review; AI recommendations are not confirmed facts.

![Actual mobile answer window and semantic match](../assets/screenshots/listening-flow-mobile-ci-20261221.png)

Chinese labels: 信息流地图 = Information flow; 逐题联动 = Question link; 答案窗口 = Answer window; 选项与原文语义匹配 = Option-to-transcript semantic match; 深入复盘（可选） = Optional deep review.

*Captured in the release's isolated browser test on 21 Dec 2026. Synthetic exercise, not a real exam. The [original demo JSON](../listening-lab-example-v2.json) is a different fictional example. Optional live preview: open Import → JSON, paste the example and validate; stop before confirming if you use an existing learning profile.*

## Writing Lab — compare, retrieve and reuse

[Launch application](https://wrrrrr030-hub.github.io/ielts-writing-lab/) · [Release browser CI](https://github.com/wrrrrr030-hub/ielts-writing-lab/actions/runs/50731877455)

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

![Actual Reading Lab training workspace](../assets/screenshots/reading-training-20261226.jpg)

A reviewed passage and its evidence can become scoped vocabulary or paraphrase practice. The training centre offers active recall and recognition modes, with scope and direction controls. This screenshot shows a new empty local profile; the disabled start action is accurate. The public [original example JSON](../reading-lab-example.json) can be previewed/imported in a separate test profile if deeper hands-on exploration is needed.

Chinese labels: 训练中心 = Training centre; 同义替换 = Paraphrase; 语境配对 = Context matching; 词汇释义 = Word meaning.

*Actual live application on 26 Dec 2026. No personal record shown.*

## Spellbook — distinguish correction from independent recall

[Launch application](https://visionary-kangaroo-3617bf.netlify.app/) · [Public guide](../spellbook-guide.md)

<table><tr><td width="50%"><img src="../assets/spellbook/answer.jpg" alt="Letter-level spelling comparison in earlier version"></td><td width="50%"><img src="../assets/spellbook/retest.jpg" alt="Independent retest in earlier version"></td></tr><tr><td>Inspect the precise spelling difference.</td><td>Retest separately from correction.</td></tr></table>

A missing letter is visible as a difference, not just a wrong-answer icon. V9.2.0 distinguishes independent test attempts and recent accuracy from lifetime errors. The screenshots above show the historical V8.8.3 public walkthrough with simulated records, not V9.2.0's signed-in UI; the source stays private. The [current signed-out entry](../assets/screenshots/spellbook-entry-20261226.jpg) was inspected on 26 Dec 2026. A refreshed logged-in demo needs a dedicated synthetic test account.

## What the four tools share

A consistent evidence-led loop: capture the original attempt → understand why it differs from the evidence → practise the underlying skill → reflect and choose the next action. They share a design philosophy, not a database or automatically synced records.

[Case study and personal contribution](../ielts-learning-ecosystem.md) · [Planned usability study](./usability-study-plan.md) · [Technical release audit](./release-audit-2026-12-26.md)
