# 逻辑 / 状态原型

问题形态：**「这个逻辑或状态模型手感对吗？」**

产出：**一个**自包含、零依赖的 HTML 文件。

- 位置：`<prototypesPath>/<topic>-prototype.html`（无 CLI 时用 `prototypes/`）
- **不引用任何外部资产** —— 样式内联，逻辑内联。这是基线，不依赖 `shared/tokens.css`、不依赖 CLI

## 必备四块

1. **可见的引言**
   一段话写清**本原型要回答的确切问题**。不是功能描述 —— 是问题。
   例：「撤销后重做栈是否会在跨分支编辑时错乱？」

2. **状态面板**
   人可读的当前内部状态。**不是裸 JSON dump** —— 要能一眼看出结构变化。
   例：把栈画成有顺序的块列表，标出栈顶 / 游标位置。

3. **自由操作按钮**
   每个动作 / 事件一个按钮，**可任意顺序**触发状态迁移。
   目的：让人乱按也能感知边界，而不是只走预设路径。

4. **引导式走查**
   tab 化的场景，每个覆盖一个棘手边界，按步骤给按钮。
   目的：把"难想到的序列"固化成可重复的演示。

## 可移植约束（关键）

核心逻辑（reducer / 状态机 / 纯函数）放在**不引用 DOM** 的纯净 `<script>` 块里。
验证通过后可以**直接搬进生产代码**，不需要重写。

```html
<script>
  // 纯逻辑：不碰 DOM，不碰 window，输入 → 输出
  function reduce(state, event) {
    switch (event.type) {
      case 'push': return { stack: [...state.stack, event.value], cursor: state.stack.length };
      default: return state;
    }
  }
</script>

<script>
  // 渲染与交互：只在这里碰 DOM
  function render(state) { /* … */ }
</script>
```

## 基线样板（自包含，无任何外部依赖）

**这是默认形态** —— 无 CLI、无脚手架、无 `DESIGN.md` 的项目里照样能跑：

```html
<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8" />
  <title>撤销栈跨分支编辑 —— 探路原型</title>
  <style>
    body { font: 14px/1.6 system-ui, sans-serif; margin: 0; padding: 24px; }
    h1 { font-size: 18px; }
    #state { padding: 12px; border: 1px solid #cbd5e1; border-radius: 8px; min-height: 64px; }
    #state .block { display: inline-block; padding: 4px 8px; margin: 2px; background: #e2e8f0; border-radius: 4px; }
    #state .cursor { outline: 2px solid #2563eb; }
    button { margin: 2px; padding: 6px 10px; }
  </style>
</head>
<body>
  <h1>问题</h1>
  <p>撤销后重做栈是否会在跨分支编辑时错乱？</p>

  <h2>当前状态</h2>
  <div id="state"></div>

  <h2>自由操作</h2>
  <div id="actions"></div>

  <h2>引导走查</h2>
  <div id="walkthrough"></div>

  <script>
    // 纯逻辑块：不引用 DOM
    function reduce(state, event) {
      switch (event.type) {
        case 'push': return { stack: [...state.stack, event.value], cursor: state.stack.length };
        case 'undo': return { ...state, cursor: Math.max(0, state.cursor - 1) };
        default: return state;
      }
    }
  </script>
  <script>
    // 渲染块：只在这里碰 DOM
    let state = { stack: [], cursor: 0 };
  </script>
</body>
</html>
```

## 增强件（仅当项目装了 spec-anchor）

项目已有脚手架时，可以额外做两件事。**两者都可省略**：

```html
<link rel="stylesheet" href="shared/tokens.css" />
<link rel="spec-anchor-spec" href="/docs/topics/editor/undo-stack" />
```

- 用 `shared/tokens.css` 的 `sa-*` 类替代内联样式 —— 视觉与项目一致
- 声明 spec 链接 → 预览站出现 spec 徽标与「相关原型」反查；
  目标必须是**真实的 `docs/` 路径**，否则 `verify` 报链接不可达

细则与无 CLI 的降级做法见 [engine-contract.md](engine-contract.md)。
