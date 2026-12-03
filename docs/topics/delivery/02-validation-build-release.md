# 校验、构建与发布

## 范围

定义 EPUB 校验、项目构建、测试、发布和分发流程。EPUB 容器结构见 [EPUB 包结构](./01-epub-package.md)。

## 行为契约

### EPUB 校验

`--check` 需要 Java 运行时：

- 优先使用当前目录的 `epubcheck.jar`。
- 其次使用 PATH 上的 `epubcheck` 命令。
- 均不可用时给出安装指引（https://github.com/w3c/epubcheck）。

### 构建

```bash
cargo build
cargo build --release
```

发布构建脚本为 `scripts/build-release.sh`，负责交叉编译各平台二进制并打压缩包。

### 发布流程

1. 更新 `Cargo.toml` 版本号。
2. 更新变更记录；迁移后的决策记入 `.agents/notes/`。
3. 运行质量检查与依赖安全扫描。
4. 运行 `scripts/build-release.sh`。
5. 创建并推送 Git 标签。
6. 在 GitHub Releases 上传压缩包并填写发布说明。
7. 下载验证：`./epub-smith --version` 与试转换。

### 分发

- `cargo install epub-smith`。
- GitHub Release 提供 macOS（arm64/amd64）、Linux（amd64）、Windows（amd64）压缩包。

### 测试策略

- 单元测试：编码处理、章节解析、XHTML 渲染、封面生成。
- 集成测试：完整转换流程，包括封面、NCX 和导航链接。
- 边界测试：空文件、无章节文件、非法规则文件。

## 失败与边界

- epubcheck 或 Java 不可用时，`--check` 给出安装指引；转换本身不失败。
- Windows、macOS、Linux 的发布二进制按平台分别构建，跨平台差异应通过试转换验证。

## 相关链接

- [EPUB 包结构](./01-epub-package.md)
- [CLI 契约](../cli/)
- [模板与样式](../styling/)
