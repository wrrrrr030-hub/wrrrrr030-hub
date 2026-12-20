# IELTS Listening Lab · 使用指南

听力错题复盘与学习训练 | 适用 V2.1 · AI 复盘协议 v1

**[在线使用](https://wrrrrr030-hub.github.io/ielts-listening-lab/)** · [源码仓库](https://github.com/wrrrrr030-hub/ielts-listening-lab) · [返回产品主页](./README.md)

免费使用，无需注册或安装；外部 AI 负责整理材料，网站负责复盘、知识沉淀、间隔训练和本地数据管理。无需配置 API。

<p align="center"><a href="https://wrrrrr030-hub.github.io/ielts-listening-lab/"><img src="./assets/covers/listening-lab-cover.svg" alt="IELTS Listening Lab 工作台界面示意" width="100%"></a></p>

## 01 / 先体验，再导入自己的资料

下载 [原创示例 JSON（原始文件）](https://raw.githubusercontent.com/wrrrrr030-hub/wrrrrr030-hub/main/listening-lab-example.json)。打开网站，点击右上角 **＋ 导入错题** → **导入 JSON 文件**，选择该文件，展开「查看分析与证据」，确认选中错题后导入。进入五步复盘工作台。

示例只包含一题虚构的单选听力练习，用于演示同义替换、否定干扰和待验证语音卡点；不是官方真题、不含真实成绩，也未提供真实音频。体验结束后可在错题详情归档示例；已确认的示例知识可分别归档。

## 02 / 用 ChatGPT 或其他 AI 生成你的复盘

1. 准备错题截图、完整英文题干及选项、自己的答案、正确答案、对应的听力原文和来源（套题、Part、题号）。只提供有权使用的材料，避免个人敏感信息。
2. 网站点击「导入错题」→「获取 AI 提示词」→「复制完整提示词」或「下载提示词 TXT」。也可下载本指南的工具包；网站当前版本的 Prompt 优先。
3. 将提示词与学习材料发送给使用的 AI，要求输出对应协议的纯 JSON；示例仅用来参考结构，不要复制示例答案。
4. 对照原始材料核对题目、答案、原文引文、定位词、建议错因与知识候选。原文不完整时保留待确认，不编造证据。没有原始音频不能判定发音现象。
5. 保存 AI 生成的 .json 文件，或直接复制纯 JSON 到网站粘贴区域。不要复制 Markdown 代码围栏；如果用文本编辑器保存，选择 UTF-8 纯文本，确保扩展名是 .json 而非 .json.txt。

### AI 工具包 · 一次准备

**[获取 JSON 示例](https://raw.githubusercontent.com/wrrrrr030-hub/wrrrrr030-hub/main/listening-lab-example.json)** · [获取 TXT 指令](https://raw.githubusercontent.com/wrrrrr030-hub/wrrrrr030-hub/main/listening-lab-prompt.txt)

若浏览器打开纯文本，可使用 Command+S / Ctrl+S 保存，或进入 [JSON 文件页](./listening-lab-example.json) / [TXT 文件页](./listening-lab-prompt.txt) 使用下载按钮。

### 完整 AI 指令

以下为 V2.1 网站所用的协议指令，可直接复制；未来以网站内实时生成的提示词为准。

```text
你是 IELTS 听力复盘分析助手。请分析我提供的错题截图、题干/选项、我的答案、正确答案及听力原文；仅处理确实做错的题。输出可以保存为 .json 的纯 JSON（UTF-8），不要 Markdown 代码围栏，不要解释文字，不要数据库备份。格式固定为 format="ielts-listening-lab.ai-review", version=1。支持一次最多 50 题。
规则：
1. 逐题保留真实来源、题号、题型、英文题干与选项、本人答案和正确答案。section 必须为 p1/p2/p3/p4；questionType 枚举：填空、单选、多选、匹配、地图、流程图、表格。单选使用选项字母，多选逗号分隔字母，匹配使用 A=>B（换行分隔），填空等使用原答案。只有材料明确未作答才用“未作答”，答案未知不可猜测。缺题干、答案或 Part 的题放入 unresolved 数组（字符串描述待补材料），不要伪造题目。未知可选字符串留空、数组留空。
2. transcriptExcerpt 复制原文中与该题有关的完整短段；answerSentence 为答案附近逐字引用，locatingWord 为原句中的逐字片段，不翻译、不补写、不拼接虚构证据；缺原文时留空并注明 uncertainties。answerPosition 仅在材料明确给出时记录。
3. suggestedMainError / suggestedSubError 是建议而非事实（不同或为空）；枚举：漏听关键词、语速 / 连读 / 重音跟不上、同义替换未识别、干扰项挖坑、信息结构、听清但写错。不确定留空。reason 区分材料可证明的分析与推测；structureNote 写逻辑证据，note 写复盘建议。
4. relations：只记录在本题语境确实等价的表达，cue 来自题干/选项，audio 和 sentence 必须逐字存在于 transcriptExcerpt，sentence 包含 audio；relationType 枚举 词汇、短语、词性转换、句式、语义改述。traps：wrongEvidence 与 rightEvidence 都必须是原文逐字证据；category 枚举 否定/转折、主体错位、时间错位、数字混淆、观点变化、说话人混淆、信息拼接、词汇复现、其他干扰；解释排除理由。无充分证据则数组为空。
5. sounds：可提潜在语音难点，必须是原文逐字 fragment 且在 sentence 中；phoneticType 枚举 连读、弱读、重音、吞音、语速、其他，note 明确“潜在，需重听验证”。没有原音不可认定实际连读/弱读，不生成练习完成记录。无证据就留空。
6. 禁止生成 ID、日期、掌握度、错题累计次数、复测记录、学习事件、HTML 或数据库字段。不得猜测原题/答案/原句。不确定项用 uncertainties 字符串数组。每个题所有字段按示例提供；可选字段允许空字符串/数组。
7. 同一题只出现一次；只输出 JSON 对象。若支持文件生成，提供 .json 文件。
结构示例（虚构，仅展示格式；不要复制为真实题目）：
{
  "format": "ielts-listening-lab.ai-review",
  "version": 1,
  "questions": [
    {
      "sourceBook": "Synthetic exercise",
      "section": "p3",
      "questionNo": "24",
      "questionType": "单选",
      "stem": "What was the main problem?",
      "options": [
        "A. Funding",
        "B. Time"
      ],
      "myAnswer": "A",
      "correctAnswer": "B",
      "acceptedAnswers": [],
      "wordLimit": "",
      "diagramNote": "",
      "transcriptExcerpt": "Funding wasn't an issue. We were running out of time.",
      "answerSentence": "We were running out of time.",
      "locatingWord": "running out of time",
      "answerPosition": "",
      "suggestedMainError": "干扰项挖坑",
      "suggestedSubError": "同义替换未识别",
      "reason": "原文否定资金问题；真实错因由用户确认。",
      "structureNote": "先否定后指出真实问题。",
      "note": "注意否定与转折",
      "relations": [
        {
          "label": "时间不足",
          "cue": "Time",
          "audio": "running out of time",
          "relationType": "短语",
          "sentence": "We were running out of time.",
          "tags": ""
        }
      ],
      "traps": [
        {
          "category": "否定/转折",
          "wrongEvidence": "Funding wasn't an issue.",
          "rightEvidence": "We were running out of time.",
          "reason": "资金被明确否定。"
        }
      ],
      "sounds": [
        {
          "sentence": "We were running out of time.",
          "fragment": "running out",
          "phoneticType": "连读",
          "note": "潜在，需重听验证"
        }
      ],
      "uncertainties": []
    }
  ],
  "unresolved": []
}
现在等待我提供学习材料。
```

## 03 / 导入并完成五步复盘

「导入错题」→「导入 JSON 文件」支持一次最多 50 题、文件最大 2 MB；也可直接粘贴 JSON 后点击「校验并预览」。检查待确认、缺原文、重复和未解析材料，选择新错题并确认导入。重复题不自动覆盖、不累计错次；缺少必要字段或存在错误引文的文件应先修正。单题也可手动录入。

| 步骤 | 操作 |
| --- | --- |
| 1. 归因 | 对照你实际听辨过程，确认主错因和可选次错因；AI 建议不是事实。 |
| 2. 定点精听 | 核对答案附近 1–2 句、定位词和时间位置（如已知），回原平台重听。 |
| 3. 拆解 | 核对同义替换、干扰证据及信息结构，逐项确认或忽略 AI 候选。 |
| 4. 跟读 | 标记语音卡点；实际重听原音才登记真实原音练习，没有原音可暂记潜在卡点。 |
| 5. 沉淀 | 查看待补证据及复盘结论，完成复盘；对缺失材料保留待补状态。 |

复盘结果与草稿保存在本地；知识候选需人工确认或忽略，避免将 AI 推测直接当作学习成果。

## 04 / 日常复习

- **今日学习**：查看待复盘、到期训练、今日已练和知识资产。
- **错题复盘**：搜索、筛选、继续复盘、查看题目证据与关联知识。
- **同义替换**：保存题干和音频中的语境等价表达。
- **干扰项研究**：核对误导证据、正确证据及排除理由。
- **语音精听**：记录真实或待验证的语音卡点，原音需回原平台获取。
- **训练中心**：根据到期队列开始正式训练；也可做专项训练。专项自选不会提前推进正式复测阶段；开放题自评不计客观正确率。
- **能力分析**：查看由实际学习记录计算的指标。
- **设置与数据**：切换主题、调整每日训练上限、管理备份。

## 05 / 备份与隐私

学习记录保存在当前浏览器 localStorage，不会因导入而上传到 GitHub。localStorage 并非加密保险箱；清除站点数据、无痕窗口退出或更换设备可能导致记录丢失。

在「设置与数据」使用「导出备份」定期保存文件；换设备时使用网站备份恢复入口，先预览、核对再确认。**AI 复盘 JSON 不等于整库备份**，不要混用。检测到 V1 历史记录时，在设置中按提示先备份并预览迁移，原 V1 键保留。

向外部 AI 提交材料时，请自行检查对方的隐私设置；本网站不连接外部 AI，也没有付费 API 依赖。不要公开个人备份、学习记录或未经授权的原文。

## FAQ

**导入失败？** 检查 format 是否为 `ielts-listening-lab.ai-review`、version 是否为 1、JSON 是否有效、Part 是否为 p1–p4、题干和两种答案是否完整；引用要逐字出现在对应原文中。将错误提示交给 AI 修正格式，不让 AI 猜测缺失内容。

**为什么示例没有立即生成复测？** 先完成归因、核对证据并确认所需知识；未确认的候选不能作为真实学习成果。

**为什么语音卡点未产生真实精听统计？** 没有真实原音时只能记录潜在难点，重听后才登记真实原音练习。

**为什么没有自动分析截图？** 网站本身不调用 AI 或提供 OCR。请先在外部 AI 中生成结构化文件。

[提交使用反馈](https://github.com/wrrrrr030-hub/wrrrrr030-hub/issues)（公开反馈请勿附私人资料）
