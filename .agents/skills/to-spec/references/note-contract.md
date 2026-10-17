# Note 契约（精确规则）

`.agents/notes/` 由 `spec-anchor verify` 的 `notes.format` 门禁校验，**标题是精确字符串匹配**。
本文件是 `to-spec` skill 的细则；正文模板在 `SKILL.md`。

## 头部逐行格式

```markdown
第 1 行   # Agent Note: <非空标题>
第 2 行   （必须为空行）
第 3 行   Status: proposed
第 4 行   （必须为空行）
第 5 行   ## Problem
```

- 第 1 行必须匹配 `# Agent Note: ` + 非空标题
- 第 3 行的 `Status:` 必须与所在生命周期目录一致
- **全文只能出现一个 `Status:` 行**（正文里再写一次会报错）
- **第一个 `##` 必须是 `## Problem`**

## 文件名

```text
yyyy-mm-dd-<slug>.md
```

日期 = **首次提出日**，不是最后修改日。前缀缺失会被门禁拒绝。

## 各生命周期的必选章节

| 目录 | 必选章节 | `Status:` 语法 |
|------|----------|----------------|
| `proposed/` | `Problem`、`Alternatives considered`、`Proposal`、`Acceptance criteria`、`Risks` | `Status: proposed`（可追加 ` — <一行原因>`） |
| `implemented/` | `Problem`、`Alternatives considered`、`Decision`、`Consequences` | `Status: implemented`（可追加原因） |
| `rejected/` | `Problem`、`Alternatives considered`、`Proposal` | `Status: rejected — <原因>`（**原因必填**） |
| `archived/` | `Problem`、`Alternatives considered` | `Status: archived`（可追加原因） |

`Problem` 与 `Alternatives considered` 是**全生命周期共有**的，任何目录都不能省。

## 可选章节

任何其他 `## ` 标题在 `proposed/` 都合法。常用：`Testing Decisions`、`Out of Scope`、`Further Notes`。
**不要为凑章节写空节** —— 没内容就整节不加。

## 裁决后移入 `implemented/` 必须改写

`implemented/` 有独立的**禁用标题**，不改写 `verify` 报错：

| 动作 | 原因 |
|------|------|
| `## Proposal` → `## Decision` | `## Proposal` 在 implemented/ 属禁用标题 |
| 删除 `## Acceptance criteria` | 同上（禁用清单另含 `Plan`、`Migration plan`） |
| 新增 `## Consequences` | implemented/ 必选 |
| 保留 `## Problem` / `## Alternatives considered` | 全生命周期必选 |

`Risks` 不在禁用清单里，可以保留。

遗留工作写进可选的 `## Follow-ups`：**每项一行**「指向项目进度载体的链接 + 关闭条件」，不写进度叙事。

## `proposed/` 是待裁决队列，不是进度板

裁决后一律移入 `implemented/` 或 `rejected/`；**不要用提案记进度**。

## 完整契约原文

`.agents/notes/README.md`（由 `spec-anchor init` 铺入）。Note 粒度规则的决策记录见
`.agents/notes/implemented/` 中 `notes-granularity` 一篇。
