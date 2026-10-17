---
name: to-spec
description: >-
  Turn an already-settled discussion into a spec-anchor Agent Note at
  .agents/notes/proposed/ — emits the gate-passing skeleton (Problem /
  Alternatives considered / Proposal / Acceptance criteria / Risks).
  Installed via spec-anchor skills install. Use ONLY when the user asks to
  write up / 固化 a settled decision as a spec or note. Not for open questions
  that still need interviewing, and not for writing implementation code.
---

# to-spec — 规格化沉淀

把已收敛的共识、边界与测试策略，合成一份**能过 `spec-anchor verify` 门禁**的 Note。

## 何时加载本 skill

| 加载 | 不加载 |
|------|--------|
| 用户要求「写成 spec / 固化决议 / 落一篇 note」 | 方案还在探索（先 `grilling` 盘问） |
| 共识与取舍已明确，只欠成文 | 用户要的是实现代码（`tdd`） |
| 用户显式加载 spec-anchor 技能并要求沉淀 | 只是让我总结聊天记录（不落盘） |

## 两条铁律

1. **只合成，不二次访谈（Synthesize, do NOT interview）**
   共识应在上游（如 `grilling`）已经达成。**不要再抛出新问题**阻断产出。微量未决点写进 `## Risks`，范围之外写进 `## Out of Scope`。
2. **产出必须过门禁**
   `.agents/notes/` 是唯一落点，格式由 `spec-anchor verify` 校验，且**标题是精确字符串匹配** —— 差一个字就是 error。

## 落点与文件名

```text
.agents/notes/proposed/yyyy-mm-dd-<slug>.md
```

日期 = **首次提出日**。`.agents/notes/` 不进预览站。

## 完整模板

```markdown
# Agent Note: <标题>

Status: proposed

## Problem
- [痛点是什么？在什么场景下暴露？造成了什么阻碍？]

## Alternatives considered
- [替代方案 A]：否决原因
- [替代方案 B]：否决原因

## Proposal
- [高层方案综述：核心思路与运作机理]

## Acceptance criteria
- [ ] [可判定的判据]
- [ ] [异常 / 边界情况下的预期降级或错误处理]

## Risks
- [已知风险、待长期观察的假设、未决点]

## Testing Decisions
- **接缝**：在哪个最高接缝验证
- **用例**：核心正常流与边界异常流

## Out of Scope
- [本次坚决不做的事]
```

前 5 节是**门禁必选**（缺一个 = error）；`Testing Decisions` / `Out of Scope` 等是**可选**，有内容才加。
测试接缝优先选最高层、最稳定的**公共行为**接缝（CLI 端到端输出、模块门面导出函数），不要把测试焊死在内部私有实现上。

## 落盘后

1. 向用户给出文档路径
2. `spec-anchor verify --verbose`（**默认 strict**，不要用 `--warn-only` 代替）
3. 提示下一步：`codebase-design`（深模块审视）或 `tdd`（红绿实施）

## 详细参考

[references/note-contract.md](references/note-contract.md) —— 头部逐行精确规则、各生命周期必选章节、
裁决后移入 `implemented/` 的改写规则、禁用标题、`proposed/` 时效门禁。
