# 来源与改动说明

- 上游仓库：https://github.com/duyunzhoudyz/dyz-gongwen-skills
- 上游 commit：`635ea7215f192476ae871bb5bf90962d460c391e`
- 上游许可：NOASSERTION（见 `LICENSE-duyunzhoudyz`）
- 抓取日期：2026-12-08

## 引入路径

| 本包文件 | 上游路径 |
| --- | --- |
| `workflows/gongwen-profile.md` | `repos/dyz/dist/prompts-lite/gongwen-profile.md` |
| `workflows/gongwen-party.md` | `repos/dyz/dist/prompts-lite/gongwen-party.md` |
| `workflows/gongwen-hospital.md` | `repos/dyz/dist/prompts-lite/gongwen-hospital.md` |
| `workflows/gongwen-soe.md` | `repos/dyz/dist/prompts-lite/gongwen-soe.md` |
| `workflows/gongwen-university.md` | `repos/dyz/dist/prompts-lite/gongwen-university.md` |
| `workflows/gongwen-k12.md` | `repos/dyz/dist/prompts-lite/gongwen-k12.md` |
| `workflows/gongwen-grassroots.md` | `repos/dyz/dist/prompts-lite/gongwen-grassroots.md` |
| `workflows/gongwen-implement.md` | `repos/dyz/dist/prompts-lite/gongwen-implement.md` |
| `workflows/gongwen-rectify.md` | `repos/dyz/dist/prompts-lite/gongwen-rectify.md` |

## 改动

- 按固定 commit 抓取，只引入 Markdown/YAML/TXT 文本文件。
- 未引入脚本、图片、测试、示例与构建产物。
- 场景包外层路由 `SKILL.md` 为本仓库改写；workflow 保留上游正文，仅按需调整入口名称。
- 卡面与详情字段见 `skill.json`。

## 未包含

- 上游仓库中未列入本包的文件与目录。
- 备注：上游许可为 NOASSERTION，按用户要求先上线并保留来源；使用 dist/prompts-lite 纯提示词版本，未引入脚本。
