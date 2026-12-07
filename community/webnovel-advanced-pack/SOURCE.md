# 来源与改动说明

- 上游仓库：https://github.com/tance-mang/chinese-webnovel-skills
- 上游 commit：`7e797ec9d4fcdd240db1039da8bea77beb86b5df`
- 上游许可：MIT（见 `LICENSE-tance-mang`）
- 抓取日期：2026-12-08

## 引入路径

| 本包文件 | 上游路径 |
| --- | --- |
| `webnovel-advanced-pack/references/ai-detector.md` | `.import-cache/repos/tance-mang/references/ai-detector.md` |
| `webnovel-advanced-pack/references/anti-ai-checklist.md` | `.import-cache/repos/tance-mang/references/anti-ai-checklist.md` |
| `webnovel-advanced-pack/references/author-led-workflow.md` | `.import-cache/repos/tance-mang/references/author-led-workflow.md` |
| `webnovel-advanced-pack/references/bilingual-adaptation.md` | `.import-cache/repos/tance-mang/references/bilingual-adaptation.md` |
| `webnovel-advanced-pack/references/case-studies.md` | `.import-cache/repos/tance-mang/references/case-studies.md` |
| `webnovel-advanced-pack/references/channel-guide.md` | `.import-cache/repos/tance-mang/references/channel-guide.md` |
| `webnovel-advanced-pack/references/continuity-check.md` | `.import-cache/repos/tance-mang/references/continuity-check.md` |
| `webnovel-advanced-pack/references/dark-style.md` | `.import-cache/repos/tance-mang/references/dark-style.md` |
| `webnovel-advanced-pack/references/dialogue-library.md` | `.import-cache/repos/tance-mang/references/dialogue-library.md` |
| `webnovel-advanced-pack/references/english-genre-profiles.md` | `.import-cache/repos/tance-mang/references/english-genre-profiles.md` |
| `webnovel-advanced-pack/references/english-webfic.md` | `.import-cache/repos/tance-mang/references/english-webfic.md` |
| `webnovel-advanced-pack/references/fanfic-guide.md` | `.import-cache/repos/tance-mang/references/fanfic-guide.md` |
| `webnovel-advanced-pack/references/genre-library.md` | `.import-cache/repos/tance-mang/references/genre-library.md` |
| `webnovel-advanced-pack/references/goldfinger-types.md` | `.import-cache/repos/tance-mang/references/goldfinger-types.md` |
| `webnovel-advanced-pack/references/hook-library.md` | `.import-cache/repos/tance-mang/references/hook-library.md` |
| `webnovel-advanced-pack/references/human-texture.md` | `.import-cache/repos/tance-mang/references/human-texture.md` |
| `webnovel-advanced-pack/references/length-standards.md` | `.import-cache/repos/tance-mang/references/length-standards.md` |
| `webnovel-advanced-pack/references/manuscript-format.md` | `.import-cache/repos/tance-mang/references/manuscript-format.md` |
| `webnovel-advanced-pack/references/name-library.md` | `.import-cache/repos/tance-mang/references/name-library.md` |
| `webnovel-advanced-pack/references/overseas-platforms.md` | `.import-cache/repos/tance-mang/references/overseas-platforms.md` |
| `webnovel-advanced-pack/references/platform-profiles.md` | `.import-cache/repos/tance-mang/references/platform-profiles.md` |
| `webnovel-advanced-pack/references/pov-guide.md` | `.import-cache/repos/tance-mang/references/pov-guide.md` |
| `webnovel-advanced-pack/references/project-memory.md` | `.import-cache/repos/tance-mang/references/project-memory.md` |
| `webnovel-advanced-pack/references/script-format.md` | `.import-cache/repos/tance-mang/references/script-format.md` |
| `webnovel-advanced-pack/references/sensitive-words.md` | `.import-cache/repos/tance-mang/references/sensitive-words.md` |
| `webnovel-advanced-pack/references/sentence-rhythm.md` | `.import-cache/repos/tance-mang/references/sentence-rhythm.md` |
| `webnovel-advanced-pack/references/show-emotion.md` | `.import-cache/repos/tance-mang/references/show-emotion.md` |
| `webnovel-advanced-pack/references/slang-guide.md` | `.import-cache/repos/tance-mang/references/slang-guide.md` |
| `webnovel-advanced-pack/references/submission-guide.md` | `.import-cache/repos/tance-mang/references/submission-guide.md` |
| `webnovel-advanced-pack/references/title-library.md` | `.import-cache/repos/tance-mang/references/title-library.md` |
| `webnovel-advanced-pack/references/trope-library.md` | `.import-cache/repos/tance-mang/references/trope-library.md` |
| `webnovel-advanced-pack/references/warm-realism.md` | `.import-cache/repos/tance-mang/references/warm-realism.md` |
| `webnovel-advanced-pack/references/worldbuilding.md` | `.import-cache/repos/tance-mang/references/worldbuilding.md` |
| `webnovel-advanced-pack/references/writing-craft.md` | `.import-cache/repos/tance-mang/references/writing-craft.md` |
| `webnovel-advanced-pack/references/xiushi-ci.md` | `.import-cache/repos/tance-mang/references/xiushi-ci.md` |
| `workflows/coach/SKILL.md` | `repos/tance-mang/skills/coach/SKILL.md` |
| `workflows/cowrite/SKILL.md` | `repos/tance-mang/skills/cowrite/SKILL.md` |
| `workflows/draft/SKILL.md` | `repos/tance-mang/skills/draft/SKILL.md` |
| `workflows/fanfic/SKILL.md` | `repos/tance-mang/skills/fanfic/SKILL.md` |
| `workflows/intimacy/SKILL.md` | `repos/tance-mang/skills/intimacy/SKILL.md` |
| `workflows/warmth/SKILL.md` | `repos/tance-mang/skills/warmth/SKILL.md` |
| `workflows/slang/SKILL.md` | `repos/tance-mang/skills/slang/SKILL.md` |
| `workflows/memory/SKILL.md` | `repos/tance-mang/skills/memory/SKILL.md` |
| `workflows/script/SKILL.md` | `repos/tance-mang/skills/script/SKILL.md` |

## 改动

- 按固定 commit 抓取，只引入 Markdown/YAML/TXT 文本文件。
- 未引入脚本、图片、测试、示例与构建产物。
- 场景包外层路由 `SKILL.md` 为本仓库改写；workflow 保留上游正文，仅按需调整入口名称。
- 卡面与详情字段见 `skill.json`。

## 未包含

- 上游仓库中未列入本包的文件与目录。
- 备注：与已上线的网文构思包、打磨包、文笔包按技能去重，本包只收剩余未覆盖技能。
