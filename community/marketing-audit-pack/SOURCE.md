# 来源与改动说明

- 上游仓库：https://github.com/zubair-trabzada/ai-marketing-claude
- 上游 commit：`e5aa0ea4c5f30d8bc08771e8ea932463e76d3356`
- 上游许可：MIT（见 `LICENSE-zubair-trabzada`）
- 抓取日期：2026-12-08

## 引入路径

| 本包文件 | 上游路径 |
| --- | --- |
| `marketing-audit-pack/workflows/market-audit/SKILL.md` | `.import-cache/repos/ai-marketing/skills/market-audit/SKILL.md` |
| `marketing-audit-pack/workflows/market-funnel/SKILL.md` | `.import-cache/repos/ai-marketing/skills/market-funnel/SKILL.md` |
| `marketing-audit-pack/workflows/market-competitors/SKILL.md` | `.import-cache/repos/ai-marketing/skills/market-competitors/SKILL.md` |
| `marketing-audit-pack/workflows/market-landing/SKILL.md` | `.import-cache/repos/ai-marketing/skills/market-landing/SKILL.md` |
| `marketing-audit-pack/workflows/market-brand/SKILL.md` | `.import-cache/repos/ai-marketing/skills/market-brand/SKILL.md` |
| `marketing-audit-pack/workflows/market-seo/SKILL.md` | `.import-cache/repos/ai-marketing/skills/market-seo/SKILL.md` |

## 改动

- 按固定 commit 抓取，只引入 Markdown/YAML/TXT 文本文件。
- 未引入脚本、图片、测试、示例与构建产物。
- 场景包外层路由 `SKILL.md` 为本仓库改写；workflow 保留上游正文，仅按需调整入口名称。
- 卡面与详情字段见 `skill.json`。

## 未包含

- 上游仓库中未列入本包的文件与目录。
- 备注：英文营销技能；卡面与详情为中文，正文保留英文。未引入安装脚本。
