---
name: code-review
description: >-
  针对指定锚点（commit、branch、tag 或 HEAD~N）以来的变更做双轴独立审查：Standards 轴
  （演进原则、项目约定、坏味道）与 Spec 轴（是否忠实满足 .agents/notes/ 与 docs/ 里的规格）。
  Installed via spec-anchor skills install. 用户要求 review / 审查某段改动时使用。
argument-hint: "审查起点（例如 main、HEAD~3、具体 commit 或 review/* tag）及对应的规格路径"
---

# Code Review

审查 `<起点>..HEAD` 的 diff，两轴各自独立出结论：

- **Standards 轴**：代码是否符合演进原则与项目约定？有没有坏味道？
- **Spec 轴**：代码是否忠实实现了规格里要求的行为与验收条件？

两轴分开呈现，不互相掩盖，不合并打分。本技能是手动触发的单次审查，只出报告、不改代码。

## 前置约束

- 起点由用户给出；没给时问一句，不自己猜。`git diff <起点>...HEAD` 为空就报告「范围内无改动」并结束。
- 只读：不改文件、不提交、不切分支。

## 判据

**Spec 轴的来源**，按顺序取，可叠加：

1. 范围内改动过的、或提交信息里点名的 `.agents/notes/` 笔记，看它的 `Proposal` / `Decision` 与 `Acceptance criteria`；
2. `docs/topics/` 下相关 topic 的「行为契约」「失败与边界」；
3. 用户直接给的规格路径。

都没有时写「无规格」，只做 Standards 轴。

**Standards 轴的来源**，叠加，不互相替代：

1. [演进原则](../spec-anchor/references/evolution-principles.md)七条，逐条拿检验问题问一遍；
2. 根 `AGENTS.md` 的约定与禁区，以及「修复提交」一节：范围内标题以 `fix` 开头、却既没带测试也没带 `Tested:` 的提交，记为违反原则 1；
3. 上面没覆盖到的，按坏味道基线审。

**每条发现**带「文件:行号」，指向当前 HEAD 上的位置；类别写「原则 N」或坏味道名，不用轴名（Spec / Standards）当类别。

审到坏味道、需要名录与判法时，读 [references/smells.md](references/smells.md)。

## 产出

```markdown
## Standards Review
- [Hard | Heuristic] 文件:行号 <类别> — 问题，附改进建议

## Spec Review
- [Missing | Drift | Scope-Creep] 对照 <规格路径 + 条目> — 遗漏、偏差或范围蔓延

## 一句话
- Standards：<最严重的一条>
- Spec：<最严重的一条>
```

`Hard` 是违反了写明的原则、约定或规格；`Heuristic` 是坏味道类的判断，需要人裁决。

## 收工检查

- 两节都在；没有发现的一节写「无」。
- 每条发现都有「文件:行号」和类别。
- 范围内每个 `fix` 提交都看过是否带测试或 `Tested:`。
