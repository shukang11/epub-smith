# 引擎契约与无 CLI 降级

本文件回答两件事：**装了 spec-anchor 时要守什么**，以及**没装时怎么办**。

## 前置判断

| 项目状态 | 适用本文哪些部分 |
|----------|------------------|
| 有 `site.config.yaml` 且装有 CLI | 全部 |
| 无 CLI / 无配置 | 第 3、4 节 + 「无 CLI 手工自检」 |

## 有 / 无 CLI 的等价做法

| 目的 | 有 spec-anchor | 无 spec-anchor |
|------|----------------|----------------|
| 打开看 | `spec-anchor dev` | **双击 HTML（`file://`）** |
| 铺脚手架 | `spec-anchor scaffold prototypes` | **不需要** —— 自包含单文件即可 |
| 声明规格 | `<link rel="spec-anchor-spec" href="/docs/…">` | **省略该链接**（没有引擎消费它） |
| 校验页面 | `spec-anchor verify --verbose` | 见下方手工自检 |
| 目录入口页 | `index.html`（引擎识别为导航页） | 可选，就是一份手写链接页 |

**关键**：`spec-anchor-spec` 是一个普通 HTML `<link>` 标签，省略**不会**让页面坏掉 ——
它只是声明了一个没人读的元数据。

## 1. 可导航性由文件名决定（仅 spec-anchor）

引擎扫描 `content.prototypesPath` 下的文件，判定规则两条：

| 文件名 | 进导航 | 原因 |
|--------|--------|------|
| `checkout-flow.html` | ✅ | `*.html` 且不以 `_` 开头 |
| `flows/checkout.html` | ✅ | 子目录同样递归扫描 |
| `_template.html` | ❌ | 下划线前缀 = 刻意排除 |
| `_compare.html` | ❌ | 同上 |
| `index.html` | ⚠️ 进导航，但被识别为**导航页** | 不绑定单一规格 |

想放进目录但不进导航 → 加 `_` 前缀。这是引擎提供的唯一"隐藏"手段。

## 2. 声明规格（仅 spec-anchor）

```html
<link rel="spec-anchor-spec" href="/docs/architecture" />
```

放在 `<head>` 里，可写多条。它驱动预览站的 spec 徽标与「相关原型」反查，
并受 `checkLinks` 可达性校验。

| 写法 | 结果 |
|------|------|
| `<link rel="spec-anchor-spec" href="/docs/architecture" />` | ✅ |
| 同上，但目标文档不存在 | ❌ `verify` 报错（链接不可达） |
| `<a href="/docs/architecture">规格</a>`（可见链接） | ❌ 不被识别为 spec 声明 |
| 完全省略 | ⚠️ 有 CLI 时页面可用但无徽标；无 CLI 时**这是正确做法** |

**`index.html` 例外**：导航页不绑定单一规格，刻意不声明 —— 不要"顺手补上"。

## 3. 路径必须相对（总是适用）

| 页面位置 | 正确 | 错误 |
|----------|------|------|
| `prototypes/foo.html` | `shared/tokens.css` | ~~`/shared/tokens.css`~~ · ~~`/content/prototypes/shared/…`~~ |
| `prototypes/flows/foo.html` | `../shared/tokens.css` | ~~`shared/tokens.css`~~ |

**为什么**：绝对路径在 `spec-anchor dev` 下能过，但 `file://` 裸开（双击打开）会失败 ——
而"双击就能看"是本技能的核心约束。同规则适用于 `shared/assets/…`。

## 4. 不用 bundler / npm（总是适用）

- **不要预建 `shared/*.js`**：至少两页需要同一段行为才抽到 `shared/`；只有一页用就写在该页 `<script>`
- 不引入构建步骤、不装依赖 —— 原型的价值之一是零配置可跑
- **不要依赖 CDN**：离线打开会静默变形。字体、图标、脚本一律内联或本地相对路径

## 无 CLI 手工自检清单

没有 `verify` 时，逐条过一遍：

- [ ] 双击打开能正常渲染（不是空白页、不是 404）
- [ ] 文件是**单个** `.html`，没有同目录依赖，没有 `shared/` 之类的外部引用
- [ ] 没有绝对路径（`/…`、`http://localhost/…`）
- [ ] 没有外部网络依赖（CDN 字体 / 图标 / 脚本）
- [ ] 每个交互按钮逐个点过，状态面板跟着变
- [ ] 边界序列手动走过一遍（对应「引导式走查」里的场景）

## scaffold 标记

用 `scaffold prototypes` 铺入的文件里带有 `spec-anchor:scaffold 未适配` 之类标记注释，
标记的是"还没按本项目改造过"。**完成定制后删掉标记。**
