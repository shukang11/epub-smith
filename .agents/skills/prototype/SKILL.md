---
name: prototype
description: >-
  Build throwaway HTML prototypes to answer one design question — a logic/state
  prototype or 3 structurally different UI variants, each a self-contained file
  that opens by double-click. Works without spec-anchor installed: the CLI is an
  optional enhancement, never a prerequisite. Use when the user wants to
  sanity-check whether a state model or logic feels right, or explore what a UI
  should look like.
---

# prototype — 探路原型（扔代码，留证据）

原型是**为回答一个具体问题而写的抛弃式代码**。问题决定形态。
它在付出实现成本之前把"说不清"变成"看得见"，好让一个决策能被做出来。
为什么、为谁、何时不做、何时算完 → [references/why.md](references/why.md)

> **基线：一个自包含 HTML 文件，双击就能看。**
> `spec-anchor` 只是增强 —— 预览站、导航、链接校验。**它不是前提。**
> 未安装 CLI 的项目里，本 skill 必须照常可用。

## 何时加载本 skill

| 加载 | 不加载 |
|------|--------|
| 用户要「先试试看 / 探路 / 验证手感」 | 用户要能上生产的实现（`tdd`） |
| 状态模型或交互流程未定，需要亲手感知 | 需求已定，只是要写代码 |
| 用户要看 UI 长什么样（多方案对比） | 只是改文档或配置 |

## 第 0 步：定原型目录（不依赖 CLI）

按顺序取第一个可用的：

| 情况 | 动作 |
|------|------|
| `site.config.yaml` 有 `content.prototypesPath` | 用它 |
| 无该字段 / 无 `site.config.yaml` / 未装 CLI | **默认 `prototypes/`**，直接建目录 |
| 用户指定了位置 | 听用户的 |

引擎在 `prototypesPath` 缺省时视为「本项目无原型」—— 但那是**引擎的视图，不是你的约束**。
你要的只是一份能被浏览器打开的 HTML。

## 硬契约

| # | 规则 | 适用前提 |
|---|------|----------|
| 1 | 可导航性由文件名决定：`*.html` 且**不以 `_` 开头**才进预览导航 | 仅 spec-anchor 项目 |
| 2 | 每个原型页声明规格：`<link rel="spec-anchor-spec" href="/docs/…">` | **仅 spec-anchor 项目；未装 CLI 时省略** |
| 3 | 引用外部资产时路径必须相对（`shared/…` / `../shared/…`） | 只要引用了外部资产 |
| 4 | 不用 bundler / npm；不预建 `shared/*.js` | **总是** |

**默认自包含**：

- **逻辑原型** → 一律单文件内联 `<style>` / `<script>`，不引用任何外部资产
- **UI 原型** → 项目若已铺 `shared/tokens.css` 或根 `DESIGN.md`，**必须**用它们保持一致；否则自包含

正误对照、以及**未装 CLI 时的等价做法与手工自检清单**见
[references/engine-contract.md](references/engine-contract.md)。

## 选分支（问题决定形态）

| 问题 | 分支 | 详规 |
|------|------|------|
| 「这个逻辑 / 状态模型手感对吗？」 | 逻辑原型（单文件 + 四块结构） | [references/logic-prototype.md](references/logic-prototype.md) |
| 「这该长什么样？」 | UI 原型（**3 个结构变体 = 3 个文件**） | [references/ui-variants.md](references/ui-variants.md) |

## 设计决策归项目

- 项目有根 `DESIGN.md` → **先读它再动手**（它是设计 + Screen 思考的单一事实源）
- 项目没有 → **问用户要约束**：主色与语义色、间距网格、字号阶梯、圆角、四种状态、目标平台

**不要凭空发明一套设计系统，也不要假设 `DESIGN.md` 存在。** 脚手架与 `DESIGN.md` 的铺设机制见
[references/bootstrap.md](references/bootstrap.md)（仅在项目使用 spec-anchor 时适用）。

## 抛弃纪律

1. **第一天就当废码写** —— 跳过测试、跳过深度错误处理、跳过抽象
2. **零配置可跑** —— 基线是双击 `file://` 打开；装了 CLI 时顺带用 `spec-anchor dev`
3. **只在内存里演状态** —— 绝不改写生产数据库或文件
4. **只搬走被验证的内核** —— 逻辑原型只搬已验证的 reducer / 状态机；UI 原型取获胜的结构元素，干净重写进生产组件
5. **不污染生产** —— 原型留在原型目录里作为一手证据，**绝不进生产构建**

> 这五条的根据（"扔"到底扔代码还是扔文件、为谁服务、何时算完）见
> [references/why.md](references/why.md)。

## 落盘后

1. 给出文件路径
2. **自检**：双击能打开、无绝对路径、无外部网络依赖 —— 完整清单见
   [references/engine-contract.md](references/engine-contract.md)
3. **装了 CLI 时**再补跑 `spec-anchor verify --verbose`（默认 strict）
4. 提示下一步：`to-spec`（沉淀结论）或 `tdd`（实现获胜方案）
