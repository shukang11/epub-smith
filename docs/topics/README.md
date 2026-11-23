# Topics 索引

**产品规格的唯一真源**在 `docs/topics/<kebab-case>/`。本页说明边界与字段含义；总图 [§4 新行为挂哪](../architecture.md#4-新行为挂哪) 只链到正式 topic。

## 边界

- 一个 topic = 一个可复述的产品问题域
- 跨 topic 只链接，不复述
- 禁止在 `docs/` 根再开「某 topic 的补充篇」

## Topic 与补充页

同一 topic 下可有多篇文档：入口固定为 `00-index.md`，只承担地图与边界；补充规格用 `01-<语义名>.md`、`02-<语义名>.md` 等（按文件名排序，可用 `nav.order` 微调）。每个补充页应拥有一个可独立演进的契约，而不是按篇幅切割。

## 新建 topic

1. 新建 `docs/topics/<kebab-case>/`，入口为 `00-index.md`
2. 在 `architecture.md` §4 增加一行并链到本 topic
3. 需要细则时按 `01-…md`、`02-…md` 追加补充页
