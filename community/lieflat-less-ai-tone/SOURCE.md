# 来源与改动说明

- 上游仓库：https://github.com/larashero3-dotcom/lieflat-less-ai-tone
- 上游 commit：`fe77df00a27cf94428632ad449a4aecdcb83db41`
- 上游许可：NOASSERTION（见 `LICENSE-larashero3-dotcom`）
- 抓取日期：2026-12-08

## 引入路径

| 本包文件 | 上游路径 |
| --- | --- |
| `SKILL.md` | `repos/lieflat-tone/SKILL.md` |
| `DETECT.md` | `repos/lieflat-tone/DETECT.md` |
| `RESEARCH.md` | `repos/lieflat-tone/RESEARCH.md` |
| `RESEARCH.en.md` | `repos/lieflat-tone/RESEARCH.en.md` |
| `references/semantic-criteria.md` | `repos/lieflat-tone/references/semantic-criteria.md` |

## 改动

- 按固定 commit 抓取，只引入 Markdown/YAML/TXT 文本文件。
- 未引入脚本、图片、测试、示例与构建产物。
- 场景包外层路由 `SKILL.md` 为本仓库改写；workflow 保留上游正文，仅按需调整入口名称。
- 卡面与详情字段见 `skill.json`。

## 未包含

- 上游仓库中未列入本包的文件与目录。
- 备注：上游许可为 NOASSERTION，按用户要求先上线并保留来源；未引入脚本。
