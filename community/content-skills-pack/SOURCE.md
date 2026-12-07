# 来源与改动说明

- 上游仓库：https://github.com/artemnovitckii/content-skills
- 上游 commit：`1c6e909c975b15d80f6ffcb0e2b60904b7da6656`
- 上游许可：MIT（见 `LICENSE-artemnovitckii`）
- 抓取日期：2026-12-08

## 引入路径

| 本包文件 | 上游路径 |
| --- | --- |
| `workflows/anti-ai-writing/SKILL.md` | `repos/content-skills/anti-ai-writing/SKILL.md` |
| `workflows/dumbify/SKILL.md` | `repos/content-skills/dumbify/SKILL.md` |
| `workflows/storytelling/SKILL.md` | `repos/content-skills/storytelling/SKILL.md` |
| `workflows/viral-hooks/SKILL.md` | `repos/content-skills/viral-hooks/SKILL.md` |
| `references/voice-dna.md` | `repos/content-skills/voice-dna/README.md` |

## 改动

- 按固定 commit 抓取，只引入 Markdown/YAML/TXT 文本文件。
- 未引入脚本、图片、测试、示例与构建产物。
- 场景包外层路由 `SKILL.md` 为本仓库改写；workflow 保留上游正文，仅按需调整入口名称。
- 卡面与详情字段见 `skill.json`。

## 未包含

- 上游仓库中未列入本包的文件与目录。
