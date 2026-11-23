# EPUB 包结构

## 范围

定义 XHTML、CSS 和元数据如何组成 EPUB 容器，以及 ZIP、manifest、spine 和目录文件的结构契约。

## 行为契约

### 渲染产物

| 产物 | 说明 |
|------|------|
| `chapter_NNN.xhtml` | Tera 模板渲染章节，`.container` 包裹标题与段落 |
| `cover.xhtml` | 封面页，使用封面时生成并置于 spine 首位 |
| `nav.xhtml` | EPUB3 目录 |
| `toc.ncx` | EPUB2 兼容目录，navMap 为一层结构，章节链接补零 |
| `style.css` | 默认或 `--style` 自定义样式 |
| `content.opf` | manifest / spine / guide，注册封面与 NCX |
| `mimetype` + `META-INF/container.xml` | EPUB 容器入口文件 |

### 打包流程

1. `mimetype` 为首个 ZIP 条目，内容为 `application/epub+zip`，且 Stored 无压缩。
2. 其余文件使用 Deflate 压缩。
3. 所有产物打包为 `.epub`。
4. `--check` 时交给 epubcheck 校验，校验行为见 [校验、构建与发布](./02-validation-build-release.md)。

## 失败与边界

- `mimetype` 不是首个 ZIP 条目或不是 Stored 时，生成的 EPUB 不符合规范，阅读器可能拒绝打开。
- 渲染产物的页面结构和样式由 [模板与样式](../styling/) 定义，本页只定义它们进入 EPUB 后的容器结构。

## 相关链接

- [校验、构建与发布](./02-validation-build-release.md)
- [模板与样式](../styling/)
- [CLI 契约](../cli/)
