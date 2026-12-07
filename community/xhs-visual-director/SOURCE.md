# 来源与改动说明

- 上游仓库：https://github.com/ziguishian/xhs-visual-director-skill
- 上游 commit：`5c730c688f2c7e64f798d611608997ffba43813d`
- 上游许可：MIT（见 `LICENSE-ziguishian`）
- 抓取日期：2026-12-08

## 引入路径

| 本包文件 | 上游路径 |
| --- | --- |
| `xhs-visual-director/templates/final_caption_template.md` | `.import-cache/repos/xhs-visual/templates/final_caption_template.md` |
| `xhs-visual-director/templates/image_prompt_template.md` | `.import-cache/repos/xhs-visual/templates/image_prompt_template.md` |
| `xhs-visual-director/templates/style_extension_template.md` | `.import-cache/repos/xhs-visual/templates/style_extension_template.md` |
| `xhs-visual-director/templates/visual_review_checklist.md` | `.import-cache/repos/xhs-visual/templates/visual_review_checklist.md` |
| `xhs-visual-director/templates/xhs_carousel_plan_template.md` | `.import-cache/repos/xhs-visual/templates/xhs_carousel_plan_template.md` |
| `SKILL.md` | `repos/xhs-visual/skill/SKILL.md` |

## 改动

- 按固定 commit 抓取，只引入 Markdown/YAML/TXT 文本文件。
- 未引入脚本、图片、测试、示例与构建产物。
- 场景包外层路由 `SKILL.md` 为本仓库改写；workflow 保留上游正文，仅按需调整入口名称。
- 卡面与详情字段见 `skill.json`。

## 未包含

- 上游仓库中未列入本包的文件与目录。
