# Agent Note: Topic 入口页与补充规格页

Status: implemented

## Problem

四个 topic 的 `00-index.md` 同时承担范围说明、完整行为契约和操作细节。目录只能显示抽象的 topic 名称，读者难以快速判断细节分别在哪里，页面也不利于独立演进。

## Alternatives considered

- 保持单文件：目录简单，但入口页过重，细节边界不清。
- 拆成更多一级 topic：导航更细，但会扩大跨 topic 链接和登记成本。
- 保留一级 topic，入口页做地图，细节下沉到补充页：改善可扫描性，同时保持现有领域边界。

## Decision

保留 `cli`、`rules`、`styling`、`delivery` 四个 topic。每个 `00-index.md` 只承担范围、补充页地图、失败边界和相关链接；命令参考、工作流、解析、样式、封面、EPUB 包结构及发布流程分别下沉到语义明确的 `01-` / `02-` 页面。

## Consequences

- 入口页可以快速回答“这个 topic 管什么、细节在哪里”。
- 补充页成为各自契约的事实来源，入口页只导航和链接。
- 一级 topic 名称和 architecture 登记保持稳定，后续仍可根据真实边界决定是否拆分一级 topic。
