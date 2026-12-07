# 来源与改动说明

- 上游仓库：https://github.com/tance-mang/chinese-webnovel-skills
- 上游 commit：`7e797ec9d4fcdd240db1039da8bea77beb86b5df`
- 上游许可：MIT（见 `LICENSE-tance-mang`）
- 抓取日期：2026-12-08

## 引入路径

| 本包文件 | 上游路径 |
| --- | --- |
| `webnovel-english-pack/references/ai-detector.md` | `.import-cache/repos/tance-mang/references/ai-detector.md` |
| `webnovel-english-pack/references/anti-ai-checklist.md` | `.import-cache/repos/tance-mang/references/anti-ai-checklist.md` |
| `webnovel-english-pack/references/author-led-workflow.md` | `.import-cache/repos/tance-mang/references/author-led-workflow.md` |
| `webnovel-english-pack/references/bilingual-adaptation.md` | `.import-cache/repos/tance-mang/references/bilingual-adaptation.md` |
| `webnovel-english-pack/references/case-studies.md` | `.import-cache/repos/tance-mang/references/case-studies.md` |
| `webnovel-english-pack/references/channel-guide.md` | `.import-cache/repos/tance-mang/references/channel-guide.md` |
| `webnovel-english-pack/references/continuity-check.md` | `.import-cache/repos/tance-mang/references/continuity-check.md` |
| `webnovel-english-pack/references/dark-style.md` | `.import-cache/repos/tance-mang/references/dark-style.md` |
| `webnovel-english-pack/references/dialogue-library.md` | `.import-cache/repos/tance-mang/references/dialogue-library.md` |
| `webnovel-english-pack/references/english-genre-profiles.md` | `.import-cache/repos/tance-mang/references/english-genre-profiles.md` |
| `webnovel-english-pack/references/english-webfic.md` | `.import-cache/repos/tance-mang/references/english-webfic.md` |
| `webnovel-english-pack/references/fanfic-guide.md` | `.import-cache/repos/tance-mang/references/fanfic-guide.md` |
| `webnovel-english-pack/references/genre-library.md` | `.import-cache/repos/tance-mang/references/genre-library.md` |
| `webnovel-english-pack/references/goldfinger-types.md` | `.import-cache/repos/tance-mang/references/goldfinger-types.md` |
| `webnovel-english-pack/references/hook-library.md` | `.import-cache/repos/tance-mang/references/hook-library.md` |
| `webnovel-english-pack/references/human-texture.md` | `.import-cache/repos/tance-mang/references/human-texture.md` |
| `webnovel-english-pack/references/length-standards.md` | `.import-cache/repos/tance-mang/references/length-standards.md` |
| `webnovel-english-pack/references/manuscript-format.md` | `.import-cache/repos/tance-mang/references/manuscript-format.md` |
| `webnovel-english-pack/references/name-library.md` | `.import-cache/repos/tance-mang/references/name-library.md` |
| `webnovel-english-pack/references/overseas-platforms.md` | `.import-cache/repos/tance-mang/references/overseas-platforms.md` |
| `webnovel-english-pack/references/platform-profiles.md` | `.import-cache/repos/tance-mang/references/platform-profiles.md` |
| `webnovel-english-pack/references/pov-guide.md` | `.import-cache/repos/tance-mang/references/pov-guide.md` |
| `webnovel-english-pack/references/project-memory.md` | `.import-cache/repos/tance-mang/references/project-memory.md` |
| `webnovel-english-pack/references/script-format.md` | `.import-cache/repos/tance-mang/references/script-format.md` |
| `webnovel-english-pack/references/sensitive-words.md` | `.import-cache/repos/tance-mang/references/sensitive-words.md` |
| `webnovel-english-pack/references/sentence-rhythm.md` | `.import-cache/repos/tance-mang/references/sentence-rhythm.md` |
| `webnovel-english-pack/references/show-emotion.md` | `.import-cache/repos/tance-mang/references/show-emotion.md` |
| `webnovel-english-pack/references/slang-guide.md` | `.import-cache/repos/tance-mang/references/slang-guide.md` |
| `webnovel-english-pack/references/submission-guide.md` | `.import-cache/repos/tance-mang/references/submission-guide.md` |
| `webnovel-english-pack/references/title-library.md` | `.import-cache/repos/tance-mang/references/title-library.md` |
| `webnovel-english-pack/references/trope-library.md` | `.import-cache/repos/tance-mang/references/trope-library.md` |
| `webnovel-english-pack/references/warm-realism.md` | `.import-cache/repos/tance-mang/references/warm-realism.md` |
| `webnovel-english-pack/references/worldbuilding.md` | `.import-cache/repos/tance-mang/references/worldbuilding.md` |
| `webnovel-english-pack/references/writing-craft.md` | `.import-cache/repos/tance-mang/references/writing-craft.md` |
| `webnovel-english-pack/references/xiushi-ci.md` | `.import-cache/repos/tance-mang/references/xiushi-ci.md` |
| `workflows/english/SKILL.md` | `repos/tance-mang/skills/english/SKILL.md` |
| `workflows/globalize/SKILL.md` | `repos/tance-mang/skills/globalize/SKILL.md` |
| `workflows/native-edit/SKILL.md` | `repos/tance-mang/skills/native-edit/SKILL.md` |
| `workflows/genre-style/SKILL.md` | `repos/tance-mang/skills/genre-style/SKILL.md` |
| `workflows/grok-write/SKILL.md` | `repos/tance-mang/skills/grok-write/SKILL.md` |

## 改动

- 按固定 commit 抓取，只引入 Markdown/YAML/TXT 文本文件。
- 未引入脚本、图片、测试、示例与构建产物。
- 场景包外层路由 `SKILL.md` 为本仓库改写；workflow 保留上游正文，仅按需调整入口名称。
- 卡面与详情字段见 `skill.json`。

## 未包含

- 上游仓库中未列入本包的文件与目录。
- 备注：与已上线的网文构思包、打磨包、文笔包按技能去重，本包只收剩余未覆盖技能。
