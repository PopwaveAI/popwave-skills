# 来源与转换记录

- 来源仓库：https://github.com/tance-mang/chinese-webnovel-skills
- 来源 commit：`7e797ec9d4fcdd240db1039da8bea77beb86b5df`
- 许可：MIT（Copyright (c) 2026 tance-mang），原件见 `LICENSE-tance-mang`
- 抓取日期：2026-12-07
- 转换方式：保留原文方法与结构；只打包本包 workflow 引用的 references；不包含脚本、网络与 shell 能力

## Workflow 来源

| 本包文件 | 上游路径 | 改动 |
|:--|:--|:--|
| `workflows/idea.md` | `skills/idea/SKILL.md` | 去掉 Claude 命令写法；把包外技能提示改成中性表述 |
| `workflows/outline.md` | `skills/outline/SKILL.md` | 去掉 `/webnovel:*` 命令；把 `expand`/`memory` 等包外技能提示改为本包 workflow 或项目档案 |
| `workflows/character.md` | `skills/character/SKILL.md` | 把 `name`/`human`/`dialogue` 等包外技能提示改成 references 或中性表述 |
| `workflows/start.md` | `skills/expand/SKILL.md` | 上游 `start` 是面向 30+ 技能的全局路由，收进本包会指向不存在的 workflow；改用同仓库的 `expand`（正文扩写），职责改为「写开篇/第一章正文」，文件名保留 `start` 与入口路由一致 |
| `workflows/hook.md` | `skills/hook/SKILL.md` | 把 `expand` 改为本包 `start`；`review` 改为配套包提示 |

## References 来源

以下文件均复制自上游 `references/`，内容未改：

`author-led-workflow.md`、`channel-guide.md`、`genre-library.md`、`goldfinger-types.md`、`hook-library.md`、`human-texture.md`、`length-standards.md`、`name-library.md`、`platform-profiles.md`、`title-library.md`、`trope-library.md`

## 未包含

- 上游 `scripts/`、`cli/`、`integrations/`、`tools/`、`tests/`。
- 上游 `skills/start`（全局导航）、`skills/goldfinger`、`skills/title`、`skills/world` 等未收进本包的技能。
- 未修改上游正文的方法与判断标准；只做路径、触发方式与平台字段适配。
