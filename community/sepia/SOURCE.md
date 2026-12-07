# 来源与改动说明

- 上游仓库：https://github.com/Nanako0129/sepia
- 上游 commit：`c2d7c3d47bd5e4ab6bde0bcf78edd8a02526ef37`
- 上游许可：MIT（见 `LICENSE-Nanako0129`）
- 抓取日期：2026-12-08

## 引入路径

| 本包文件 | 上游路径 |
| --- | --- |
| `sepia/references/discourse-pass.md` | `.import-cache/repos/sepia/skills/sepia/references/discourse-pass.md` |
| `sepia/references/domains/dev-replies.md` | `.import-cache/repos/sepia/skills/sepia/references/domains/dev-replies.md` |
| `sepia/references/domains/journalism.md` | `.import-cache/repos/sepia/skills/sepia/references/domains/journalism.md` |
| `sepia/references/domains/postmortems.md` | `.import-cache/repos/sepia/skills/sepia/references/domains/postmortems.md` |
| `sepia/references/domains/release-notes.md` | `.import-cache/repos/sepia/skills/sepia/references/domains/release-notes.md` |
| `sepia/references/domains/tech-articles.md` | `.import-cache/repos/sepia/skills/sepia/references/domains/tech-articles.md` |
| `sepia/references/domains/tickets.md` | `.import-cache/repos/sepia/skills/sepia/references/domains/tickets.md` |
| `sepia/references/languages/zh.md` | `.import-cache/repos/sepia/skills/sepia/references/languages/zh.md` |
| `sepia/references/model-fingerprints.md` | `.import-cache/repos/sepia/skills/sepia/references/model-fingerprints.md` |
| `sepia/references/narrative-pass.md` | `.import-cache/repos/sepia/skills/sepia/references/narrative-pass.md` |
| `sepia/references/professional-pass.md` | `.import-cache/repos/sepia/skills/sepia/references/professional-pass.md` |
| `sepia/references/rubric.md` | `.import-cache/repos/sepia/skills/sepia/references/rubric.md` |
| `sepia/references/style-pass.md` | `.import-cache/repos/sepia/skills/sepia/references/style-pass.md` |
| `sepia/references/voice-skills.md` | `.import-cache/repos/sepia/skills/sepia/references/voice-skills.md` |
| `sepia/references/voices/hemingway.md` | `.import-cache/repos/sepia/skills/sepia/references/voices/hemingway.md` |
| `sepia/references/voices/PERSONA-TEMPLATE.md` | `.import-cache/repos/sepia/skills/sepia/references/voices/PERSONA-TEMPLATE.md` |
| `sepia/references/voices/personas/nyaneko.md` | `.import-cache/repos/sepia/skills/sepia/references/voices/personas/nyaneko.md` |
| `sepia/references/voices/registry.md` | `.import-cache/repos/sepia/skills/sepia/references/voices/registry.md` |
| `sepia/references/voices/tw-journalism.md` | `.import-cache/repos/sepia/skills/sepia/references/voices/tw-journalism.md` |
| `SKILL.md` | `repos/sepia/skills/sepia/SKILL.md` |

## 改动

- 按固定 commit 抓取，只引入 Markdown/YAML/TXT 文本文件。
- 未引入脚本、图片、测试、示例与构建产物。
- 场景包外层路由 `SKILL.md` 为本仓库改写；workflow 保留上游正文，仅按需调整入口名称。
- 卡面与详情字段见 `skill.json`。

## 未包含

- 上游仓库中未列入本包的文件与目录。
- 备注：只保留提示词与参考，未引入脚本；研究目录与多语言 README 未引入。
