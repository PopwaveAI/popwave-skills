# 来源与改动说明

- 上游仓库：https://github.com/Fenng/Tech-Doc-Style-Chinese
- 上游 commit：`b119d01c9bb7cd132b3c62fafdff34227c4410d1`
- 上游许可：MIT（见 `LICENSE-Fenng`）
- 抓取日期：2026-12-08

## 引入路径

| 本包文件 | 上游路径 |
| --- | --- |
| `SKILL.md` | `repos/tech-doc-cn/SKILL.md` |
| `references/api-status-copy.md` | `repos/tech-doc-cn/references/api-status-copy.md` |
| `references/controlled-technical-chinese.md` | `repos/tech-doc-cn/references/controlled-technical-chinese.md` |
| `references/project-overrides-example.md` | `repos/tech-doc-cn/references/project-overrides-example.md` |
| `references/terminology-and-typography.md` | `repos/tech-doc-cn/references/terminology-and-typography.md` |

## 改动

- 按固定 commit 抓取，只引入 Markdown/YAML/TXT 文本文件。
- 未引入脚本、图片、测试、示例与构建产物。
- 场景包外层路由 `SKILL.md` 为本仓库改写；workflow 保留上游正文，仅按需调整入口名称。
- 卡面与详情字段见 `skill.json`。

## 未包含

- 上游仓库中未列入本包的文件与目录。
