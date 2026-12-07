# 来源与改动说明

- 上游仓库：https://github.com/AIScientists-Dev/academic-humanizer
- 上游 commit：`94b88b23703bed7df507acae7d6d5876209a0cdf`
- 上游许可：NOASSERTION（见 `LICENSE-AIScientists-Dev`）
- 抓取日期：2026-12-08

## 引入路径

| 本包文件 | 上游路径 |
| --- | --- |
| `SKILL.md` | `repos/academic-humanizer/SKILL.md` |

## 改动

- 按固定 commit 抓取，只引入 Markdown/YAML/TXT 文本文件。
- 未引入脚本、图片、测试、示例与构建产物。
- 场景包外层路由 `SKILL.md` 为本仓库改写；workflow 保留上游正文，仅按需调整入口名称。
- 卡面与详情字段见 `skill.json`。

## 未包含

- 上游仓库中未列入本包的文件与目录。
- 备注：上游 SKILL.md 标注 MIT，仓库 LICENSE 为自定义文本；按 GitHub API 记录 NOASSERTION，保留 LICENSE 原文。
