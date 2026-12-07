# 来源与转换记录

- 来源仓库：https://github.com/tance-mang/chinese-webnovel-skills
- 来源 commit：`7e797ec9d4fcdd240db1039da8bea77beb86b5df`
- 许可：MIT（Copyright (c) 2026 tance-mang），原件见 `LICENSE-tance-mang`
- 抓取日期：2026-12-07
- 转换方式：保留原文方法与结构；只打包本包 workflow 引用的 references；不包含脚本、网络与 shell 能力

## Workflow 来源

| 本包文件 | 上游路径 | 改动 |
|:--|:--|:--|
| `workflows/review.md` | `skills/review/SKILL.md` | `../../references/` 改为包内 `references/`；把 `expand`/`shuangdian`/`human`/`aidetect` 等包外技能提示改成中性表述或 references |
| `workflows/deslop.md` | `skills/deslop/SKILL.md` | 把 `emotion`/`expand`/`aidetect`/`human` 等包外技能提示改成 references 或配套包提示 |
| `workflows/continuity.md` | `skills/continuity/SKILL.md` | `../../references/` 改为包内 `references/`；去掉「仓库根目录」写法；把 `memory` 技能提示改为项目档案 |
| `workflows/proofread.md` | `skills/proofread/SKILL.md` | 把 `submission`/`trends` 等包外技能提示改成另行处理的表述；保留 `deslop` 同包引用 |

## References 来源

以下文件均复制自上游 `references/`，内容未改：

`ai-detector.md`、`anti-ai-checklist.md`、`bilingual-adaptation.md`、`continuity-check.md`、`english-genre-profiles.md`、`hook-library.md`、`human-texture.md`、`platform-profiles.md`、`project-memory.md`、`sensitive-words.md`、`sentence-rhythm.md`、`show-emotion.md`、`trope-library.md`

## 未包含

- 上游 `scripts/`、`cli/`、`integrations/`、`tools/`、`tests/`。
- 上游 `skills/aidetect`、`skills/emotion`、`skills/human`、`skills/shuangdian` 等未收进本包的技能。
- 未修改上游正文的方法与判断标准；只做路径、触发方式与平台字段适配。
