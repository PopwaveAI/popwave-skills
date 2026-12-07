# 来源与改动说明

- 上游仓库：https://github.com/Jakeschincariol/youtube-agent-skill
- 上游 commit：`a2feb2104981a375ffd4f87ee04f4f5344ac43c6`
- 上游许可：MIT（见 `LICENSE-Jakeschincariol`）
- 抓取日期：2026-12-08

## 引入路径

| 本包文件 | 上游路径 |
| --- | --- |
| `youtube-writing-pack/workflows/yt-audit/SKILL.md` | `.import-cache/repos/youtube/skills/yt-audit/SKILL.md` |
| `youtube-writing-pack/workflows/yt-chapters/SKILL.md` | `.import-cache/repos/youtube/skills/yt-chapters/SKILL.md` |
| `youtube-writing-pack/workflows/yt-comment/SKILL.md` | `.import-cache/repos/youtube/skills/yt-comment/SKILL.md` |
| `youtube-writing-pack/workflows/yt-edit/SKILL.md` | `.import-cache/repos/youtube/skills/yt-edit/SKILL.md` |
| `youtube-writing-pack/workflows/yt-package/SKILL.md` | `.import-cache/repos/youtube/skills/yt-package/SKILL.md` |
| `youtube-writing-pack/workflows/yt-plan/SKILL.md` | `.import-cache/repos/youtube/skills/yt-plan/SKILL.md` |
| `youtube-writing-pack/workflows/yt-retention/SKILL.md` | `.import-cache/repos/youtube/skills/yt-retention/SKILL.md` |
| `youtube-writing-pack/workflows/yt-script/SKILL.md` | `.import-cache/repos/youtube/skills/yt-script/SKILL.md` |
| `youtube-writing-pack/workflows/yt-seo/SKILL.md` | `.import-cache/repos/youtube/skills/yt-seo/SKILL.md` |
| `youtube-writing-pack/workflows/yt-shorts/SKILL.md` | `.import-cache/repos/youtube/skills/yt-shorts/SKILL.md` |
| `youtube-writing-pack/workflows/yt-viral/SKILL.md` | `.import-cache/repos/youtube/skills/yt-viral/SKILL.md` |

## 改动

- 按固定 commit 抓取，只引入 Markdown/YAML/TXT 文本文件。
- 未引入脚本、图片、测试、示例与构建产物。
- 场景包外层路由 `SKILL.md` 为本仓库改写；workflow 保留上游正文，仅按需调整入口名称。
- 卡面与详情字段见 `skill.json`。

## 未包含

- 上游仓库中未列入本包的文件与目录。
