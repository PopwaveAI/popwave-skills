# 来源与改动说明

- 上游仓库：https://github.com/zenstory-ai/oh-story-claudecode
- 上游 commit：`305561ae8650007a51c39936c8a0fcd731111504`
- 上游许可：MIT（见 `LICENSE-zenstory-ai`）
- 抓取日期：2026-12-08

## 引入路径

| 本包文件 | 上游路径 |
| --- | --- |
| `workflows/cover/SKILL.md` | `repos/zenstory/skills/story-cover/SKILL.md` |
| `workflows/cover/references/api-fallback.md` | `repos/zenstory/skills/story-cover/references/api-fallback.md` |
| `workflows/cover/references/cover-styles.md` | `repos/zenstory/skills/story-cover/references/cover-styles.md` |
| `workflows/publish/SKILL.md` | `repos/zenstory/skills/story-publish/SKILL.md` |
| `workflows/publish/references/fanqie-content-tags.md` | `repos/zenstory/skills/story-publish/references/fanqie-content-tags.md` |
| `workflows/publish/references/fanqie-reading-female.md` | `repos/zenstory/skills/story-publish/references/fanqie-reading-female.md` |
| `workflows/publish/references/fanqie-reading-male.md` | `repos/zenstory/skills/story-publish/references/fanqie-reading-male.md` |
| `workflows/publish/references/fanqie-short.md` | `repos/zenstory/skills/story-publish/references/fanqie-short.md` |
| `workflows/publish/references/fanqie.md` | `repos/zenstory/skills/story-publish/references/fanqie.md` |

## 改动

- 按固定 commit 抓取，只引入 Markdown/YAML/TXT 文本文件。
- 未引入脚本、图片、测试、示例与构建产物。
- 场景包外层路由 `SKILL.md` 为本仓库改写；workflow 保留上游正文，仅按需调整入口名称。
- 卡面与详情字段见 `skill.json`。

## 未包含

- 上游仓库中未列入本包的文件与目录。
- 备注：只引入封面与上架两个纯提示词技能；未引入写作、扫榜、审稿等依赖项目结构与脚本的技能。
