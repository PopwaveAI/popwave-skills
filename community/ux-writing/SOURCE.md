# 来源与改动说明

- 上游仓库：https://github.com/content-designer/ux-writing-skill
- 上游 commit：`98cacde4ba2dd10ed28df43a8d53eef1e321c539`
- 上游许可：MIT（见 `LICENSE-content-designer`）
- 抓取日期：2026-12-08

## 引入路径

| 本包文件 | 上游路径 |
| --- | --- |
| `ux-writing/references/accessibility-guidelines.md` | `.import-cache/repos/ux-writing/references/accessibility-guidelines.md` |
| `ux-writing/references/content-usability-checklist.md` | `.import-cache/repos/ux-writing/references/content-usability-checklist.md` |
| `ux-writing/references/patterns-detailed.md` | `.import-cache/repos/ux-writing/references/patterns-detailed.md` |
| `ux-writing/references/voice-chart-template.md` | `.import-cache/repos/ux-writing/references/voice-chart-template.md` |
| `ux-writing/templates/empty-state-template.md` | `.import-cache/repos/ux-writing/templates/empty-state-template.md` |
| `ux-writing/templates/error-message-template.md` | `.import-cache/repos/ux-writing/templates/error-message-template.md` |
| `ux-writing/templates/onboarding-flow-template.md` | `.import-cache/repos/ux-writing/templates/onboarding-flow-template.md` |
| `SKILL.md` | `repos/ux-writing/SKILL.md` |

## 改动

- 按固定 commit 抓取，只引入 Markdown/YAML/TXT 文本文件。
- 未引入脚本、图片、测试、示例与构建产物。
- 场景包外层路由 `SKILL.md` 为本仓库改写；workflow 保留上游正文，仅按需调整入口名称。
- 卡面与详情字段见 `skill.json`。

## 未包含

- 上游仓库中未列入本包的文件与目录。
- 备注：上游仓库未放置 LICENSE 文件，但 GitHub 元数据标注 MIT；按 MIT 记录并保留来源。
