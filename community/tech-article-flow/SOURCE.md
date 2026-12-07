# 来源与改动说明

- 上游仓库：https://github.com/guage1029/guage-write-flow
- 上游 commit：`501ee83024caa4460807d291373c5fc9f2acdeb6`
- 上游许可：MIT（见 `LICENSE-guage1029`）
- 抓取日期：2026-12-08

## 引入路径

| 本包文件 | 上游路径 |
| --- | --- |
| `SKILL.md` | `repos/guage/skill/SKILL.md` |
| `references/ai-flavor-patterns.md` | `repos/guage/skill/references/ai-flavor-patterns.md` |
| `references/checklist.md` | `repos/guage/skill/references/checklist.md` |
| `references/fact-policy.md` | `repos/guage/skill/references/fact-policy.md` |
| `references/human-voice-policy.md` | `repos/guage/skill/references/human-voice-policy.md` |
| `references/persona.md` | `repos/guage/skill/references/persona.md` |
| `references/reader-payoff.md` | `repos/guage/skill/references/reader-payoff.md` |
| `references/research-config.md` | `repos/guage/skill/references/research-config.md` |
| `references/style-review.md` | `repos/guage/skill/references/style-review.md` |
| `references/style.md` | `repos/guage/skill/references/style.md` |
| `references/title-naming.md` | `repos/guage/skill/references/title-naming.md` |
| `references/workspace-config.md` | `repos/guage/skill/references/workspace-config.md` |

## 改动

- 按固定 commit 抓取，只引入 Markdown/YAML/TXT 文本文件。
- 未引入脚本、图片、测试、示例与构建产物。
- 场景包外层路由 `SKILL.md` 为本仓库改写；workflow 保留上游正文，仅按需调整入口名称。
- 卡面与详情字段见 `skill.json`。

## 未包含

- 上游仓库中未列入本包的文件与目录。
- 备注：上游部分调研与校验步骤依赖 Python 脚本；本包保留方法与参考，脚本步骤需由当前宿主自行完成。
