# IELTS Spellbook · 使用指南

词汇管理与拼写训练 | 适用 V8.8.1

**[在线使用](https://visionary-kangaroo-3617bf.netlify.app/)** · [返回产品主页](./README.md)

公开测试版，需注册或登录个人账号；服务可用性受平台额度影响。

## 01 / 第一次使用

注册或登录自己的账号。如系统要求邮箱验证，请完成验证。打开「词库」，找到批量录入区的 **JSON 笔记导入**。下载 [原创示例 JSON（原始文件）](https://raw.githubusercontent.com/wrrrrr030-hub/wrrrrr030-hub/main/spellbook-example.json)（若浏览器打开文本而非自动下载，按 Command+S / Ctrl+S 保存为 .json；也可使用下方 GitHub 文件页的下载按钮）。点击「选择 JSON 文件」，检查预览后点击「确认并批量保存」。示例四个普通单词不会被标记为真实错拼。若已有同名单词可能合并，建议使用测试账号体验。

## 02 / 用 ChatGPT 或豆包建立词库

1. 准备单词表、手写笔记或听写错词截图；尽量提供正确单词、实际错拼、Part 和题目来源。
2. 上传 [JSON 示例（原始文件）](https://raw.githubusercontent.com/wrrrrr030-hub/wrrrrr030-hub/main/spellbook-example.json)，复制 下方代码块中的完整 AI 词汇整理指令，再提交自己的词汇材料。
3. 核对 AI 生成的正确拼写、中文释义、来源、Part 与实际错拼。普通生词不能计为错误；不确定的信息留空或标记待核验。
4. 保存 UTF-8 `.json`。若 AI 不支持附件，复制纯 JSON 到纯文本编辑器保存，检查扩展名不是 `.json.txt`，不要复制代码围栏。


### AI 工具包 · 一次准备

**[获取 JSON 示例](https://raw.githubusercontent.com/wrrrrr030-hub/wrrrrr030-hub/main/spellbook-example.json)** · [获取 TXT 指令](https://raw.githubusercontent.com/wrrrrr030-hub/wrrrrr030-hub/main/spellbook-prompt.txt)

若链接打开纯文本而非自动下载，可使用浏览器保存功能，或进入 [JSON 文件页](https://github.com/wrrrrr030-hub/wrrrrr030-hub/blob/main/spellbook-example.json) / [TXT 文件页](https://github.com/wrrrrr030-hub/wrrrrr030-hub/blob/main/spellbook-prompt.txt)，点击右上角下载图标。保留原文件扩展名。

### 完整 AI 指令

点击下方代码块右上角的复制图标（或手动全选复制），与示例 JSON、个人学习材料一起发送给 AI。

```text
IELTS Spellbook V8.8.1｜AI 词汇整理指令

请把我上传的词汇表、听写笔记或截图整理为可导入 Spellbook 的 UTF-8 JSON 文件。以 spellbook-example.json 为结构参考，不复制其中的示例单词。

顶层对象包含 schema（固定 spellbook.words.v2）、source（真实来源，未知为空字符串）、default_parts（已知时为 P1–P4 的数组，未知为空字符串）、words（1–1000 条记录；文件不超过 2MB）。每条记录包含 word（正确英文单词或短语）、chinese（中文释义，无法确认留空）、is_error（布尔值）、wrong_spelling（实际错拼或空字符串）、note（学习备注）、parts（P1–P4 数组，未知为空字符串）、needs_review（布尔值）。可以用每行 source 覆盖顶层来源。

普通生词或笔记：is_error=false，wrong_spelling=""。只有材料明确记录真实错拼事件时才设 is_error=true，记录原始错拼（不能与正确单词相同）。不要把生词、OCR 不确定项或猜测的错拼当成真实错误；无法辨认的单词不要强行生成，释义或来源不确定则留空或标记 needs_review=true。若确有错题事件但原始错拼未记录，可保留空字符串并注明证据边界。

每个有明确证据的错误事件使用稳定且唯一的 event_id（字符串，最多160字符），如来源中已有事件编号则复用；同一次事件重复整理必须保持同一个 ID，不同真实事件不得复用。无法确定事件身份时不要杜撰可重复计数的事件，先请求我核对。普通笔记无需 event_id。同一普通单词可合并来源、Part 和备注，勿将重复出现自动计为错误。不同 Part 用数组，例如 ["P1","P4"]；未知 Part 不猜测，导入时由我确认。word 最多200字符，wrong_spelling 最多300字符。

输出有效 JSON，无代码围栏、注释、尾逗号、账号信息或数据库字段。不生成历史练习次数、掌握状态、密码或用户 ID。支持附件时生成 spellbook-import.json，否则仅输出纯 JSON 文本供我保存为 UTF-8 .json。
```

## 03 / 导入个人词汇

在「词库」的批量录入区域，找到 **JSON 笔记导入 → 选择 JSON 文件**，而不是数据管理中的普通备份导入。两种 JSON 格式不同。

导入后先核对表格中的单词、释义、来源、Part 和「本次错词」状态。未知 Part 需要手动选择；只对真实错拼勾选本次错词。检查预计新增词、合并词和新增错误次数，再点击 **确认并批量保存**。文件限 2MB、1–1000 条，表格总行数也不得超过 1000。大批量资料请分批。

## 04 / 日常学习闭环

- 学习总览：查看词库、累计错误及今日复习任务。
- 词库与收藏夹：搜索、管理词汇，打开单词详情查看来源及备注。
- 听音拼写：从总览开始今日听音拼写，根据实际结果复习。
- 自测复习与深度复盘：选择薄弱词汇，检查拼写错误。
- 学习记录与拼写分析：追踪练习情况与掌握证据，不能把单次正确当作稳定掌握。

## 05 / 账号同步与隐私

使用同一账号在不同设备登录，已成功写入云端的记录可以同步；保存后刷新核对。不要共享账号密码。数据管理中的导出功能可用于额外保存词库，但不能默认其包含全部学习历史；不要把笔记导入模板当成完整备份。请勿公开含有用户 ID 或私人数据的备份。外部 AI 的材料上传遵循相应平台的隐私设置。

## FAQ

**导入失败？** 检查 schema 为 spellbook.words.v2、words 非空、Part 范围 P1–P4、布尔字段为 true/false、文件大小限制及 UTF-8 格式。

**为什么导入后还没进入词库？** JSON 先载入预览，需确认并批量保存；确认网络和登录状态。若提示后端版本不匹配，请反馈，不要自行执行 SQL。

**重复导入会不会增加错误次数？** V8.8.1 使用事件编号去重。同一个真实错误必须保留原 event_id；不同真实错误不能使用相同 ID。不要通过 AI 随意生成新的错误事件编号来重复导入历史记录。

**需要购买 AI API 吗？** 不需要配置 API；用户自行选择外部 AI 服务，其使用限制或费用由该服务决定。

[提交使用反馈](https://github.com/wrrrrr030-hub/wrrrrr030-hub/issues)（公开反馈请勿附私人资料）
