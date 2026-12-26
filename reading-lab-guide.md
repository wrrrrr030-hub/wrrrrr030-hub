# IELTS Reading Lab · 使用指南

阅读复盘与学习分析 | 适用 V18（八段式导入协议沿用 V16，2026-12-26 核查）

**[在线使用](https://wrrrrr030-hub.github.io/ielts-reading-lab/)** · [返回产品主页](./README.md)

免费使用，无需注册或安装；AI 工具在网站外独立使用，无需配置 API。

## 01 / 先体验，再导入自己的资料

1. 打开[阅读示例 JSON](./reading-lab-example.json)，点击文件右上角的下载图标。若浏览器只显示文字，用 Command+S 或 Ctrl+S 保存为 `.json`。
2. 打开 Reading Lab，点击左侧 **＋ 导入复盘**，选择刚下载的文件。预检会列出新增、重复和无效数量。**只体验导入时，停在预检，不点确认。**
3. 想练一道题，可在独立浏览器配置中确认导入。到 **全部文章 → P1** 找到「社区种子图书馆」，打开第 2 题，先找限定范围的原句，再看错因。

示例成绩为 **2/3**，来自模拟作答。确认导入后会写入当前浏览器。[只看界面截图](./docs/core-interaction-walkthroughs.md#reading-lab-v18)

## 02 / 用 ChatGPT 或豆包生成你的复盘

1. 准备阅读原文、题目、正确答案、自己的答案、真实做题日期和用时；可使用文字、清晰截图或自己有权使用的材料。
2. 打开 ChatGPT 或豆包，上传 [JSON 示例（原始文件）](https://raw.githubusercontent.com/wrrrrr030-hub/wrrrrr030-hub/main/reading-lab-example.json)，并复制下方代码块中的完整 AI 复盘指令。
3. 提交自己的阅读材料，要求 AI 按模板生成新 JSON，而不是重复示例。
4. 核对答案、分数、译文和原文。资料不足时保留待核标记，不让 AI 猜测。
5. 保存 AI 生成的 `.json` 文件。如果 AI 无法提供附件，复制纯 JSON 到纯文本编辑器（Mac 文本编辑需选“制作纯文本”），以 UTF-8 保存，检查扩展名不是 `.json.txt`。不要复制 Markdown 代码围栏。


### AI 工具包 · 一次准备

**[获取 JSON 示例](https://raw.githubusercontent.com/wrrrrr030-hub/wrrrrr030-hub/main/reading-lab-example.json)** · [获取 TXT 指令](https://raw.githubusercontent.com/wrrrrr030-hub/wrrrrr030-hub/main/reading-lab-prompt.txt)

若链接打开纯文本而非自动下载，可使用浏览器保存功能，或进入 [JSON 文件页](https://github.com/wrrrrr030-hub/wrrrrr030-hub/blob/main/reading-lab-example.json) / [TXT 文件页](https://github.com/wrrrrr030-hub/wrrrrr030-hub/blob/main/reading-lab-prompt.txt)，点击右上角下载图标。保留原文件扩展名。

<details>
<summary>展开复制完整 AI 指令 · V18 沿用 V16 文件格式</summary>

点击下方代码块右上角的复制图标（或手动全选复制），与示例 JSON、个人学习材料一起发送给 AI。

```text
IELTS Reading Lab V16｜AI 复盘指令

请依据我提供的阅读原文、题目、正确答案、个人答案、用时、日期和阅读 Passage 分类，以及附件 reading-lab-example.json，生成一份可导入 IELTS Reading Lab 的 UTF-8 JSON 文件。附件仅用于格式参考，不要复制示例文章或示例成绩。

输出要求：顶层是一个 JSON 对象；保留 title、tier、practiceDate、score、duration、kind、weaknesses、quick、sections 字段。title 使用“中文标题｜English Title”；tier 仅填 P1、P2、P3 或空字符串；practiceDate 使用真实 YYYY-MM-DD，仅知月份用 YYYY-MM，不知道填空字符串并在 quick 标明待核（导入后核对日期，不编造日期）；score 使用正确数/总题数，缺失填空字符串；duration 使用 MM:SS（实际用时）或空字符串；kind 为 article；weaknesses 是真实证据支持的错误机制字符串数组，未知用空数组；quick 是简短复盘摘要字符串。

sections 必须恰好包含以下八个 Markdown 正文字符串，顺序不可更改，即使网页显示顺序不同：
1. 重点词汇与词汇盲点：英文、词性、中文语境义、题号、解题价值，区分真实生词与建议词汇。
2. 文章梗概与段落逻辑：全文主旨、各段功能及逻辑关系。
3. 完整原文与逐句精译：按“## A 段｜段落主题”组织，每句英文单独一行，其后紧跟“译｜中文翻译”，保留原文及段落编号，标注对应题号。材料不全就说明缺失，不能补造原文。
4. 全部答案核对：题号、题干、个人答案、正确答案、结果、证据；使用 Markdown 表格；不猜测个人作答或官方答案。
5. 个人错题深度诊断：每道已确认错题以“## Q题号｜错误机制”开头；分别写题干、译、我的答案、正确答案、证据原文（完整可核对的引文，用中文引号）、译、逻辑、潜在错误、下次动作；区分自述与推测，未确认的错误不要当事实。
6. 同义替换与语义转换：原文、语义桥梁、题干表达，区分直接替换与逻辑改写。
7. 长难句解析：原句、主干、结构、翻译及解题作用。
8. 专项训练与能力追踪：针对已确认薄弱点设计原创练习，附答案；没有个人答题记录时写通用练习并注明。

请先核对原文和答案，无法识别的信息标注待核实；不编造学习成绩、题号、错误原因或时间。不要把缺失值写成假数据。只生成有效 JSON，不包含代码围栏、注释、尾逗号或 HTML；所有换行正确转义。如果支持文件生成，请提供可下载的 .json，文件名与 title 一致；如果不支持，只输出纯 JSON 文本，我将以 UTF-8 纯文本保存为 .json。
```

</details>

## 03 / 导入并开始复习

点击 **＋ 导入复盘**，可选一篇或多篇 JSON。核对预检中的新增、重复、无效数量，再确认。打开「全部文章」，用顶部 P1 / P2 / P3 筛选，核对标题与日期；未分类可在文章中补选。旧档案如有默认日期，请按真实做题记录修正。

## 04 / 日常复习

![V18 双语阅读与错题原文证据定位](./assets/screenshots/interaction-20261226/reading-evidence.png)

![V18 有三条可训练内容的训练中心](./assets/screenshots/interaction-20261226/reading-training-setup.png)

![V18 答案揭示、来源链接与自评按钮](./assets/screenshots/interaction-20261226/reading-recall.png)

*2026-12-26 隔离浏览器测试，使用原创文章与模拟答题。[完整 7 张交互截图](./docs/core-interaction-walkthroughs.md#reading-lab-v18) · [通过的测试记录](https://github.com/wrrrrr030-hub/ielts-reading-lab/actions/runs/51969671295)。*

- 阅读详情：切换按句或按段翻译，使用字号、正文宽度、左右栏及专注阅读设置。
- 笔记：选中文本后使用高亮与批注工具，在「笔记本」集中查看。
- 错题库：核对错因、证据与下次动作；可用定位原文入口（有匹配证据时）。
- 词汇库、同义替换库、长难句库及专项训练：按薄弱点定向复习。
- 跨文章知识库与训练中心（V18）：同义替换回忆、语境配对识别和词汇释义回忆；按 Part、日期、到期范围、掌握状态和错题关联筛选。自评训练结果不计入原始阅读成绩。
- 文章档案：添加私人复盘备注；复盘打卡可记录复盘耗时和历史，学习概览展示最近七天打卡。同原始正确率和做题用时分开理解。
- 学习概览：查看有有效记录的正确率、用时与重复错误；缺少成绩的文章不应当成零分。

## 05 / 备份与隐私

数据保存在当前浏览器的站点数据库，不会因导入而上传到 GitHub。点击「备份全部档案」保存文件，换设备或恢复时用「导入档案 / 备份」。先核对备份完整性再删除原始单篇 JSON；清除站点数据可能导致记录丢失。不要公开个人备份、私人笔记或未经授权的阅读原文。向外部 AI 提交材料也需自行确认其隐私设置。

## FAQ

**导入失败？** 检查 UTF-8、有效 JSON、title 非空、sections 恰好八个字符串；不要上传 Word 或截图代替 JSON。将错误提示交给 AI 修正格式，不要求 AI 补造内容。

**找不到文章？** 切换「全部」并重置日期筛选，查看导入结果是否跳过重复。

**为什么没有自动生成复盘？** 网站不内置 AI 生成服务，需借助外部 AI 整理后导入。AI 输出不保证正确。

[提交使用反馈](https://github.com/wrrrrr030-hub/wrrrrr030-hub/issues)（公开反馈请勿附私人资料）
