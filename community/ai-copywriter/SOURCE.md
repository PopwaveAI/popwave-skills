# 来源与改动说明

- 上游仓库：https://github.com/mikiarlo3/ai-copywriter
- 上游 commit：`08b53b1ad39887cd94cbaab61cac3b6aae2d8518`
- 上游许可：MIT（见 `LICENSE-mikiarlo3`）
- 抓取日期：2026-12-08

## 引入路径

| 本包文件 | 上游路径 |
| --- | --- |
| `SKILL.md` | `repos/ai-copywriter/SKILL.md` |
| `references/strategic-blog-template.md` | `repos/ai-copywriter/references/strategic-blog-template.md` |
| `references/linkedin-virality.md` | `repos/ai-copywriter/references/linkedin-virality.md` |

## 改动

- 按固定 commit 抓取，只引入 Markdown/YAML/TXT 文本文件。
- 未引入脚本、图片、测试、示例与构建产物。
- 场景包外层路由 `SKILL.md` 为本仓库改写；workflow 保留上游正文，仅按需调整入口名称。
- 卡面与详情字段见 `skill.json`。

## 未包含

- 上游仓库中未列入本包的文件与目录。
