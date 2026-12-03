# 解析规则

## 范围

定义 EpubSmith 如何把纯文本解析为章节结构，包括规则文件、默认规则、输入编码和章节质量诊断。

不涉及 CLI 参数组织（见 [CLI 契约](../cli/)）或输出样式（见 [模板与样式](../styling/)）。

## 行为契约

| 页面 | 负责的事实 |
|------|------------|
| [规则文件与章节解析](./01-rule-file-and-parsing.md) | TOML 字段、默认规则、章节识别与 Book 章节边界 |
| [输入与诊断](./02-input-and-diagnostics.md) | 编码探测、输入失败、章节号异常与 `doctor` 诊断 |

解析阶段将输入文本转换为 Book 结构，供渲染阶段继续处理。

## 失败与边界

- 规则文件语义、正则和无章节输入见 [规则文件与章节解析](./01-rule-file-and-parsing.md)。
- 编码探测失败和 `doctor` 的告警行为见 [输入与诊断](./02-input-and-diagnostics.md)。
- 命令行中的 `-r`、`--encoding` 和 `doctor` 用法见 [CLI 契约](../cli/)。

## 相关链接

- [CLI 契约](../cli/)
- [模板与样式](../styling/)
- [架构总图](../../architecture.md)
