# 脚手架资产与「清理后回起点」

> **适用前提**：项目使用了 spec-anchor 脚手架（执行过 `spec-anchor scaffold prototypes`）。
> 未安装 CLI 的项目**不需要**本文件 —— 自包含单文件即可，见 [engine-contract.md](engine-contract.md)。

## 资产角色

`spec-anchor scaffold prototypes` 铺入原型资产；根 `DESIGN.md` 由 `spec-anchor scaffold design` **单独**铺入
（两条命令互不依赖）。铺入用的策略都是 `writeIfAbsent` —— **只写不覆盖**：

| 路径 | 角色 |
|------|------|
| `prototypes/_template.html` | 新屏骨架。复制它，改 `<title>`、spec 链接与内容 |
| `prototypes/shared/tokens.css` | 设计 token 与 `sa-*` 类；样式只从这里取 |
| `prototypes/shared/assets/` | 占位图 |
| `prototypes/index.html` | 原型目录入口（站点地图）。**刻意不声明** `rel="spec-anchor-spec"` —— 导航页不绑定单一规格 |
| 根 `DESIGN.md`（由 `scaffold design` 铺） | 设计 + Screen 思考的**单一事实源**；无 UI 项目不需要它 |

全部资产的最终归属都是**项目**。

## 权威顺序（重要）

1. **项目里那份是权威。** 项目可以随意定制 `DESIGN.md`、`tokens.css`、`index.html`、`_template.html`。
2. **引擎里那份是起点 / backup。** 它是 pristine 初始版，铺入之后就不再被读取，也不与项目同步。
3. **本 skill 不携带这些内容的副本**，只描述结构与用法 —— 内容全世界只有一份，避免两处漂移。

推论：项目里的那份与引擎那份**不同是正常的**，不是需要修的偏差。不要试图把它们对齐。

## 清理后回起点

`writeIfAbsent` 只写不覆盖 ⇒ **删掉哪一份，重跑对应 `scaffold` 命令就补回哪一份**，项目其余定制不受影响：

```bash
rm DESIGN.md                                  # 或 prototypes/index.html、_template.html、tokens.css
spec-anchor scaffold prototypes               # 补原型资产
spec-anchor scaffold design                   # 补 DESIGN.md
```

这就是「清理项目后用初始脚手架重新起步」的机制，也是 `scaffold` 的第二个理由（第一个是按需创建）。
原文出处：`DESIGN.md` 模板第一章 1.6 / 1.7。

## 结构导航（内容一律以项目文件为准）

### `DESIGN.md` 骨架

第一章 定制工作流 → 第二章 通用执行规则（产品无关）→ 第三章 产品专属规范
（设计原则 / 视觉 Token / 组件状态映射 / 文案 / 动效 / 无障碍 / 主题映射）

- 按**第一章**定制；第三章是骨架，定制时按项目定位填充
- 定制完成标准：无 `<…>` 占位残留、每个 Token 至少被使用 2 处、亮暗主题都定义
- 第三章 token 定完要**同步写进** `prototypes/shared/tokens.css`（本文件定语义与值，tokens.css 提供实现）
- 无 UI 的项目（纯服务 / CLI / 库）**直接删除本文件**（第一章 1.6 给了判据）；`verify` 不要求它存在
- 定制完成后删掉文件顶部的 scaffold 标记注释

### `shared/tokens.css` 提供什么

| 类别 | 变量 |
|------|------|
| 颜色 | `--sa-bg`、`--sa-surface`、`--sa-text`、`--sa-muted`、`--sa-border`、`--sa-primary`、`--sa-primary-contrast`、`--sa-danger` |
| 间距（8pt 网格） | `--sa-space-1` ~ `--sa-space-8` |
| 圆角 / 字体 / 字号 | `--sa-radius`、`--sa-font`、`--sa-text-sm`、`--sa-text-base`、`--sa-text-lg` |
| 触控热区 | `--sa-tap-target` |

类：`.sa-screen`、`.sa-main`、`.sa-card`、`.sa-btn`(`--primary` / `--secondary`)、`.sa-field`。

**变量名以本表为索引，值与完整定义以项目 `shared/tokens.css` 为准。**

### Screen 思考六问

动手前先回答（原文：`DESIGN.md` 第二章 2.8）：
**目标** · **用户与入口** · **主要状态**（空 / 加载 / 错误 / 极端数据）· **关键交互** · **对应规格**
