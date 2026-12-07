# 来源与改动说明

- 上游仓库：https://github.com/Jakeschincariol/instagram-agent-skill
- 上游 commit：`d03c56bb598be770c60b201f94237e5d1a4268a6`
- 上游许可：MIT（见 `LICENSE-Jakeschincariol`）
- 抓取日期：2026-12-08

## 引入路径

| 本包文件 | 上游路径 |
| --- | --- |
| `instagram-writing-pack/workflows/ig-audit/SKILL.md` | `.import-cache/repos/instagram/skills/ig-audit/SKILL.md` |
| `instagram-writing-pack/workflows/ig-caption/SKILL.md` | `.import-cache/repos/instagram/skills/ig-caption/SKILL.md` |
| `instagram-writing-pack/workflows/ig-carousel/SKILL.md` | `.import-cache/repos/instagram/skills/ig-carousel/SKILL.md` |
| `instagram-writing-pack/workflows/ig-comment/SKILL.md` | `.import-cache/repos/instagram/skills/ig-comment/SKILL.md` |
| `instagram-writing-pack/workflows/ig-dm/SKILL.md` | `.import-cache/repos/instagram/skills/ig-dm/SKILL.md` |
| `instagram-writing-pack/workflows/ig-human/SKILL.md` | `.import-cache/repos/instagram/skills/ig-human/SKILL.md` |
| `instagram-writing-pack/workflows/ig-plan/SKILL.md` | `.import-cache/repos/instagram/skills/ig-plan/SKILL.md` |
| `instagram-writing-pack/workflows/ig-profile/SKILL.md` | `.import-cache/repos/instagram/skills/ig-profile/SKILL.md` |
| `instagram-writing-pack/workflows/ig-reel/SKILL.md` | `.import-cache/repos/instagram/skills/ig-reel/SKILL.md` |
| `instagram-writing-pack/workflows/ig-reply/SKILL.md` | `.import-cache/repos/instagram/skills/ig-reply/SKILL.md` |
| `instagram-writing-pack/workflows/ig-repurpose/SKILL.md` | `.import-cache/repos/instagram/skills/ig-repurpose/SKILL.md` |
| `instagram-writing-pack/workflows/ig-story/SKILL.md` | `.import-cache/repos/instagram/skills/ig-story/SKILL.md` |
| `instagram-writing-pack/workflows/ig-viral/SKILL.md` | `.import-cache/repos/instagram/skills/ig-viral/SKILL.md` |

## 改动

- 按固定 commit 抓取，只引入 Markdown/YAML/TXT 文本文件。
- 未引入脚本、图片、测试、示例与构建产物。
- 场景包外层路由 `SKILL.md` 为本仓库改写；workflow 保留上游正文，仅按需调整入口名称。
- 卡面与详情字段见 `skill.json`。

## 未包含

- 上游仓库中未列入本包的文件与目录。
