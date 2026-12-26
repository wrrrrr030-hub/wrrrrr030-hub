# IELTS Spellbook 使用指南

[打开 Spellbook ↗](https://visionary-kangaroo-3617bf.netlify.app/) · [4 词示例](./spellbook-example.json) · [AI 整理指令](#notes) · [返回主页](./README.md)

**只看流程**　[查看 11 张操作截图](./docs/core-interaction-walkthroughs.md#spellbook-v920)，无需登录。实际录入和同步需要登录。

## 先预览 4 个示例词

1. 下载页面顶部的 **4 词示例**，登录后打开 **词库 → 导入 JSON → 先核对再保存**。
2. 选择示例文件，在预览中找到 `appointment`。空词库且表格为空时，应显示 **新增 4 个单词，0 次错误**。
3. 看到 **尚未保存** 就可以结束体验。要练自己的词，退出示例预览，确认表格没有示例行，再添加真实单词。

<details>
<summary>版本、登录界面与测试范围</summary>

**当前线上版本：V9.2.0**（2026-12-26 核查）。当前版真实界面来自隔离浏览器测试，使用模拟词库、模拟账号、模拟后端和音频回调。旧版导入预览、拼写分析、掌握档案与学习日历保留作为 V8.8.3 历史参考。

![V9.2.0 登录入口，已退出账号的部署界面](./assets/screenshots/spellbook-entry-20261226.jpg)

V9.2.0 词库新增独立测试分层、学习预设及近期正确率排序；历史累计错次和近期独立掌握度应分开理解。高级筛选保留自定义条件。发音覆盖、真实账号下的全流程和云端恢复仍需独立验证。

</details>

要开始自测，请先保存自己的词，再从下方第 02 步选择练习范围。

## 从录入到第一次自测

<details>
<summary><b>01　导入 JSON、粘贴 Excel 或手动录入</b></summary>

登录后进入 **词库**。右上角有两个入口，按手里的材料来选。

| 手头的材料 | 操作 |
| --- | --- |
| JSON 笔记 | 点 **导入 JSON → 先核对再保存**。需要空白格式时可点 **下载模板**。 |
| 几个生词 | 点 **＋ 新增单词**，逐行填写正确单词、中文释义和 Part。 |
| Excel 词表 | 点 **＋ 新增单词**，在第一格「正确单词」中粘贴整块数据。列顺序为正确单词、错误拼法、中文释义、易错备注、Part、题目来源。 |
| 手写笔记或听写截图 | 用 [AI 整理步骤](#notes) 生成 JSON，再回到词库导入。 |

打开 [示例文件](./spellbook-example.json)，点 GitHub 右上角的下载图标。回到词库，点 **导入 JSON**，选择「先核对再保存」预览文件；另有一键批量导入入口。

![V9.2.0 导入 JSON 弹窗](./assets/screenshots/interaction-20261226/spellbook-import.png)

**核对预览并保存**

看到「尚未保存」时，单词还在表格里。**只想试用预览，到这里就可以停下。** 导入会保留表格中原有的行，保存时同名单词可能合并，建议用测试账号体验完整流程。

1. 核对释义、来源和 Part。单行填写的 Part 和来源优先于批量默认值。
2. 只为真实错拼勾选「本次错词」。示例的 4 个词都不勾选，空词库应显示预计新增 4 个单词、0 次错误。
3. 点表格下方的 **确认并批量保存**，核对弹窗里的数量后确认。看到保存结果后，在词库搜索 `appointment` 检查。

*V8.8.3 历史参考图。*

![四行示例词的导入预览，顶部显示尚未保存，底部有确认并批量保存按钮](./assets/spellbook/import.jpg)

也可打开 **图片识别**，粘贴或拖入词表截图。九分学长的截图请选择「九分学长错题导入（仅错词）」，核对识别结果后再保存。

</details>

<a id="practice"></a>

<details>
<summary><b>02　选择 Part、听音拼写或释义测试</b></summary>

进入 **自测复习**。如果「今日到期」是 0，仍可以选择 **全部词库**，或只勾选 P1–P4 中的某个板块。多个来源会合并去重。

![V9.2.0 自测设置](./assets/screenshots/interaction-20261226/spellbook-setup.png)

在右侧 **练习方式** 中选「定向：中文释义」或「定向：发音听写」。回到上方，核对右侧的出题顺序和本轮数量，再点 **开始复习**。当前模拟示例从历史错词选择五词，第一题为「住宿」。

</details>

<details>
<summary><b>03　查看字母差异和本轮错题报告</b></summary>

输入答案后按 **Enter** 提交。当前模拟示例把 `accommodation` 写成 `accommodatio`，对照区标出漏掉的末尾 **n**。看完反馈，再按 **Enter** 进入下一题。

![V9.2.0 缺失字母 n 的反馈](./assets/screenshots/interaction-20261226/spellbook-feedback.png)

完成本轮后查看报告。若想提前结束，至少提交一题，再点 **结束并查看报告**。当前模拟示例答对 1 题、答错 4 题（刻意构造错误路径，不是真实学习成绩），可进入错题复盘或深度复盘。

![V9.2.0 本轮报告](./assets/screenshots/interaction-20261226/spellbook-report.png)

![V9.2.0 错词与规则分析明细](./assets/screenshots/interaction-20261226/spellbook-report-details.png)

</details>

## 针对薄弱词练习

V9.2.0「仍需巩固」示例：复习次数至少 4 次，最近 5 次独立正确率低于 80%。

![V9.2.0 筛选结果同时展示近期独立正确率与累计错次](./assets/screenshots/interaction-20261226/spellbook-filter-results.png)

<details>
<summary><b>按错误类型练习</b>　找到反复漏写字母的词</summary>

打开 **拼写分析**，选定统计日期，再点「错误类型分布」中的 **漏写字母**。示例中 13 次漏写涉及 6 个词。按单词聚合后，点 **专项深度复盘**，这 6 个词各进入训练一次。

*V8.8.3 历史参考图。*

![点击漏写字母后，历史记录筛出 13 次错误、6 个单词](./assets/spellbook/analysis.jpg)

</details>

<details>
<summary><b>深度复盘</b>　改对后，隔几题再听写一次</summary>

拼错时可隐藏答案重试；拼对后依据间隔条件安排本轮复测或延迟复习，纠错和复测分别计数。也可以从 **深度复盘** 选择「历史高频错词」或「近期薄弱词」。

![V9.2.0 深度复盘纠错](./assets/screenshots/interaction-20261226/spellbook-correction.png)

![V9.2.0 本轮复测](./assets/screenshots/interaction-20261226/spellbook-retest.png)

*音频回调为模拟，未验证真实发音。*

</details>

<details>
<summary><b>单词档案</b>　分清当场改对和跨日掌握</summary>

在 **词库** 点单词，查看「独立掌握证据」。示例中，`appointment` 在最近 10 次符合条件的独立作答里答对 7 次。当天刚看过答案的纠错练习不会抬高这个比例。

*V8.8.3 历史参考图。*

![独立掌握证据显示 10 次中答对 7 次，状态为需要巩固](./assets/spellbook/mastery.jpg)

</details>

<details>
<summary><b>学习日历</b>　按日期回看原答案和报告</summary>

进入 **学习记录**，在日历上方切换「首次正确率」「复盘答对词数」或「答错次数」。点日期，再点 **查看报告** 或 **全部答题明细**，可以找回那天写过的答案。

*V8.8.3 历史参考图。*

![学习日历按首次正确率着色，点击日期查看当天的听音拼写报告](./assets/spellbook/history.jpg)

</details>

<a id="notes"></a>

## 用 AI 整理笔记

上传 [示例 JSON](./spellbook-example.json) 和去除个人信息的笔记，粘贴 [完整指令](./spellbook-prompt.txt)。拿到文件后，先核对正确拼写与实际错拼，再回到词库导入。若 AI 只返回文本，复制纯 JSON，用 UTF-8 保存为 `.json`，去掉代码围栏。

<details>
<summary>展开并复制完整 AI 指令</summary>

```text
IELTS Spellbook｜AI 词汇整理指令

请把我上传的词汇表、听写笔记或截图整理为可导入 Spellbook 的 UTF-8 JSON 文件。以 spellbook-example.json 为结构参考，不复制其中的示例单词。

顶层对象包含 schema（固定 spellbook.words.v2）、source（真实来源，未知为空字符串）、default_parts（已知时为 P1–P4 的数组，未知为空字符串）、words（1–1000 条记录；文件不超过 2MB）。每条记录包含 word（正确英文单词或短语）、chinese（中文释义，无法确认留空）、is_error（布尔值）、wrong_spelling（实际错拼或空字符串）、note（学习备注）、parts（P1–P4 数组，未知为空字符串）、needs_review（布尔值）。可以用每行 source 覆盖顶层来源。

普通生词或笔记：is_error=false，wrong_spelling=""。只有材料明确记录真实错拼事件时才设 is_error=true，记录原始错拼（不能与正确单词相同）。不要把生词、OCR 不确定项或猜测的错拼当成真实错误；无法辨认的单词不要强行生成，释义或来源不确定则留空或标记 needs_review=true。若确有错题事件但原始错拼未记录，可保留空字符串并注明证据边界。

每个有明确证据的错误事件使用稳定且唯一的 event_id（字符串，最多160字符），如来源中已有事件编号则复用；同一次事件重复整理必须保持同一个 ID，不同真实事件不得复用。无法确定事件身份时不要杜撰可重复计数的事件，先请求我核对。普通笔记无需 event_id。同一普通单词可合并来源、Part 和备注，勿将重复出现自动计为错误。不同 Part 用数组，例如 ["P1","P4"]；未知 Part 不猜测，导入时由我确认。word 最多200字符，wrong_spelling 最多300字符。

输出有效 JSON，无代码围栏、注释、尾逗号、账号信息或数据库字段。不生成历史练习次数、掌握状态、密码或用户 ID。支持附件时生成 spellbook-import.json，否则仅输出纯 JSON 文本供我保存为 UTF-8 .json。
```

</details>

<details>
<summary><b>账号同步与隐私</b></summary>

使用同一账号在不同设备登录，已成功写入云端的记录可以同步；保存后刷新核对。不要共享账号密码。数据管理中的导出功能可用于额外保存词库，但不能默认其包含全部学习历史；不要把笔记导入模板当成完整备份。请勿公开含有用户 ID 或私人数据的备份。外部 AI 的材料上传遵循相应平台的隐私设置。

</details>

<details>
<summary><b>导入失败、重复计数和文件限制</b></summary>

**文件有多大限制？** 每份最多 2 MB，包含 1–1000 条记录。表格已有的行也计入 1000 行上限。请分批导入，并使用词库右上角的「导入 JSON」。备份文件的格式不同。

**导入失败？** 检查 schema 为 spellbook.words.v2、words 非空、Part 范围 P1–P4、布尔字段为 true/false、文件大小限制及 UTF-8 格式。

**为什么导入后还没进入词库？** JSON 先载入预览，需确认并批量保存；确认网络和登录状态。若提示后端版本不匹配，请反馈，不要自行执行 SQL。

**重复导入会不会增加错误次数？** Spellbook 使用事件编号去重。同一个真实错误必须保留原 event_id；不同真实错误不能使用相同 ID。不要通过 AI 随意生成新的错误事件编号来重复导入历史记录。

**需要购买 AI API 吗？** 不需要配置 API；用户自行选择外部 AI 服务，其使用限制或费用由该服务决定。

</details>

[提交使用反馈](https://github.com/wrrrrr030-hub/wrrrrr030-hub/issues)（公开反馈请勿附私人资料）
