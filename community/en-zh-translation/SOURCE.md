# 来源与改动说明

- 上游仓库：https://github.com/HoraceLuBFA/en-zh-translation-polish
- 上游 commit：`a626bbf02e83bb4a173715483be0e7054c210f92`
- 上游许可：MIT（见 `LICENSE-HoraceLuBFA`）
- 抓取日期：2026-12-08

## 引入路径

| 本包文件 | 上游路径 |
| --- | --- |
| `en-zh-translation/reference/techniques.md` | `.import-cache/repos/en-zh/reference/techniques.md` |
| `en-zh-translation/reference/text-analysis-and-qa.md` | `.import-cache/repos/en-zh/reference/text-analysis-and-qa.md` |
| `en-zh-translation/reference/translationese-symptoms.md` | `.import-cache/repos/en-zh/reference/translationese-symptoms.md` |
| `SKILL.md` | `repos/en-zh/SKILL.md` |

## 改动

- 按固定 commit 抓取，只引入 Markdown/YAML/TXT 文本文件。
- 未引入脚本、图片、测试、示例与构建产物。
- 场景包外层路由 `SKILL.md` 为本仓库改写；workflow 保留上游正文，仅按需调整入口名称。
- 卡面与详情字段见 `skill.json`。

## 未包含

- 上游仓库中未列入本包的文件与目录。
