# 来源与改动说明

- 上游仓库：https://github.com/blacktwist/social-media-skills
- 上游 commit：`4f85b07069983b3b0b9bbe6519fed7017edcce81`
- 上游许可：MIT（见 `LICENSE-blacktwist`）
- 抓取日期：2026-12-08

## 引入路径

| 本包文件 | 上游路径 |
| --- | --- |
| `blacktwist-social-pack/workflows/content-strategy-sms/SKILL.md` | `.import-cache/repos/blacktwist-social/skills/content-strategy-sms/SKILL.md` |
| `blacktwist-social-pack/workflows/platform-strategy-sms/SKILL.md` | `.import-cache/repos/blacktwist-social/skills/platform-strategy-sms/SKILL.md` |
| `blacktwist-social-pack/workflows/content-calendar-sms/SKILL.md` | `.import-cache/repos/blacktwist-social/skills/content-calendar-sms/SKILL.md` |
| `blacktwist-social-pack/workflows/hook-writer-sms/SKILL.md` | `.import-cache/repos/blacktwist-social/skills/hook-writer-sms/SKILL.md` |
| `blacktwist-social-pack/workflows/post-writer-sms/SKILL.md` | `.import-cache/repos/blacktwist-social/skills/post-writer-sms/SKILL.md` |
| `blacktwist-social-pack/workflows/carousel-writer-sms/SKILL.md` | `.import-cache/repos/blacktwist-social/skills/carousel-writer-sms/SKILL.md` |
| `blacktwist-social-pack/workflows/thread-writer-sms/SKILL.md` | `.import-cache/repos/blacktwist-social/skills/thread-writer-sms/SKILL.md` |
| `blacktwist-social-pack/workflows/content-repurposer-sms/SKILL.md` | `.import-cache/repos/blacktwist-social/skills/content-repurposer-sms/SKILL.md` |
| `blacktwist-social-pack/workflows/content-pattern-analyzer-sms/SKILL.md` | `.import-cache/repos/blacktwist-social/skills/content-pattern-analyzer-sms/SKILL.md` |
| `blacktwist-social-pack/workflows/performance-analyzer-sms/SKILL.md` | `.import-cache/repos/blacktwist-social/skills/performance-analyzer-sms/SKILL.md` |
| `blacktwist-social-pack/workflows/optimization-advisor-sms/SKILL.md` | `.import-cache/repos/blacktwist-social/skills/optimization-advisor-sms/SKILL.md` |
| `blacktwist-social-pack/workflows/audience-growth-tracker-sms/SKILL.md` | `.import-cache/repos/blacktwist-social/skills/audience-growth-tracker-sms/SKILL.md` |
| `blacktwist-social-pack/workflows/social-media-context-sms/SKILL.md` | `.import-cache/repos/blacktwist-social/skills/social-media-context-sms/SKILL.md` |
| `blacktwist-social-pack/workflows/caption-writer-sms/SKILL.md` | `.import-cache/repos/blacktwist-social/skills/caption-writer-sms/SKILL.md` |

## 改动

- 按固定 commit 抓取，只引入 Markdown/YAML/TXT 文本文件。
- 未引入脚本、图片、测试、示例与构建产物。
- 场景包外层路由 `SKILL.md` 为本仓库改写；workflow 保留上游正文，仅按需调整入口名称。
- 卡面与详情字段见 `skill.json`。

## 未包含

- 上游仓库中未列入本包的文件与目录。
