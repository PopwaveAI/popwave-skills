# pop-qidian-outline

> 起点平台大纲技能 v1.0.0（2026-10-29）。

- 从 `pop-snow-seed` 复制内容并改名，首版与 snow 大纲总控一致。
- 只保留大纲角色；正文交给 `pop-qidian-write`。

## v1.0.1 | 2026-10-30

- 完整立项包改为 idea 一次生成，setting/outline 只在用户要求深化时调用。
- brief 三选一改为带 detail 的长方案卡，并标记 critical；超时不再自动选推荐。

## v1.0.2 | 2026-10-30

- 回滚 idea 一次生成完整立项包，恢复 idea → setting → outline 多次方案；避免单次输出撞模型额度。
- brief 仍保留 detail 长方案卡与 critical 标记。

## v1.0.3 | 2026-12-09

- 缺失题材资料只写当前项目 `素材/题材弹药/`，不回写安装包 `references/`。
- 明确下游读取本技能产出的相关文件，不再写“只读故事.md”。
- 保留起点 outline → write 与批量成稿的现行流程。
