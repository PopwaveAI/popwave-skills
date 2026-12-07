# 来源与改动说明

- 上游仓库：https://github.com/Master-cai/Research-Paper-Writing-Skills
- 上游 commit：`77e7c2c1ba06f7d71844873147665437a03aac1b + 7ed6377f0efb6a38951b48ef03b19d996e454b1f`
- 上游许可：MIT（见 `LICENSE-Master-cai`）
- 抓取日期：2026-12-08

## 引入路径

| 本包文件 | 上游路径 |
| --- | --- |
| `workflows/section-writing/SKILL.md` | `repos/research-paper/research-paper-writing/SKILL.md` |
| `workflows/section-writing/references/abstract.md` | `repos/research-paper/research-paper-writing/references/abstract.md` |
| `workflows/section-writing/references/conclusion.md` | `repos/research-paper/research-paper-writing/references/conclusion.md` |
| `workflows/section-writing/references/does-my-writing-flow-source.md` | `repos/research-paper/research-paper-writing/references/does-my-writing-flow-source.md` |
| `workflows/section-writing/references/experiments.md` | `repos/research-paper/research-paper-writing/references/experiments.md` |
| `workflows/section-writing/references/introduction.md` | `repos/research-paper/research-paper-writing/references/introduction.md` |
| `workflows/section-writing/references/method.md` | `repos/research-paper/research-paper-writing/references/method.md` |
| `workflows/section-writing/references/paper-review.md` | `repos/research-paper/research-paper-writing/references/paper-review.md` |
| `workflows/section-writing/references/related-work.md` | `repos/research-paper/research-paper-writing/references/related-work.md` |
| `workflows/author-voice/SKILL.md` | `repos/academic/research-writing-skill/SKILL.md` |
| `workflows/author-voice/references/paper-writing/author_profile/compression_patterns.md` | `repos/academic/research-writing-skill/references/paper-writing/author_profile/compression_patterns.md` |
| `workflows/author-voice/references/paper-writing/author_profile/editorial_principles.md` | `repos/academic/research-writing-skill/references/paper-writing/author_profile/editorial_principles.md` |
| `workflows/author-voice/references/paper-writing/author_profile/intervention_types.md` | `repos/academic/research-writing-skill/references/paper-writing/author_profile/intervention_types.md` |
| `workflows/author-voice/references/paper-writing/author_profile/rhetorical_moves.md` | `repos/academic/research-writing-skill/references/paper-writing/author_profile/rhetorical_moves.md` |
| `workflows/author-voice/references/paper-writing/author_profile/voice_profile.md` | `repos/academic/research-writing-skill/references/paper-writing/author_profile/voice_profile.md` |
| `workflows/author-voice/references/paper-writing/section_rhetorical_moves/design.md` | `repos/academic/research-writing-skill/references/paper-writing/section_rhetorical_moves/design.md` |
| `workflows/author-voice/references/paper-writing/section_rhetorical_moves/evaluation.md` | `repos/academic/research-writing-skill/references/paper-writing/section_rhetorical_moves/evaluation.md` |
| `workflows/author-voice/references/paper-writing/section_rhetorical_moves/introduction.md` | `repos/academic/research-writing-skill/references/paper-writing/section_rhetorical_moves/introduction.md` |
| `workflows/author-voice/references/paper-writing/section_rhetorical_moves/related_work.md` | `repos/academic/research-writing-skill/references/paper-writing/section_rhetorical_moves/related_work.md` |
| `workflows/author-voice/references/paper-writing/writing_checklists/design_questions.md` | `repos/academic/research-writing-skill/references/paper-writing/writing_checklists/design_questions.md` |
| `workflows/author-voice/references/paper-writing/writing_checklists/evaluation_questions.md` | `repos/academic/research-writing-skill/references/paper-writing/writing_checklists/evaluation_questions.md` |
| `workflows/author-voice/references/paper-writing/writing_checklists/intro_questions.md` | `repos/academic/research-writing-skill/references/paper-writing/writing_checklists/intro_questions.md` |
| `workflows/author-voice/references/paper-writing/writing_checklists/related_work_questions.md` | `repos/academic/research-writing-skill/references/paper-writing/writing_checklists/related_work_questions.md` |
| `LICENSE-zLanqing` | `repos/academic/LICENSE` |

## 改动

- 按固定 commit 抓取，只引入 Markdown/YAML/TXT 文本文件。
- 未引入脚本、图片、测试、示例与构建产物。
- 场景包外层路由 `SKILL.md` 为本仓库改写；workflow 保留上游正文，仅按需调整入口名称。
- 卡面与详情字段见 `skill.json`。

## 未包含

- 上游仓库中未列入本包的文件与目录。
- 备注：合并两个 MIT 仓库：Master-cai 提供逐节写作方法，zLanqing 提供作者风格、论证动作与审稿回复参考；未引入科学计算脚本。
