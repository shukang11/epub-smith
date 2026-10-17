# 坏味道基线

Standards 轴在演进原则与项目约定都没覆盖到时用。发现的类别直接用下面的中文名，便于在提交 trailer 与历次审查之间比对同类问题。

| 类别 | 判法 |
|------|------|
| 晦涩命名（Mysterious Name） | 名字无法直观表达意图，读者要看实现才知道它做什么 |
| 重复代码（Duplicated Code） | 同一逻辑形态在多处出现，改一处必须记得改另一处 |
| 依恋情结（Feature Envy） | 函数过度访问另一个对象的数据，而不是自己的 |
| 数据泥团（Data Clumps） | 几个参数总是成群结队一起传递 |
| 基本类型偏执（Primitive Obsession） | 用原始 string / number 表示本该独立的领域概念 |
| 散弹式修改（Shotgun Surgery） | 一个逻辑特性的变动导致大量文件里散落的小修改 |
| 发散式修改（Divergent Change） | 一个模块经常因为多个不相干的原因被修改 |
| 过度抽象（Speculative Generality） | 为当前不存在的需求加泛化抽象与钩子 |
| 中间人（Middle Man） | 函数或类除了向下透传，没有实质功能 |
| 死代码（Dead Code） | 不再被调用、不再可达，或注释掉的代码 |
| 过期注释（Stale Comment） | 注释、文档或登记表的描述与实现不符 |
