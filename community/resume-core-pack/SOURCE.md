# 来源与改动说明

- 上游仓库：https://github.com/Paramchoudhary/ResumeSkills
- 上游 commit：`74ae19e7c62b0516d1c298328e5544976c12da5d`
- 上游许可：MIT（见 `LICENSE-Paramchoudhary`）
- 抓取日期：2026-12-08

## 引入路径

| 本包文件 | 上游路径 |
| --- | --- |
| `resume-core-pack/workflows/resume-ats-optimizer/SKILL.md` | `.import-cache/repos/resume/skills/resume-ats-optimizer/SKILL.md` |
| `resume-core-pack/workflows/resume-bullet-writer/SKILL.md` | `.import-cache/repos/resume/skills/resume-bullet-writer/SKILL.md` |
| `resume-core-pack/workflows/resume-quantifier/SKILL.md` | `.import-cache/repos/resume/skills/resume-quantifier/SKILL.md` |
| `resume-core-pack/workflows/resume-section-builder/SKILL.md` | `.import-cache/repos/resume/skills/resume-section-builder/SKILL.md` |
| `resume-core-pack/workflows/resume-formatter/SKILL.md` | `.import-cache/repos/resume/skills/resume-formatter/SKILL.md` |
| `resume-core-pack/workflows/resume-tailor/SKILL.md` | `.import-cache/repos/resume/skills/resume-tailor/SKILL.md` |
| `resume-core-pack/workflows/resume-version-manager/SKILL.md` | `.import-cache/repos/resume/skills/resume-version-manager/SKILL.md` |
| `resume-core-pack/workflows/tech-resume-optimizer/SKILL.md` | `.import-cache/repos/resume/skills/tech-resume-optimizer/SKILL.md` |
| `resume-core-pack/workflows/executive-resume-writer/SKILL.md` | `.import-cache/repos/resume/skills/executive-resume-writer/SKILL.md` |
| `resume-core-pack/workflows/cover-letter-generator/SKILL.md` | `.import-cache/repos/resume/skills/cover-letter-generator/SKILL.md` |
| `resume-core-pack/workflows/cold-email-writer/SKILL.md` | `.import-cache/repos/resume/skills/cold-email-writer/SKILL.md` |
| `resume-core-pack/workflows/job-description-analyzer/SKILL.md` | `.import-cache/repos/resume/skills/job-description-analyzer/SKILL.md` |

## 改动

- 按固定 commit 抓取，只引入 Markdown/YAML/TXT 文本文件。
- 未引入脚本、图片、测试、示例与构建产物。
- 场景包外层路由 `SKILL.md` 为本仓库改写；workflow 保留上游正文，仅按需调整入口名称。
- 卡面与详情字段见 `skill.json`。

## 未包含

- 上游仓库中未列入本包的文件与目录。
