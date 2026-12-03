# 规则文件与章节解析

## 范围

定义 TOML 规则文件字段、内置默认规则，以及规则如何将输入行解析为章节。规则文件结构对应 `src/models.rs` 的 `Rules`。

## 行为契约

### 规则文件

通过 `-r <文件>` 指定：

```toml
[chapter]
regex = [
    "^[\\t\\s]*[0-9]+章",
    "^[\\t\\s]*第[零〇一二三四五六七八九十百千万两0-9]+章"
]

[chapter_number_extraction]
rules = [
    { pattern = "^[\\t\\s]*([0-9]+)章", capture_group = 1, number_type = "arabic" },
    { pattern = "^[\\t\\s]*第([零〇一二三四五六七八九十百千万两0-9]+)章", capture_group = 1, number_type = "auto" }
]

[paragraph]
merge_lines = false
trim_whitespace = true

[meta]
title = "书名"
author = "作者"
language = "zh-CN"
```

| 段 | 字段 | 说明 |
|----|------|------|
| `[chapter]` | `regex` | 分章正则数组，任一匹配即开始新章 |
| `[chapter_number_extraction]` | `rules` | 序号提取规则：`pattern`、`capture_group`（从 1 开始）、`number_type`（`auto` / `arabic` / `chinese` / `roman` / `english`） |
| `[paragraph]` | `merge_lines` | `true` 用空格合并连续非空行，`false` 保留换行 |
| `[paragraph]` | `trim_whitespace` | 是否去除行首行尾空白 |
| `[meta]` | `title` / `author` / `language` | 书籍元数据，命令行参数优先 |

### 内置默认规则

不指定 `-r` 时生效：

- 默认章节单位为 `章 / 节 / 卷 / 回`；默认不将 `张` 视为章节单位，降低正文误判风险。
- 默认支持中文数字范围 `零〇一二三四五六七八九十百千万两0-9`。
- 使用 `第1张` 格式时，需通过 `--rules` 自定义规则显式启用。

### 章节解析

1. 编译 `[chapter]` 正则。
2. 遍历文件行，命中正则即记录新章节起始位置。
3. 未找到任何章节时，将整个文件作为一个章节。

## 失败与边界

- TOML 解析失败或正则编译失败时，在加载阶段报错，转换不继续。
- 无章节文件按单章节处理，不报错。
- 章节号异常只检测并告警，不阻断转换；诊断细节见 [输入与诊断](./02-input-and-diagnostics.md)。

## 相关链接

- [输入与诊断](./02-input-and-diagnostics.md)
- [CLI 契约](../cli/)
- [模板与样式](../styling/)
