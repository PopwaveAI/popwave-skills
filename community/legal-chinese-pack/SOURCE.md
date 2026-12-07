# 来源与改动说明

- 上游仓库：https://github.com/katejianglaw/refine-legal-chinese
- 上游 commit：`464c22b5425368e87733d6a271706fc86348fd0e + ca5a30cc0057e6964e8480873e40ef01ff1cc8ea`
- 上游许可：NOASSERTION（见 `LICENSE-katejianglaw`）
- 抓取日期：2026-12-08

## 引入路径

| 本包文件 | 上游路径 |
| --- | --- |
| `legal-chinese-pack/workflows/refine-legal-chinese/references/audience-and-role.md` | `.import-cache/repos/legal-cn/references/audience-and-role.md` |
| `legal-chinese-pack/workflows/refine-legal-chinese/references/context-modifiers.md` | `.import-cache/repos/legal-cn/references/context-modifiers.md` |
| `legal-chinese-pack/workflows/refine-legal-chinese/references/examples.md` | `.import-cache/repos/legal-cn/references/examples.md` |
| `legal-chinese-pack/workflows/refine-legal-chinese/references/function-agreement.md` | `.import-cache/repos/legal-cn/references/function-agreement.md` |
| `legal-chinese-pack/workflows/refine-legal-chinese/references/function-analysis.md` | `.import-cache/repos/legal-cn/references/function-analysis.md` |
| `legal-chinese-pack/workflows/refine-legal-chinese/references/function-decision.md` | `.import-cache/repos/legal-cn/references/function-decision.md` |
| `legal-chinese-pack/workflows/refine-legal-chinese/references/function-explanation.md` | `.import-cache/repos/legal-cn/references/function-explanation.md` |
| `legal-chinese-pack/workflows/refine-legal-chinese/references/function-record.md` | `.import-cache/repos/legal-cn/references/function-record.md` |
| `legal-chinese-pack/workflows/refine-legal-chinese/references/function-request.md` | `.import-cache/repos/legal-cn/references/function-request.md` |
| `legal-chinese-pack/workflows/refine-legal-chinese/references/function-response.md` | `.import-cache/repos/legal-cn/references/function-response.md` |
| `legal-chinese-pack/workflows/refine-legal-chinese/references/guided-start.md` | `.import-cache/repos/legal-cn/references/guided-start.md` |
| `legal-chinese-pack/workflows/refine-legal-chinese/references/legacy-rules-r001-r045.md` | `.import-cache/repos/legal-cn/references/legacy-rules-r001-r045.md` |
| `legal-chinese-pack/workflows/refine-legal-chinese/references/multi-document-review.md` | `.import-cache/repos/legal-cn/references/multi-document-review.md` |
| `legal-chinese-pack/workflows/refine-legal-chinese/references/oral-expression.md` | `.import-cache/repos/legal-cn/references/oral-expression.md` |
| `legal-chinese-pack/workflows/refine-legal-chinese/references/quality-checklist.md` | `.import-cache/repos/legal-cn/references/quality-checklist.md` |
| `legal-chinese-pack/workflows/refine-legal-chinese/references/routing-tests.md` | `.import-cache/repos/legal-cn/references/routing-tests.md` |
| `legal-chinese-pack/workflows/refine-legal-chinese/references/rule-index.md` | `.import-cache/repos/legal-cn/references/rule-index.md` |
| `legal-chinese-pack/workflows/refine-legal-chinese/references/source-index.md` | `.import-cache/repos/legal-cn/references/source-index.md` |
| `legal-chinese-pack/workflows/refine-legal-chinese/references/task-router.md` | `.import-cache/repos/legal-cn/references/task-router.md` |
| `legal-chinese-pack/workflows/refine-legal-chinese/references/terminology-map.md` | `.import-cache/repos/legal-cn/references/terminology-map.md` |
| `legal-chinese-pack/workflows/refine-legal-chinese/references/universal-guardrails.md` | `.import-cache/repos/legal-cn/references/universal-guardrails.md` |
| `workflows/refine-legal-chinese/SKILL.md` | `repos/legal-cn/SKILL.md` |
| `workflows/legal-writing-style/SKILL.md` | `repos/legal-style/SKILL.md` |
| `workflows/legal-writing-style/language-examples.md` | `repos/legal-style/language-examples.md` |
| `workflows/legal-writing-style/batch-01.md` | `repos/legal-style/batch-01.md` |

## 改动

- 按固定 commit 抓取，只引入 Markdown/YAML/TXT 文本文件。
- 未引入脚本、图片、测试、示例与构建产物。
- 场景包外层路由 `SKILL.md` 为本仓库改写；workflow 保留上游正文，仅按需调整入口名称。
- 卡面与详情字段见 `skill.json`。

## 未包含

- 上游仓库中未列入本包的文件与目录。
- 备注：两个上游许可分别为 NOASSERTION 与 NO-LICENSE，按用户要求先上线并保留来源；收到反馈按 24 小时下架。
