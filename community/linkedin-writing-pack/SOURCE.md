# 来源与改动说明

- 上游仓库：https://github.com/Jakeschincariol/linkedin-agent-skill
- 上游 commit：`add2c23882fe79180737d242ff80a5da205eda6a`
- 上游许可：MIT（见 `LICENSE-Jakeschincariol`）
- 抓取日期：2026-12-08

## 引入路径

| 本包文件 | 上游路径 |
| --- | --- |
| `linkedin-writing-pack/workflows/li-audit/SKILL.md` | `.import-cache/repos/linkedin/skills/li-audit/SKILL.md` |
| `linkedin-writing-pack/workflows/li-carousel/SKILL.md` | `.import-cache/repos/linkedin/skills/li-carousel/SKILL.md` |
| `linkedin-writing-pack/workflows/li-comment/SKILL.md` | `.import-cache/repos/linkedin/skills/li-comment/SKILL.md` |
| `linkedin-writing-pack/workflows/li-dm/SKILL.md` | `.import-cache/repos/linkedin/skills/li-dm/SKILL.md` |
| `linkedin-writing-pack/workflows/li-human/SKILL.md` | `.import-cache/repos/linkedin/skills/li-human/SKILL.md` |
| `linkedin-writing-pack/workflows/li-inbox/SKILL.md` | `.import-cache/repos/linkedin/skills/li-inbox/SKILL.md` |
| `linkedin-writing-pack/workflows/li-plan/SKILL.md` | `.import-cache/repos/linkedin/skills/li-plan/SKILL.md` |
| `linkedin-writing-pack/workflows/li-post/SKILL.md` | `.import-cache/repos/linkedin/skills/li-post/SKILL.md` |
| `linkedin-writing-pack/workflows/li-profile/SKILL.md` | `.import-cache/repos/linkedin/skills/li-profile/SKILL.md` |
| `linkedin-writing-pack/workflows/li-reply/SKILL.md` | `.import-cache/repos/linkedin/skills/li-reply/SKILL.md` |
| `linkedin-writing-pack/workflows/li-repurpose/SKILL.md` | `.import-cache/repos/linkedin/skills/li-repurpose/SKILL.md` |

## 改动

- 按固定 commit 抓取，只引入 Markdown/YAML/TXT 文本文件。
- 未引入脚本、图片、测试、示例与构建产物。
- 场景包外层路由 `SKILL.md` 为本仓库改写；workflow 保留上游正文，仅按需调整入口名称。
- 卡面与详情字段见 `skill.json`。

## 未包含

- 上游仓库中未列入本包的文件与目录。
