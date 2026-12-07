# 来源与改动说明

- 上游仓库：https://github.com/PenglongHuang/chinese-novelist-skill
- 上游 commit：`15b6100ceb38b0cda3c0b8fc8934fa68da520cc7`
- 上游许可：MIT（见 `LICENSE-PenglongHuang`）
- 抓取日期：2026-12-08

## 引入路径

| 本包文件 | 上游路径 |
| --- | --- |
| `SKILL.md` | `repos/chinese-novelist/SKILL.md` |
| `references/flows/chapter-checklist.md` | `repos/chinese-novelist/references/flows/chapter-checklist.md` |
| `references/flows/chapter-state.md` | `repos/chinese-novelist/references/flows/chapter-state.md` |
| `references/flows/phase0-initialization.md` | `repos/chinese-novelist/references/flows/phase0-initialization.md` |
| `references/flows/phase1-layer1-core.md` | `repos/chinese-novelist/references/flows/phase1-layer1-core.md` |
| `references/flows/phase1-layer2-customize.md` | `repos/chinese-novelist/references/flows/phase1-layer2-customize.md` |
| `references/flows/phase1-layer3-title.md` | `repos/chinese-novelist/references/flows/phase1-layer3-title.md` |
| `references/flows/phase2-planning.md` | `repos/chinese-novelist/references/flows/phase2-planning.md` |
| `references/flows/phase3-writing.md` | `repos/chinese-novelist/references/flows/phase3-writing.md` |
| `references/flows/phase4-validation.md` | `repos/chinese-novelist/references/flows/phase4-validation.md` |
| `references/guides/chapter-guide.md` | `repos/chinese-novelist/references/guides/chapter-guide.md` |
| `references/guides/chapter-template.md` | `repos/chinese-novelist/references/guides/chapter-template.md` |
| `references/guides/character-building.md` | `repos/chinese-novelist/references/guides/character-building.md` |
| `references/guides/character-template.md` | `repos/chinese-novelist/references/guides/character-template.md` |
| `references/guides/content-expansion.md` | `repos/chinese-novelist/references/guides/content-expansion.md` |
| `references/guides/dialogue-writing.md` | `repos/chinese-novelist/references/guides/dialogue-writing.md` |
| `references/guides/hook-techniques.md` | `repos/chinese-novelist/references/guides/hook-techniques.md` |
| `references/guides/outline-template.md` | `repos/chinese-novelist/references/guides/outline-template.md` |
| `references/guides/plot-structures.md` | `repos/chinese-novelist/references/guides/plot-structures.md` |
| `references/guides/summary-template.md` | `repos/chinese-novelist/references/guides/summary-template.md` |
| `references/guides/title-guide.md` | `repos/chinese-novelist/references/guides/title-guide.md` |

## 改动

- 按固定 commit 抓取，只引入 Markdown/YAML/TXT 文本文件。
- 未引入脚本、图片、测试、示例与构建产物。
- 场景包外层路由 `SKILL.md` 为本仓库改写；workflow 保留上游正文，仅按需调整入口名称。
- 卡面与详情字段见 `skill.json`。

## 未包含

- 上游仓库中未列入本包的文件与目录。
- 备注：上游含书房可视化脚本，本包只保留提示词与流程文档；脚本步骤可跳过。
