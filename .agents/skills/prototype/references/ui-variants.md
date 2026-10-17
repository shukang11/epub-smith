# UI 原型：3 个结构变体

问题形态：**「这该长什么样？」**

## 产出 3 个文件，不是 1 个

```text
<prototypesPath>/<topic>-a.html
<prototypesPath>/<topic>-b.html
<prototypesPath>/<topic>-c.html
```

**为什么是 3 个文件**：引擎按文件导航，一个文件只能声明一组规格、只能占一条导航项。
引擎**没有** `?variant=` 之类的变体路由 —— **变体 = 独立页面**，不要发明查询参数。

- 装了 spec-anchor 时：每个文件**各自带** `<link rel="spec-anchor-spec">`，可在导航里分别标注
- 未装时：省略该链接，3 个文件照常可双击打开

## "结构上根本不同"是硬要求

3 个变体必须是**布局与信息架构层面的不同**，不是配色 / 间距微调。

| | 反例（不算变体） | 正例（算变体） |
|---|---|---|
| A | 卡片式，蓝色主题 | **表格为主**：高密度、一屏尽量多行、行内操作 |
| B | 卡片式，绿色主题 | **主从双栏**：左侧列表 + 右侧详情，选中即预览 |
| C | 卡片式，字号大一点 | **走向式向导**：分步推进，每步只问一件事 |

判据：**把三个变体的 UI 框架对调，如果读者不觉得别扭，它们就是同一个变体的换色版。**

## 样式来源

按项目现状二选一，**不要混用**：

| 项目状态 | 做法 |
|----------|------|
| 已铺 `shared/tokens.css` / 根 `DESIGN.md` | **必须**用 `shared/tokens.css` 的变量与 `sa-*` 类；不在 HTML 里内联魔法色值 |
| 无（未装 CLI / 未铺脚手架） | **内联 `<style>` 自包含**；仍不要在同一个文件里两套混着写 |

装了 CLI 时，`DESIGN.md` 定语义与值、`tokens.css` 提供实现，二者需保持一致 ——
细则见 [bootstrap.md](bootstrap.md)；无 CLI 时的降级见 [engine-contract.md](engine-contract.md)。

## 需要横向对比时

可另加一个汇总页（装了 CLI 时，下划线前缀 = 不进导航）：

```text
<prototypesPath>/_compare.html
```

页内 iframe 并排 3 个变体 + 切换。**它是可选的**，且不声明 `spec-anchor-spec`（一页对多规格）。

## 落盘后

- **总是**：按 [engine-contract.md](engine-contract.md) 的手工自检清单过一遍（双击可开、无绝对路径、无外部依赖）
- **装了 CLI 时**再补：`spec-anchor verify --verbose`
