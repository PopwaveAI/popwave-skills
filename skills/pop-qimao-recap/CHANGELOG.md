# Changelog

## 2.0.2 | 2026-12-09

- 明确 `chapterId`/`plot.chapterId` 使用 `chNNN`，补最小章节快照 JSON 示例。
- 无 `popwave_project_site_read` 时只报告 update 回执，不声称已回读；避免重复提交同一章快照。

## 2.0.1 | 2026-12-09

- 移除无生成步骤的 characters.json 输出声明；人物核对改为索引或总控角色。
- 明确本地 recap 到总控快照的扁平字段映射与写后回读，避免事实、伏笔和人物状态被过滤。
- 统一三位补零章号，只读当前正文稿。
