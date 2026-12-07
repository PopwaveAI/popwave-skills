# 来源与改动说明

- 上游仓库：https://github.com/TanShilongMario/ArticleSkill
- 上游 commit：`9c1de25f62d859f365d24dc28dac276f386b2ec1`
- 上游许可：MIT（见 `LICENSE-TanShilongMario`）
- 抓取日期：2026-12-08

## 引入路径

| 本包文件 | 上游路径 |
| --- | --- |
| `workflows/README.md` | `api/article-skill/skills/README.md` |
| `workflows/作者配置模板.md` | `api/article-skill/skills/作者配置模板.md` |
| `workflows/作者配置示例.md` | `api/article-skill/skills/作者配置示例.md` |
| `workflows/公众号爆款写作.md` | `api/article-skill/skills/公众号爆款写作.md` |
| `workflows/写作辅助工具.md` | `api/article-skill/skills/写作辅助工具.md` |
| `workflows/去AI化润色.md` | `api/article-skill/skills/去AI化润色.md` |
| `workflows/快速参考.md` | `api/article-skill/skills/快速参考.md` |
| `workflows/文章创作工作流程.md` | `api/article-skill/skills/文章创作工作流程.md` |
| `workflows/深度认知写作.md` | `api/article-skill/skills/深度认知写作.md` |
| `workflows/热点分析工具.md` | `api/article-skill/skills/热点分析工具.md` |
| `workflows/系统说明.md` | `api/article-skill/skills/系统说明.md` |

## 改动

- 按固定 commit 抓取，只引入 Markdown/YAML/TXT 文本文件。
- 未引入脚本、图片、测试、示例与构建产物。
- 场景包外层路由 `SKILL.md` 为本仓库改写；workflow 保留上游正文，仅按需调整入口名称。
- 卡面与详情字段见 `skill.json`。

## 未包含

- 上游仓库中未列入本包的文件与目录。
