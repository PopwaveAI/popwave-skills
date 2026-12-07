# 来源与改动说明

- 上游仓库：https://github.com/tance-mang/chinese-webnovel-skills
- 上游 commit：`7e797ec9d4fcdd240db1039da8bea77beb86b5df`
- 上游许可：MIT（见 `LICENSE-tance-mang`）
- 抓取日期：2026-12-08

## 引入路径

| 本包文件 | 上游路径 |
| --- | --- |
| `workflows/dialogue.md` | `skills/dialogue/SKILL.md` |
| `workflows/emotion.md` | `skills/emotion/SKILL.md` |
| `workflows/human.md` | `skills/human/SKILL.md` |
| `workflows/aidetect.md` | `skills/aidetect/SKILL.md` |
| `workflows/annotate.md` | `skills/annotate/SKILL.md` |
| `references/ai-detector.md` | `references/ai-detector.md` |
| `references/anti-ai-checklist.md` | `references/anti-ai-checklist.md` |
| `references/human-texture.md` | `references/human-texture.md` |
| `references/sentence-rhythm.md` | `references/sentence-rhythm.md` |
| `references/show-emotion.md` | `references/show-emotion.md` |
| `references/trope-library.md` | `references/trope-library.md` |
| `references/xiushi-ci.md` | `references/xiushi-ci.md` |
| `references/platform-profiles.md` | `references/platform-profiles.md` |
| `references/dialogue-library.md` | `references/dialogue-library.md` |
| `references/project-memory.md` | `references/project-memory.md` |
| `references/channel-guide.md` | `references/channel-guide.md` |
| `references/genre-library.md` | `references/genre-library.md` |
| `references/fanfic-guide.md` | `references/fanfic-guide.md` |
| `references/hook-library.md` | `references/hook-library.md` |
| `references/goldfinger-types.md` | `references/goldfinger-types.md` |

## 改动

- 新增路由型 `SKILL.md`：把五个上游 Skill 合成一个场景包，一次只读一个 workflow。
- 上游 `SKILL.md` 原样落到 `workflows/`，保留 frontmatter；未改写正文方法。
- 只引入被五个 workflow 引用的 references；未引入其他 skills、tests、scripts、templates、导出文件。
- 未包含任何脚本文件；本包为纯提示词能力，不联网、不执行脚本。

## 未包含

- 上游 `skills/` 下其他 34 个 Skill。
- 上游 `tests/`、`tools/`、`exports/`、`templates/`、`docs/`。
- 上游仓库根 README、CHANGELOG。
