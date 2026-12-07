# 来源与改动说明

- 上游仓库：https://github.com/sunshine-lang/sfumatoAI-writing-skill
- 上游 commit：`d406b6f378221939e229942921dde205751678bc`
- 上游许可：MIT（见 `LICENSE-sunshine-lang`）
- 抓取日期：2026-12-08

## 引入路径

| 本包文件 | 上游路径 |
| --- | --- |
| `SKILL.md` | `repos/sfumato/skills/sfumatoai-writing-skill/SKILL.md` |
| `references/brand-ip.md` | `repos/sfumato/skills/sfumatoai-writing-skill/references/brand-ip.md` |
| `references/content-standards.md` | `repos/sfumato/skills/sfumatoai-writing-skill/references/content-standards.md` |
| `references/delivery-contract.md` | `repos/sfumato/skills/sfumatoai-writing-skill/references/delivery-contract.md` |
| `references/pilot-agent-example.md` | `repos/sfumato/skills/sfumatoai-writing-skill/references/pilot-agent-example.md` |
| `references/visual-system.md` | `repos/sfumato/skills/sfumatoai-writing-skill/references/visual-system.md` |
| `references/xiaohongshu-operations.md` | `repos/sfumato/skills/sfumatoai-writing-skill/references/xiaohongshu-operations.md` |
| `assets/delivery-manifest.template.json` | `repos/sfumato/skills/sfumatoai-writing-skill/assets/delivery-manifest.template.json` |
| `assets/ip/LICENSE.txt` | `repos/sfumato/skills/sfumatoai-writing-skill/assets/ip/LICENSE.txt` |

## 改动

- 按固定 commit 抓取，只引入 Markdown/YAML/TXT 文本文件。
- 未引入脚本、图片、测试、示例与构建产物。
- 场景包外层路由 `SKILL.md` 为本仓库改写；workflow 保留上游正文，仅按需调整入口名称。
- 卡面与详情字段见 `skill.json`。

## 未包含

- 上游仓库中未列入本包的文件与目录。
- 备注：上游带品牌人物素材，默认不加载；本包只保留提示词与契约文件。
