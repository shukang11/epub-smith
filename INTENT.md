# INTENT

## 一句话

EpubSmith（命令 `epub-smith` / `epbs`）是一个 Rust 写的 TXT → EPUB 命令行工具：把纯文本（文件、目录或 STDIN，可多文件合并）按可解释的规则解析、渲染、打包成结构固定的 EPUB，输出可预测，章节结构可复用。

## 要做的

- 只做 TXT → EPUB：解析（编码探测、正则分章、规则文件）→ 渲染（XHTML/CSS/OPF/NCX/nav）→ 打包，三步各管一段，不跨层。
- 输出可预测：同样的输入、规则与模板得到同样的 EPUB；章节结构可以用快照保存后重放。
- 封面默认离线：`--cover auto` 用内置 SVG 模板渲染 PNG，不联网、不依赖模型。
- 转换前可诊断：`doctor` 与 `preview` 在不改原文的前提下报出章节问题。
- 多语言：内置 en/zh 文案，`--lang` 控制输出语言。

## 不做的

- 不产出 EPUB 以外的格式；PDF、Kindle 等交给下游专业工具。
- 不把 AI 生图接进 CLI：`scripts/generate-cover.sh` 只是仓库里的可选脚本，需要自带 API 密钥。
- 暂不做（方向保留在 `.agents/notes/proposed/2026-08-11-roadmap.md`）：GUI、云服务集成、插件系统、规则市场。

## 一版稳定

- 「检查」全绿，并且「主链路」跑通一次：一份真实 TXT 转出的 EPUB 章节齐全（章节文件、nav 与 NCX 对得上），能被阅读器打开。

## 已定的方案

- 产品规格唯一真源在 `docs/topics/<kebab-case>/`，决策记在 `.agents/notes/`；`docs/` 的结构与写作约定见 `docs/AGENTS.md`。
- `docs/` 不设机械门禁：不要求固定节骨架、机写页与字数预算，靠评审与自审守。
- 发布按 `docs/topics/delivery/` 的流程：改版本号、跑检查、交叉编译多平台产物、GitHub Release 分发。

## 待澄清

