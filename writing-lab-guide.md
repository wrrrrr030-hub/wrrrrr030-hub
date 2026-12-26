# IELTS Writing Lab · 使用指南

[打开 Writing Lab](https://wrrrrr030-hub.github.io/ielts-writing-lab/) · [免导入演示](https://wrrrrr030-hub.github.io/wrrrrr030-hub/#writing) · [返回产品主页](./README.md)

第一次用，先看一句话改了什么，再判断这次修改能不能用到下一篇作文。演示使用虚构材料，刷新即重置。

## 01 / 预览一份 Task 1 作文

1. 打开[示例 ZIP](https://github.com/wrrrrr030-hub/ielts-writing-lab/blob/main/resources/examples/demo-import.zip)，点击 GitHub 文件页右上角的下载图标。想直接看文件结构，也可以查看[示例 JSON](https://github.com/wrrrrr030-hub/ielts-writing-lab/blob/main/resources/examples/demo-review.json)。
2. 在 Writing Lab 选择 **导入作文**，选择示例文件，按页面提示预览并验证。ZIP 和 JSON 选一种即可。
3. 用示例 JSON 时，核对标题 **Synthetic software test** 和原始数据 **Sports · 1997 · 19%**。只想熟悉导入流程，在预览处停下，不要确认保存。

示例用于演示软件操作，分数和内容不代表真实考试表现。

## 02 / 复盘自己的作文

| 手里有什么 | 下一步 |
| --- | --- |
| 题目、图表和原文 | 可以手动录入。需要外部 AI 协助时，把有权使用的材料和[作文复盘指令](https://github.com/wrrrrr030-hub/ielts-writing-lab/blob/main/resources/prompts/AI-prompt.txt)一起提交。 |
| AI 生成的作文 JSON | 用 **导入作文** 预览。逐项核对题目、年份、单位、图表数值及原句，再决定是否保存。 |
| 已保存的作文 | 打开作文，对照两个版本，挑出一句会影响数据含义的修改。 |

![隔离测试中的原文与修订稿对照](./assets/screenshots/writing-comparison-ci-20261221.png)

**试一试**　如果占比从 19% 变成 24%，应写 *rose by five percentage points*。把这条规则记进笔记，并写清楚适用条件。下一次练习时，先独立写，再回看笔记。

## 03 / 在下一篇里复用

按图表类型、段落或写作用途筛选资料库。先检查表达的来源和使用条件，再决定是否放进新草稿。保留原稿，方便回看自己的修改。

<details>
<summary>查看资料库界面和其他导入格式</summary>

![资料库筛选与内容查看](./assets/screenshots/writing-library-ci-20261221.png)

作文复盘、语料整理和作文迭代使用不同格式。请在[完整工具包](https://github.com/wrrrrr030-hub/ielts-writing-lab#quick-start--快速上手)中按任务选取指令和示例。截图使用隔离测试数据。

</details>

## 04 / 常见问题与备份

**导入失败？** 先确认选的是作文复盘文件，再检查是否混入 Markdown 代码围栏或多余说明。若有字段报错，对照[文件格式](https://github.com/wrrrrr030-hub/ielts-writing-lab/blob/main/resources/schemas/schema.json)修正，保留原文。

**为什么第一次打开就有资料？** 新浏览器会加载 333 条公开 Task 1 语料。它们与个人作文分开保存，无需再次导入。

**换浏览器还能看到作文吗？** 数据保存在当前浏览器。换设备或清理站点数据前，在设置中导出完整 ZIP 备份，保留同一批次全部分卷。备份未加密，请妥善保管。

[提交使用反馈](https://github.com/wrrrrr030-hub/wrrrrr030-hub/issues) · 请勿公开上传私人作文、题图或备份。
