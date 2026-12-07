# 来源与改动说明

- 上游仓库：https://github.com/0xsline/short-drama
- 上游 commit：`8979a428c31a865421d661bdb606e24314b683a0`
- 上游许可：MIT（见 `LICENSE-0xsline`）
- 抓取日期：2026-12-08

## 引入路径

| 本包文件 | 上游路径 |
| --- | --- |
| `short-drama/references/compliance-checklist.md` | `.import-cache/repos/short-drama/references/compliance-checklist.md` |
| `short-drama/references/genre-guide.md` | `.import-cache/repos/short-drama/references/genre-guide.md` |
| `short-drama/references/hook-design.md` | `.import-cache/repos/short-drama/references/hook-design.md` |
| `short-drama/references/opening-rules.md` | `.import-cache/repos/short-drama/references/opening-rules.md` |
| `short-drama/references/paywall-design.md` | `.import-cache/repos/short-drama/references/paywall-design.md` |
| `short-drama/references/rhythm-curve.md` | `.import-cache/repos/short-drama/references/rhythm-curve.md` |
| `short-drama/references/satisfaction-matrix.md` | `.import-cache/repos/short-drama/references/satisfaction-matrix.md` |
| `short-drama/references/villain-design.md` | `.import-cache/repos/short-drama/references/villain-design.md` |
| `SKILL.md` | `repos/short-drama/SKILL.md` |

## 改动

- 按固定 commit 抓取，只引入 Markdown/YAML/TXT 文本文件。
- 未引入脚本、图片、测试、示例与构建产物。
- 场景包外层路由 `SKILL.md` 为本仓库改写；workflow 保留上游正文，仅按需调整入口名称。
- 卡面与详情字段见 `skill.json`。

## 未包含

- 上游仓库中未列入本包的文件与目录。
