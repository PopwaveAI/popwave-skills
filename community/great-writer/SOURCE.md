# 来源与改动说明

- 上游仓库：https://github.com/d-wwei/great-writer
- 上游 commit：`266bfd6ec26e5dedd23cd4b569e034b50b58d463`
- 上游许可：MIT（见 `LICENSE-d-wwei`）
- 抓取日期：2026-12-08

## 引入路径

| 本包文件 | 上游路径 |
| --- | --- |
| `SKILL.md` | `repos/great-writer/SKILL.md` |
| `core/adapt-protocol.md` | `repos/great-writer/core/adapt-protocol.md` |
| `core/core-finding.md` | `repos/great-writer/core/core-finding.md` |
| `core/humanizer.md` | `repos/great-writer/core/humanizer.md` |
| `core/research-protocol.md` | `repos/great-writer/core/research-protocol.md` |
| `core/review-protocol.md` | `repos/great-writer/core/review-protocol.md` |
| `core/seo-layer.md` | `repos/great-writer/core/seo-layer.md` |
| `core/style-learner.md` | `repos/great-writer/core/style-learner.md` |
| `core/visualization.md` | `repos/great-writer/core/visualization.md` |
| `core/writing-dna.md` | `repos/great-writer/core/writing-dna.md` |
| `core/writing-memory.md` | `repos/great-writer/core/writing-memory.md` |
| `modes/creative-writing.md` | `repos/great-writer/modes/creative-writing.md` |
| `modes/editorial-review.md` | `repos/great-writer/modes/editorial-review.md` |
| `modes/marketing-copy.md` | `repos/great-writer/modes/marketing-copy.md` |
| `modes/research-report.md` | `repos/great-writer/modes/research-report.md` |
| `modes/rewrite.md` | `repos/great-writer/modes/rewrite.md` |
| `modes/tech-article.md` | `repos/great-writer/modes/tech-article.md` |
| `modes/technical-docs.md` | `repos/great-writer/modes/technical-docs.md` |
| `modes/xiaohongshu.md` | `repos/great-writer/modes/xiaohongshu.md` |

## 改动

- 按固定 commit 抓取，只引入 Markdown/YAML/TXT 文本文件。
- 未引入脚本、图片、测试、示例与构建产物。
- 场景包外层路由 `SKILL.md` 为本仓库改写；workflow 保留上游正文，仅按需调整入口名称。
- 卡面与详情字段见 `skill.json`。

## 未包含

- 上游仓库中未列入本包的文件与目录。
- 备注：未引入 GitHub README 模式（27KB）与 bundled 合并文件，保留 8 种文体与 10 个核心模块。
