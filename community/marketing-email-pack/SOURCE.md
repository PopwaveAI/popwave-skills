# 来源与改动说明

- 上游仓库：https://github.com/coreyhaines31/marketingskills
- 上游 commit：`b985a4d730746020a35e0cc5b40b41ce09b296d4`
- 上游许可：MIT（见 `LICENSE-coreyhaines31`）
- 抓取日期：2026-12-08

## 引入路径

| 本包文件 | 上游路径 |
| --- | --- |
| `marketing-email-pack/workflows/emails/references/copy-guidelines.md` | `.import-cache/repos/marketingskills/skills/emails/references/copy-guidelines.md` |
| `marketing-email-pack/workflows/emails/references/email-types.md` | `.import-cache/repos/marketingskills/skills/emails/references/email-types.md` |
| `marketing-email-pack/workflows/emails/references/price-change-sequence.md` | `.import-cache/repos/marketingskills/skills/emails/references/price-change-sequence.md` |
| `marketing-email-pack/workflows/emails/references/sequence-templates.md` | `.import-cache/repos/marketingskills/skills/emails/references/sequence-templates.md` |
| `marketing-email-pack/workflows/emails/SKILL.md` | `.import-cache/repos/marketingskills/skills/emails/SKILL.md` |
| `marketing-email-pack/workflows/cold-email/references/benchmarks.md` | `.import-cache/repos/marketingskills/skills/cold-email/references/benchmarks.md` |
| `marketing-email-pack/workflows/cold-email/references/deliverability.md` | `.import-cache/repos/marketingskills/skills/cold-email/references/deliverability.md` |
| `marketing-email-pack/workflows/cold-email/references/follow-up-sequences.md` | `.import-cache/repos/marketingskills/skills/cold-email/references/follow-up-sequences.md` |
| `marketing-email-pack/workflows/cold-email/references/frameworks.md` | `.import-cache/repos/marketingskills/skills/cold-email/references/frameworks.md` |
| `marketing-email-pack/workflows/cold-email/references/linkedin-outreach.md` | `.import-cache/repos/marketingskills/skills/cold-email/references/linkedin-outreach.md` |
| `marketing-email-pack/workflows/cold-email/references/multichannel-cadence.md` | `.import-cache/repos/marketingskills/skills/cold-email/references/multichannel-cadence.md` |
| `marketing-email-pack/workflows/cold-email/references/outbound-plays.md` | `.import-cache/repos/marketingskills/skills/cold-email/references/outbound-plays.md` |
| `marketing-email-pack/workflows/cold-email/references/personalization.md` | `.import-cache/repos/marketingskills/skills/cold-email/references/personalization.md` |
| `marketing-email-pack/workflows/cold-email/references/reply-handling.md` | `.import-cache/repos/marketingskills/skills/cold-email/references/reply-handling.md` |
| `marketing-email-pack/workflows/cold-email/references/subject-lines.md` | `.import-cache/repos/marketingskills/skills/cold-email/references/subject-lines.md` |
| `marketing-email-pack/workflows/cold-email/SKILL.md` | `.import-cache/repos/marketingskills/skills/cold-email/SKILL.md` |
| `marketing-email-pack/workflows/sms/references/compliance.md` | `.import-cache/repos/marketingskills/skills/sms/references/compliance.md` |
| `marketing-email-pack/workflows/sms/references/platforms.md` | `.import-cache/repos/marketingskills/skills/sms/references/platforms.md` |
| `marketing-email-pack/workflows/sms/references/sequence-templates.md` | `.import-cache/repos/marketingskills/skills/sms/references/sequence-templates.md` |
| `marketing-email-pack/workflows/sms/references/whatsapp.md` | `.import-cache/repos/marketingskills/skills/sms/references/whatsapp.md` |
| `marketing-email-pack/workflows/sms/SKILL.md` | `.import-cache/repos/marketingskills/skills/sms/SKILL.md` |
| `marketing-email-pack/workflows/popups/SKILL.md` | `.import-cache/repos/marketingskills/skills/popups/SKILL.md` |
| `marketing-email-pack/workflows/lead-magnets/references/benchmarks.md` | `.import-cache/repos/marketingskills/skills/lead-magnets/references/benchmarks.md` |
| `marketing-email-pack/workflows/lead-magnets/references/content-to-skill-corpus-design.md` | `.import-cache/repos/marketingskills/skills/lead-magnets/references/content-to-skill-corpus-design.md` |
| `marketing-email-pack/workflows/lead-magnets/references/content-to-skill-release.md` | `.import-cache/repos/marketingskills/skills/lead-magnets/references/content-to-skill-release.md` |
| `marketing-email-pack/workflows/lead-magnets/references/content-to-skill.md` | `.import-cache/repos/marketingskills/skills/lead-magnets/references/content-to-skill.md` |
| `marketing-email-pack/workflows/lead-magnets/references/format-guide.md` | `.import-cache/repos/marketingskills/skills/lead-magnets/references/format-guide.md` |
| `marketing-email-pack/workflows/lead-magnets/SKILL.md` | `.import-cache/repos/marketingskills/skills/lead-magnets/SKILL.md` |
| `marketing-email-pack/workflows/churn-prevention/references/cancel-flow-patterns.md` | `.import-cache/repos/marketingskills/skills/churn-prevention/references/cancel-flow-patterns.md` |
| `marketing-email-pack/workflows/churn-prevention/references/dunning-playbook.md` | `.import-cache/repos/marketingskills/skills/churn-prevention/references/dunning-playbook.md` |
| `marketing-email-pack/workflows/churn-prevention/SKILL.md` | `.import-cache/repos/marketingskills/skills/churn-prevention/SKILL.md` |

## 改动

- 按固定 commit 抓取，只引入 Markdown/YAML/TXT 文本文件。
- 未引入脚本、图片、测试、示例与构建产物。
- 场景包外层路由 `SKILL.md` 为本仓库改写；workflow 保留上游正文，仅按需调整入口名称。
- 卡面与详情字段见 `skill.json`。

## 未包含

- 上游仓库中未列入本包的文件与目录。
- 备注：英文营销技能；卡面与详情为中文，正文保留英文。只引入 Markdown 参考，未引入脚本与大体积资产。
