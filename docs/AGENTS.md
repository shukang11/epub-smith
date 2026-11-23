# 文档宪法

本页定义 `docs/` 的写作与分层规则。

## 文档骨架

- **思想来源**：DeepSeek Harness 文档标准（单一事实源、现状与决策分离、薄总图 + 参考页）
- **形态**：`docs/topics/<kebab-case>/` 为产品规格唯一真源（**不用** `modules/` / `subsystems/`）
- **决策**：`.agents/notes/`

### 可选文档层（按需启用）

默认不创建空目录。启用后须在 `docs/README.md` 登记入口，并保留可维护的真实内容。

- `docs/cookbook/`：端到端操作配方。仅当已有至少 2 篇独立流程，且它们跨越两个以上 topic、被重复使用，或放入单一 topic 会造成边界混乱时启用。稳定参数和失败契约仍归 `docs/topics/`，配方只组合并链接它们；每篇记录目标、前置条件、步骤、结果和排错。
- `.agents/notes/postmortem/`：工程复盘。仅当事件影响用户/发布/数据/安全/CI，或根因跨模块且需要追踪改进行动时启用。局部、低影响且根因清楚的问题继续放在 `implemented/`；复盘记录影响、时间线、根因、处置、改进项和验证结果。

共同规则：目录因真实内容启用，不因未来可能需要预建；内容数量少、边界消失或与现有层重复时，合并回现有层。

## 文档结构

产品规格以 **`docs/topics/<kebab-case>/`** 为唯一真源。`architecture.md` §4 扩展点只链 topics。

同一 topic 下入口为 `00-index.md`，同目录可增 `01-…md`、`02-…md` 等补充页。

## 写作军令

1. **每个事实一个家**；复述改为链接。`architecture.md` 只导航，不写操作级细则。
2. **先判 tutorial 还是 reference**；两者分开， substantial 混写要拆（无机械检查，靠编辑判断）。
3. **写当前状态**。变更史进 git 或 `.agents/notes/`；不要写「以前 / 现在改成」。
4. **非平凡改动**同变更新增或更新一篇 `.agents/notes/`。
5. **注释与公开文档**写完整契约（行为、失败、所有权），不写推理过程与测试走读。
6. **链接用相对 Markdown 路径**；改名必须同变更修完全部入链。

## Slop 检查单

- 同一规则是否在多个家重复？只保留一处，其余改链接
- 是否在 `docs/` 产品页写了变更史叙事（「以前 / 现在」）？
- `implemented/` Note 是否仍含 `## Proposal` 或验收清单语气？
- 交叉引用是否用相对 Markdown 路径？

## 分层

| 路径 | 职责 |
|------|------|
| `docs/README.md` | 规格文档索引 |
| `docs/architecture.md` | 薄总图：组成、主链路、扩展点表 |
| `docs/topics/<kebab-case>/` | 产品规格唯一真源 |
| `.agents/notes/` | 决策与提案；按需增加 `postmortem/` 复盘层 |

## 参考

- 根 [`AGENTS.md`](../AGENTS.md) — 项目级 Agent 约定
- [`.agents/notes/README.md`](../.agents/notes/README.md) — Note 格式与生命周期
