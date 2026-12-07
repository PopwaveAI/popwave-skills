# 来源与改动说明

- 上游仓库：https://github.com/ymstar/human-pen.skill
- 上游 commit：`d395a8c7286bca21373d926a289a361e8826f8ca`
- 上游许可：MIT（见 `LICENSE-ymstar`）
- 抓取日期：2026-12-08

## 引入路径

| 本包文件 | 上游路径 |
| --- | --- |
| `SKILL.md` | `repos/human-pen/skill.md` |
| `references/before-after-examples.md` | `repos/human-pen/references/before-after-examples.md` |
| `references/colloquial-replacements.md` | `repos/human-pen/references/colloquial-replacements.md` |
| `references/methodology-upgrade.md` | `repos/human-pen/references/methodology-upgrade.md` |
| `references/templates.md` | `repos/human-pen/references/templates.md` |
| `references/wechat-creation-guide.md` | `repos/human-pen/references/wechat-creation-guide.md` |
| `references/weibo-creation-guide.md` | `repos/human-pen/references/weibo-creation-guide.md` |
| `references/word-blacklist.md` | `repos/human-pen/references/word-blacklist.md` |
| `references/xiaohongshu-creation-guide.md` | `repos/human-pen/references/xiaohongshu-creation-guide.md` |
| `references/zhihu-creation-guide.md` | `repos/human-pen/references/zhihu-creation-guide.md` |

## 改动

- 按固定 commit 抓取，只引入 Markdown/YAML/TXT 文本文件。
- 未引入脚本、图片、测试、示例与构建产物。
- 场景包外层路由 `SKILL.md` 为本仓库改写；workflow 保留上游正文，仅按需调整入口名称。
- 卡面与详情字段见 `skill.json`。

## 未包含

- 上游仓库中未列入本包的文件与目录。
