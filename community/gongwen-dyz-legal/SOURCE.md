# 来源与改动说明

- 上游仓库：https://github.com/duyunzhoudyz/dyz-gongwen-skills
- 上游 commit：`635ea7215f192476ae871bb5bf90962d460c391e`
- 上游许可：NOASSERTION（见 `LICENSE-duyunzhoudyz`）
- 抓取日期：2026-12-08

## 引入路径

| 本包文件 | 上游路径 |
| --- | --- |
| `workflows/gongwen.md` | `repos/dyz/dist/prompts-lite/gongwen.md` |
| `workflows/gongwen-brief.md` | `repos/dyz/dist/prompts-lite/gongwen-brief.md` |
| `workflows/gongwen-draft.md` | `repos/dyz/dist/prompts-lite/gongwen-draft.md` |
| `workflows/gongwen-polish.md` | `repos/dyz/dist/prompts-lite/gongwen-polish.md` |
| `workflows/gongwen-review.md` | `repos/dyz/dist/prompts-lite/gongwen-review.md` |
| `workflows/gongwen-title.md` | `repos/dyz/dist/prompts-lite/gongwen-title.md` |
| `workflows/gongwen-speech.md` | `repos/dyz/dist/prompts-lite/gongwen-speech.md` |
| `workflows/gongwen-data.md` | `repos/dyz/dist/prompts-lite/gongwen-data.md` |
| `workflows/gongwen-format.md` | `repos/dyz/dist/prompts-lite/gongwen-format.md` |
| `workflows/gongwen-humanize.md` | `repos/dyz/dist/prompts-lite/gongwen-humanize.md` |
| `workflows/gongwen-minutes.md` | `repos/dyz/dist/prompts-lite/gongwen-minutes.md` |
| `workflows/gongwen-report.md` | `repos/dyz/dist/prompts-lite/gongwen-report.md` |

## 改动

- 按固定 commit 抓取，只引入 Markdown/YAML/TXT 文本文件。
- 未引入脚本、图片、测试、示例与构建产物。
- 场景包外层路由 `SKILL.md` 为本仓库改写；workflow 保留上游正文，仅按需调整入口名称。
- 卡面与详情字段见 `skill.json`。

## 未包含

- 上游仓库中未列入本包的文件与目录。
- 备注：上游许可为 NOASSERTION，按用户要求先上线并保留来源；使用 dist/prompts-lite 纯提示词版本，未引入脚本。
