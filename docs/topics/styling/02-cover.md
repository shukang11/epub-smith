# 封面

## 范围

定义 `--cover auto`、用户图片封面和封面模板的行为，包括生成尺寸、字体依赖和阅读器兼容性。

## 行为契约

| 方式 | 命令 | 说明 |
|------|------|------|
| 自动生成 | `--cover auto` | 内嵌 SVG 模板加书名/作者生成 PNG，离线且不需要模型 |
| 指定图片 | `--cover <文件>` | 直接使用 jpg/png/gif 封面图 |
| 不设置 | 省略 `--cover` | EPUB 无封面 |

自动封面使用 `cover.svg` 占位符：

| 占位符 | 说明 |
|--------|------|
| `{{ title_lines }}` | 书名自动切行，最多 3 行，每行不超过 14 字符 |
| `{{ author }}` | 作者 |

封面生成固定为 1600×2560（2:3.2），同时产出 `cover.xhtml` 并置于 spine 首位。

## 失败与边界

- 工具不自带字体，跨设备渲染可能不同；无中文字体时回退到通用字体。
- 封面渲染依赖系统中文字体，按 font-family 匹配 PingFang、Microsoft YaHei、Noto Sans CJK SC 等。
- `cover.svg` 是 XML，注释内不允许出现 `--` 序列。
- 当前 `--cover auto` 使用内嵌默认模板；自定义 `cover.svg` 作为生成源的 `--cover-template` 尚未开放。
- `linearGradient`、装饰线/点、字体和配色可在模板中调整，但模板接线仍以当前实现边界为准。

## 相关链接

- [CSS、页面结构与预览](./01-css-layout-and-preview.md)
- [CLI 契约](../cli/)
- [打包、校验与发布](../delivery/)
