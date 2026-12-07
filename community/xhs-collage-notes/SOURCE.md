# 来源与改动说明

- 上游仓库：https://github.com/kiki-lgtm-dot/light-retro-collage-xiaohongshu-skill
- 上游 commit：`1a9ce95463eb97a9878294a7de38ae38d42624dc`
- 上游许可：Apache-2.0（见 `LICENSE-kiki-lgtm-dot`）
- 抓取日期：2026-12-08

## 引入路径

| 本包文件 | 上游路径 |
| --- | --- |
| `SKILL.md` | `api/kiki/SKILL.md` |
| `references/content-contract.md` | `api/kiki/references/content-contract.md` |
| `references/image-asset-contract.md` | `api/kiki/references/image-asset-contract.md` |
| `references/layout-contract.md` | `api/kiki/references/layout-contract.md` |
| `references/research-protocol.md` | `api/kiki/references/research-protocol.md` |

## 改动

- 按固定 commit 抓取，只引入 Markdown/YAML/TXT 文本文件。
- 未引入脚本、图片、测试、示例与构建产物。
- 场景包外层路由 `SKILL.md` 为本仓库改写；workflow 保留上游正文，仅按需调整入口名称。
- 卡面与详情字段见 `skill.json`。

## 未包含

- 上游仓库中未列入本包的文件与目录。
- 备注：上游含图片渲染脚本与大体积素材，本包只保留提示词与契约文件。
