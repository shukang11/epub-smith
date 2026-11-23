# 打包、校验与发布

## 范围

定义渲染产物如何封装为 EPUB、如何执行可选校验，以及维护者如何构建、测试和发布分发产物。

不涉及 CLI 参数组织（见 [CLI 契约](../cli/)）、输入解析（见 [解析规则](../rules/)）或 XHTML 与 CSS 视觉规则（见 [模板与样式](../styling/)）。

## 行为契约

| 页面 | 负责的事实 |
|------|------------|
| [EPUB 包结构](./01-epub-package.md) | 渲染产物、ZIP 条目、mimetype、manifest、spine 与目录文件 |
| [校验、构建与发布](./02-validation-build-release.md) | `--check`、epubcheck、构建、测试、发布与分发 |

主路径为：渲染产物 → EPUB 打包 → 可选校验 → 分发产物。

## 失败与边界

- ZIP 顺序、EPUB 容器和 OPF 约束见 [EPUB 包结构](./01-epub-package.md)。
- epubcheck、Java、构建和跨平台发布边界见 [校验、构建与发布](./02-validation-build-release.md)。
- `--check` 的命令行入口见 [CLI 契约](../cli/)。

## 相关链接

- [CLI 契约](../cli/)
- [解析规则](../rules/)
- [模板与样式](../styling/)
- [架构总图](../../architecture.md)
