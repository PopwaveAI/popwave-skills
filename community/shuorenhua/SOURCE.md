# 来源与改动说明

- 上游仓库：https://github.com/MrGeDiao/shuorenhua
- 上游 commit：`4eb81b4c0b74fbfe3017ab6b471d200022bf4c82`
- 上游许可：MIT（见 `LICENSE-MrGeDiao`）
- 抓取日期：2026-12-08

## 引入路径

| 本包文件 | 上游路径 |
| --- | --- |
| `SKILL.md` | `repos/shuorenhua/skills/shuorenhua/SKILL.md` |
| `references/revision.md` | `repos/shuorenhua/skills/shuorenhua/references/revision.md` |
| `references/editing-guide.md` | `repos/shuorenhua/skills/shuorenhua/references/editing-guide.md` |
| `references/examples.md` | `repos/shuorenhua/skills/shuorenhua/references/examples.md` |

## 改动

- 按固定 commit 抓取，只引入 Markdown/YAML/TXT 文本文件。
- 未引入脚本、图片、测试、示例与构建产物。
- 场景包外层路由 `SKILL.md` 为本仓库改写；workflow 保留上游正文，仅按需调整入口名称。
- 卡面与详情字段见 `skill.json`。

## 未包含

- 上游仓库中未列入本包的文件与目录。
