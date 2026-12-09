# Changelog

## 2.4.2 | 2026-12-09

- 移除没有生成步骤和消费者的 `.popwave/metrics/characters.json` 输出声明；`recap.json` 保留为带证据的本地富结构。
- 明确本地 recap 到 `pages.snapshots` 的字段投影：事实、伏笔和人物状态按总控接受的字符串数组/扁平对象提交，避免对象被过滤。
- 增加快照写后回读校验；章号统一三位补零，只读 `正文/chNNN.md` 当前稿，不读 `.popwave/backups/` 备份。
