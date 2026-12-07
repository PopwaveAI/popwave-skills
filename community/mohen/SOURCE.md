# 来源与改动说明

- 上游仓库：https://github.com/cxzxx783/mohen
- 上游 commit：`561f0b44f4a929db60cd34fb9f74e8527906da45`
- 上游许可：NOASSERTION（见 `LICENSE-cxzxx783`）
- 抓取日期：2026-12-08

## 引入路径

| 本包文件 | 上游路径 |
| --- | --- |
| `SKILL.md` | `api/mohen/SKILL.md` |
| `lib/00-选题与素材.md` | `api/mohen/lib/00-选题与素材.md` |
| `lib/01-标题生成.md` | `api/mohen/lib/01-标题生成.md` |
| `lib/02-去AI味写作.md` | `api/mohen/lib/02-去AI味写作.md` |
| `lib/03-质控评分.md` | `api/mohen/lib/03-质控评分.md` |
| `lib/04-平台适配.md` | `api/mohen/lib/04-平台适配.md` |
| `lib/05-改稿投稿.md` | `api/mohen/lib/05-改稿投稿.md` |
| `lib/06-写前调研与实战库.md` | `api/mohen/lib/06-写前调研与实战库.md` |
| `lib/附录-新手速成.md` | `api/mohen/lib/附录-新手速成.md` |

## 改动

- 按固定 commit 抓取，只引入 Markdown/YAML/TXT 文本文件。
- 未引入脚本、图片、测试、示例与构建产物。
- 场景包外层路由 `SKILL.md` 为本仓库改写；workflow 保留上游正文，仅按需调整入口名称。
- 卡面与详情字段见 `skill.json`。

## 未包含

- 上游仓库中未列入本包的文件与目录。
- 备注：上游许可为 NOASSERTION，按用户要求先上线并保留来源；收到授权反馈按 24 小时下架流程处理。
