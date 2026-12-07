# 来源与改动说明

- 上游仓库：https://github.com/Dodaios/ste80-humanizer
- 上游 commit：`dc94757522792c4af70371a81a01465a6079ec28`
- 上游许可：MIT（见 `LICENSE-Dodaios`）
- 抓取日期：2026-12-08

## 引入路径

| 本包文件 | 上游路径 |
| --- | --- |
| `SKILL.md` | `repos/ste80/SKILL.md` |
| `references/ai-tells.md` | `repos/ste80/references/ai-tells.md` |
| `references/ste80-rules.md` | `repos/ste80/references/ste80-rules.md` |
| `references/strict-mode.md` | `repos/ste80/references/strict-mode.md` |
| `references/word-swaps.md` | `repos/ste80/references/word-swaps.md` |
| `references/worked-example.md` | `repos/ste80/references/worked-example.md` |

## 改动

- 按固定 commit 抓取，只引入 Markdown/YAML/TXT 文本文件。
- 未引入脚本、图片、测试、示例与构建产物。
- 场景包外层路由 `SKILL.md` 为本仓库改写；workflow 保留上游正文，仅按需调整入口名称。
- 卡面与详情字段见 `skill.json`。

## 未包含

- 上游仓库中未列入本包的文件与目录。
