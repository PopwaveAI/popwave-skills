# 来源与改动说明

- 上游仓库：https://github.com/conorbronsdon/avoid-ai-writing
- 上游 commit：`76f901c5eb8be037b7c2701c81bd210c5bd33945`
- 上游许可：MIT（见 `LICENSE-conorbronsdon`）
- 抓取日期：2026-12-08

## 引入路径

| 本包文件 | 上游路径 |
| --- | --- |
| `SKILL.md` | `repos/avoid-ai/SKILL.md` |
| `references/patterns.md` | `repos/avoid-ai/references/patterns.md` |

## 改动

- 按固定 commit 抓取，只引入 Markdown/YAML/TXT 文本文件。
- 未引入脚本、图片、测试、示例与构建产物。
- 场景包外层路由 `SKILL.md` 为本仓库改写；workflow 保留上游正文，仅按需调整入口名称。
- 卡面与详情字段见 `skill.json`。

## 未包含

- 上游仓库中未列入本包的文件与目录。
- 备注：上游含检测脚本与评测资料，本包只保留提示词与模式库；模式库 162KB，Web 端用 webInclude 只收 SKILL.md。
