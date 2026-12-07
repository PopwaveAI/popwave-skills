# 来源与改动说明

- 上游仓库：https://github.com/mini20201314-crypto/xhs-ai-tools-writer
- 上游 commit：`8f905b5b9ca627b46e255205a74f34c3b63ba3a4`
- 上游许可：MIT（见 `LICENSE-mini20201314-crypto`）
- 抓取日期：2026-12-08

## 引入路径

| 本包文件 | 上游路径 |
| --- | --- |
| `SKILL.md` | `repos/xhs-ai-tools/skills/xhs-ai-tools-writer/SKILL.md` |
| `refs/title-formulas.md` | `repos/xhs-ai-tools/skills/xhs-ai-tools-writer/refs/title-formulas.md` |
| `refs/qc-checklist.md` | `repos/xhs-ai-tools/skills/xhs-ai-tools-writer/refs/qc-checklist.md` |
| `refs/forbidden.md` | `repos/xhs-ai-tools/skills/xhs-ai-tools-writer/refs/forbidden.md` |
| `refs/persona.md` | `repos/xhs-ai-tools/skills/xhs-ai-tools-writer/refs/persona.md` |

## 改动

- 按固定 commit 抓取，只引入 Markdown/YAML/TXT 文本文件。
- 未引入脚本、图片、测试、示例与构建产物。
- 场景包外层路由 `SKILL.md` 为本仓库改写；workflow 保留上游正文，仅按需调整入口名称。
- 卡面与详情字段见 `skill.json`。

## 未包含

- 上游仓库中未列入本包的文件与目录。
