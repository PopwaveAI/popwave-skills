# 来源与改动说明

- 上游仓库：https://github.com/jtydhr88/screenwriting-skills
- 上游 commit：`81110874ee98d4415f86efb8310e06b0e778e2d9`
- 上游许可：MIT（见 `LICENSE-jtydhr88`）
- 抓取日期：2026-12-08

## 引入路径

| 本包文件 | 上游路径 |
| --- | --- |
| `screenwriting-core-pack/workflows/sw-workflow/reference.md` | `.import-cache/repos/screenwriting/plugins/screenwriting/skills/sw-workflow/reference.md` |
| `screenwriting-core-pack/workflows/sw-workflow/SKILL.md` | `.import-cache/repos/screenwriting/plugins/screenwriting/skills/sw-workflow/SKILL.md` |
| `screenwriting-core-pack/workflows/sw-workflow/terms.md` | `.import-cache/repos/screenwriting/plugins/screenwriting/skills/sw-workflow/terms.md` |
| `screenwriting-core-pack/workflows/sw-premise-theme/reference.md` | `.import-cache/repos/screenwriting/plugins/screenwriting/skills/sw-premise-theme/reference.md` |
| `screenwriting-core-pack/workflows/sw-premise-theme/SKILL.md` | `.import-cache/repos/screenwriting/plugins/screenwriting/skills/sw-premise-theme/SKILL.md` |
| `screenwriting-core-pack/workflows/sw-story-structure/reference.md` | `.import-cache/repos/screenwriting/plugins/screenwriting/skills/sw-story-structure/reference.md` |
| `screenwriting-core-pack/workflows/sw-story-structure/SKILL.md` | `.import-cache/repos/screenwriting/plugins/screenwriting/skills/sw-story-structure/SKILL.md` |
| `screenwriting-core-pack/workflows/sw-scene-craft/reference.md` | `.import-cache/repos/screenwriting/plugins/screenwriting/skills/sw-scene-craft/reference.md` |
| `screenwriting-core-pack/workflows/sw-scene-craft/SKILL.md` | `.import-cache/repos/screenwriting/plugins/screenwriting/skills/sw-scene-craft/SKILL.md` |
| `screenwriting-core-pack/workflows/sw-dialogue/reference.md` | `.import-cache/repos/screenwriting/plugins/screenwriting/skills/sw-dialogue/reference.md` |
| `screenwriting-core-pack/workflows/sw-dialogue/SKILL.md` | `.import-cache/repos/screenwriting/plugins/screenwriting/skills/sw-dialogue/SKILL.md` |
| `screenwriting-core-pack/workflows/sw-character-conflict/reference.md` | `.import-cache/repos/screenwriting/plugins/screenwriting/skills/sw-character-conflict/reference.md` |
| `screenwriting-core-pack/workflows/sw-character-conflict/SKILL.md` | `.import-cache/repos/screenwriting/plugins/screenwriting/skills/sw-character-conflict/SKILL.md` |
| `screenwriting-core-pack/workflows/sw-genre-anatomy/reference-cases.md` | `.import-cache/repos/screenwriting/plugins/screenwriting/skills/sw-genre-anatomy/reference-cases.md` |
| `screenwriting-core-pack/workflows/sw-genre-anatomy/reference.md` | `.import-cache/repos/screenwriting/plugins/screenwriting/skills/sw-genre-anatomy/reference.md` |
| `screenwriting-core-pack/workflows/sw-genre-anatomy/SKILL.md` | `.import-cache/repos/screenwriting/plugins/screenwriting/skills/sw-genre-anatomy/SKILL.md` |
| `screenwriting-core-pack/workflows/sw-format-adaptation/reference.md` | `.import-cache/repos/screenwriting/plugins/screenwriting/skills/sw-format-adaptation/reference.md` |
| `screenwriting-core-pack/workflows/sw-format-adaptation/SKILL.md` | `.import-cache/repos/screenwriting/plugins/screenwriting/skills/sw-format-adaptation/SKILL.md` |
| `screenwriting-core-pack/workflows/sw-sitcom-comedy/reference.md` | `.import-cache/repos/screenwriting/plugins/screenwriting/skills/sw-sitcom-comedy/reference.md` |
| `screenwriting-core-pack/workflows/sw-sitcom-comedy/SKILL.md` | `.import-cache/repos/screenwriting/plugins/screenwriting/skills/sw-sitcom-comedy/SKILL.md` |
| `screenwriting-core-pack/workflows/sw-industry-business/reference.md` | `.import-cache/repos/screenwriting/plugins/screenwriting/skills/sw-industry-business/reference.md` |
| `screenwriting-core-pack/workflows/sw-industry-business/SKILL.md` | `.import-cache/repos/screenwriting/plugins/screenwriting/skills/sw-industry-business/SKILL.md` |

## 改动

- 按固定 commit 抓取，只引入 Markdown/YAML/TXT 文本文件。
- 未引入脚本、图片、测试、示例与构建产物。
- 场景包外层路由 `SKILL.md` 为本仓库改写；workflow 保留上游正文，仅按需调整入口名称。
- 卡面与详情字段见 `skill.json`。

## 未包含

- 上游仓库中未列入本包的文件与目录。
