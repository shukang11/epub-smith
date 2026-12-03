# 命令与参数参考

## 范围

定义 `epub-smith` 的全局选项、子命令、参数类型和默认值。本页是 CLI 参数的唯一事实来源。

## 行为契约

### 全局选项

全局选项置于子命令之前：

| 选项 | 描述 |
|------|------|
| `-v, --verbose` | 显示详细日志 |
| `--debug` | 启用性能分析，显示各阶段耗时 |
| `--lang <语言>` | 指定输出语言（如 `en`、`zh-CN`） |

### 子命令一览

| 子命令 | 作用 |
|--------|------|
| `doctor` | 转换前诊断输入文本的章节质量，输出问题分类、证据样本与建议命令 |
| `convert` | TXT → EPUB（默认命令） |
| `template export` | 导出默认模板（style.css / preview.html / cover.svg / README.md）到目录 |
| `snapshot save` | 将章节结构保存为 JSON 快照（含元数据与章节内容） |
| `snapshot load` | 从快照生成 EPUB，无需原始 TXT |
| `preview outline` | 打印检测到的章节大纲 |
| `preview dry-run` | 显示详细章节结构（章节号、行号等），不生成 EPUB |

### convert 选项

| 选项 | 简写 | 类型 | 描述 | 默认值 |
|------|------|------|------|--------|
| `<INPUT>` | - | 路径 | 输入 TXT 文件或目录，多个输入按序合并；`-` 表示 STDIN | - |
| `--rules` | `-r` | 文件路径 | 规则文件路径 | 内置默认规则 |
| `--output` | `-o` | 文件路径 | 输出 EPUB 路径 | `book.epub` |
| `--encoding` | `-e` | 字符串 | 强制输入编码 | 自动探测 |
| `--title` | - | 字符串 | 指定书名 | 从文件名获取 |
| `--author` | - | 字符串 | 指定作者 | `Unknown` |
| `--cover` | - | 路径或 `auto` | 封面图片，或 `auto` 自动生成默认封面 | 无封面 |
| `--language` | - | 字符串 | 书籍语言 | `zh-CN` |
| `--check` | - | 标志 | 调用 epubcheck 校验 | `false` |
| `--style` | - | 文件路径 | 自定义 CSS 样式文件 | 默认样式 |

### doctor 选项

| 选项 | 简写 | 类型 | 描述 | 默认值 |
|------|------|------|------|--------|
| `<INPUT>` | - | 路径 | 输入 TXT 文件或目录；`-` 表示 STDIN | - |
| `--rules` | `-r` | 文件路径 | 规则文件路径 | - |
| `--encoding` | `-e` | 字符串 | 强制输入编码 | 自动探测 |
| `--max-samples` | - | 数字 | 每类问题输出样本上限 | `5` |

### snapshot / preview 选项

- `snapshot save <INPUT> -o <FILE>`：`-o` **必需**；`-r` 可选。
- `snapshot load <FILE>`：`-o`（默认 `book.epub`）、`-r`、`--title`、`--author`（默认取快照值）、`--language`（默认 `zh-CN`）、`--check`、`--style`、`--cover`。
- `preview outline <INPUT>` / `preview dry-run <INPUT>`：`-r` 可选。

## 失败与边界

- `--verbose`、`--debug`、`--lang` 必须放在子命令之前，否则不生效。
- `snapshot save` 缺少 `-o` 时退出并报错。
- 缺失或非法规则文件由加载阶段报错，转换不继续；字段语义见 [解析规则](../rules/)。
- 非 UTF-8 输入需 `--encoding` 指定，否则按自动探测结果解码。
- `--check` 优先使用当前目录的 `epubcheck.jar`，其次使用 PATH 上的 `epubcheck`；均不可用时给出安装指引。
- `--cover auto` 依赖系统中文字体，跨设备渲染可能不同；细节见 [封面](../styling/02-cover.md)。

## 相关链接

- [典型工作流](./02-workflows.md)
- [解析规则](../rules/)
- [模板与样式](../styling/)
- [打包、校验与发布](../delivery/)
