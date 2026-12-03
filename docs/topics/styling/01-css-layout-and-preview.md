# CSS、页面结构与预览

## 范围

定义默认 CSS、自定义样式、XHTML 页面结构和 `preview.html` 的行为。

## 行为契约

### 默认样式方案

- 正文：首行缩进 `2em`、段后距 `0.95em`、两端对齐、`white-space: pre-line` 保留段内换行。
- 正文基准：衬线字体族、18px、行高 1.8。
- 章节标题：居中、深色，默认 CSS 为 1.45em 加全宽灰线。

### 样式自定义

`template export` 导出 `style.css`，编辑后用 `--style <文件>` 生效：

```bash
epub-smith convert novel.txt --style my_tpl/style.css -o out.epub
```

| 选择器 | 控制内容 |
|--------|----------|
| `body` | 全局字体族、字号、行高、文字/背景色 |
| `.container` | 章节/目录页内容容器：max-width、居中、内边距 |
| `h1.chapter-title` | 章节标题：字号、字重、对齐、字距、颜色 |
| `p.chapter-content` | 正文段落：首行缩进、段距、对齐、段内换行 |
| `.cover-page` | 封面页整体：居中、背景色 |
| `.cover-image` | 封面图：自适应宽度、不拉伸变形 |
| `nav#toc` | 目录导航：标题、列表、链接样式 |
| `@media print` | 打印/分页行为，每章分页 |

### 页面结构

```text
章节页：<body> > div.container > (h1.chapter-title + p.chapter-content)
目录页：<body> > div.container > nav#toc
封面页：<body.cover-page> > img.cover-image
```

### 预览页

`template export` 导出的 `preview.html` 用于在浏览器预览 `style.css` 效果，包含固定目录、翻页控件、示例封面和 6 个示例章节。它是静态快照，编辑 CSS 后需重新注入或导出。

## 失败与边界

- `max-width`、`margin`、`padding` 等布局属性在部分阅读器中可能被忽略；正文排版属性兼容性最好。
- `preview.html` 不会随外部 CSS 自动更新，需重新导出或注入。

## 相关链接

- [封面](./02-cover.md)
- [CLI 契约](../cli/)
- [打包、校验与发布](../delivery/)
