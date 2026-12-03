# 典型工作流

## 范围

定义 CLI 的常用端到端操作路径。参数完整定义见 [命令与参数参考](./01-command-reference.md)。

## 行为契约

### 先诊断再转换

复杂文本建议先诊断章节质量，再按诊断建议转换：

```bash
epub-smith doctor my_book.txt -r rules.toml
epub-smith convert my_book.txt -r rules.toml -o book.epub
```

### 快照工作流

保存章节结构后可手动调整 JSON，再从快照生成 EPUB：

```bash
epub-smith snapshot save draft.txt -o draft.json
epub-smith snapshot load draft.json -o revised.epub
```

`snapshot load` 不需要原始 TXT；快照包含元数据与章节内容。

### 多文件与 STDIN

多个输入按命令行顺序合并；`-` 表示从 STDIN 读取：

```bash
epub-smith convert ch1.txt ch2.txt ch3.txt -o book.epub
cat novel.txt | epub-smith convert - -o novel.epub
```

### 离线默认封面

```bash
epub-smith convert my_book.txt --cover auto
```

该模式不需要网络或 AI 模型；封面行为见 [封面](../styling/02-cover.md)。

## 失败与边界

- 复杂章节格式应先使用 `doctor` 和 `preview` 确认解析结果，再生成 EPUB。
- 快照手动编辑必须保持快照结构有效；加载失败时不会生成 EPUB。
- STDIN 输入不能依赖输入文件名获取元数据，应使用 `--title` 和 `--author` 明确指定。

## 相关链接

- [命令与参数参考](./01-command-reference.md)
- [解析规则](../rules/)
- [封面](../styling/02-cover.md)
