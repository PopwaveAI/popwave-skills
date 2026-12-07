# 来源与改动说明

- 上游仓库：https://github.com/jtydhr88/screenwriting-skills
- 上游 commit：`81110874ee98d4415f86efb8310e06b0e778e2d9`
- 上游许可：MIT（见 `LICENSE-jtydhr88`）
- 抓取日期：2026-12-08

## 引入路径

| 本包文件 | 上游路径 |
| --- | --- |
| `screenwriting-series-pack/workflows/sw-character-bio/reference.md` | `.import-cache/repos/screenwriting/plugins/screenwriting/skills/sw-character-bio/reference.md` |
| `screenwriting-series-pack/workflows/sw-character-bio/SKILL.md` | `.import-cache/repos/screenwriting/plugins/screenwriting/skills/sw-character-bio/SKILL.md` |
| `screenwriting-series-pack/workflows/sw-series-engine-bible/reference-documents.md` | `.import-cache/repos/screenwriting/plugins/screenwriting/skills/sw-series-engine-bible/reference-documents.md` |
| `screenwriting-series-pack/workflows/sw-series-engine-bible/reference-samples.md` | `.import-cache/repos/screenwriting/plugins/screenwriting/skills/sw-series-engine-bible/reference-samples.md` |
| `screenwriting-series-pack/workflows/sw-series-engine-bible/reference.md` | `.import-cache/repos/screenwriting/plugins/screenwriting/skills/sw-series-engine-bible/reference.md` |
| `screenwriting-series-pack/workflows/sw-series-engine-bible/SKILL.md` | `.import-cache/repos/screenwriting/plugins/screenwriting/skills/sw-series-engine-bible/SKILL.md` |
| `screenwriting-series-pack/workflows/sw-series-structure/reference.md` | `.import-cache/repos/screenwriting/plugins/screenwriting/skills/sw-series-structure/reference.md` |
| `screenwriting-series-pack/workflows/sw-series-structure/SKILL.md` | `.import-cache/repos/screenwriting/plugins/screenwriting/skills/sw-series-structure/SKILL.md` |
| `screenwriting-series-pack/workflows/sw-writers-room/reference.md` | `.import-cache/repos/screenwriting/plugins/screenwriting/skills/sw-writers-room/reference.md` |
| `screenwriting-series-pack/workflows/sw-writers-room/SKILL.md` | `.import-cache/repos/screenwriting/plugins/screenwriting/skills/sw-writers-room/SKILL.md` |
| `screenwriting-series-pack/workflows/sw-series-case-studies/reference-asia.md` | `.import-cache/repos/screenwriting/plugins/screenwriting/skills/sw-series-case-studies/reference-asia.md` |
| `screenwriting-series-pack/workflows/sw-series-case-studies/reference-pilots.md` | `.import-cache/repos/screenwriting/plugins/screenwriting/skills/sw-series-case-studies/reference-pilots.md` |
| `screenwriting-series-pack/workflows/sw-series-case-studies/reference.md` | `.import-cache/repos/screenwriting/plugins/screenwriting/skills/sw-series-case-studies/reference.md` |
| `screenwriting-series-pack/workflows/sw-series-case-studies/SKILL.md` | `.import-cache/repos/screenwriting/plugins/screenwriting/skills/sw-series-case-studies/SKILL.md` |
| `screenwriting-series-pack/workflows/sw-chinese-series-practice/reference-cases.md` | `.import-cache/repos/screenwriting/plugins/screenwriting/skills/sw-chinese-series-practice/reference-cases.md` |
| `screenwriting-series-pack/workflows/sw-chinese-series-practice/reference-rules.md` | `.import-cache/repos/screenwriting/plugins/screenwriting/skills/sw-chinese-series-practice/reference-rules.md` |
| `screenwriting-series-pack/workflows/sw-chinese-series-practice/reference-samples.md` | `.import-cache/repos/screenwriting/plugins/screenwriting/skills/sw-chinese-series-practice/reference-samples.md` |
| `screenwriting-series-pack/workflows/sw-chinese-series-practice/reference.md` | `.import-cache/repos/screenwriting/plugins/screenwriting/skills/sw-chinese-series-practice/reference.md` |
| `screenwriting-series-pack/workflows/sw-chinese-series-practice/SKILL.md` | `.import-cache/repos/screenwriting/plugins/screenwriting/skills/sw-chinese-series-practice/SKILL.md` |
| `screenwriting-series-pack/workflows/succession-series-writing/reference.md` | `.import-cache/repos/screenwriting/plugins/screenwriting/skills/succession-series-writing/reference.md` |
| `screenwriting-series-pack/workflows/succession-series-writing/SKILL.md` | `.import-cache/repos/screenwriting/plugins/screenwriting/skills/succession-series-writing/SKILL.md` |
| `screenwriting-series-pack/workflows/sw-american-case-studies/reference.md` | `.import-cache/repos/screenwriting/plugins/screenwriting/skills/sw-american-case-studies/reference.md` |
| `screenwriting-series-pack/workflows/sw-american-case-studies/SKILL.md` | `.import-cache/repos/screenwriting/plugins/screenwriting/skills/sw-american-case-studies/SKILL.md` |

## 改动

- 按固定 commit 抓取，只引入 Markdown/YAML/TXT 文本文件。
- 未引入脚本、图片、测试、示例与构建产物。
- 场景包外层路由 `SKILL.md` 为本仓库改写；workflow 保留上游正文，仅按需调整入口名称。
- 卡面与详情字段见 `skill.json`。

## 未包含

- 上游仓库中未列入本包的文件与目录。
