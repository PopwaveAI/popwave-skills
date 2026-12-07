# 来源与改动说明

- 上游仓库：https://github.com/larashero3-dotcom/lieflat-gongwen
- 上游 commit：`c17e885c557930a7d1b1e34c0dc1bada47af2dad`
- 上游许可：NOASSERTION（见 `LICENSE-larashero3-dotcom`）
- 抓取日期：2026-12-08

## 引入路径

| 本包文件 | 上游路径 |
| --- | --- |
| `SKILL.md` | `api/lieflat/SKILL.md` |
| `参数卡.md` | `api/lieflat/参数卡.md` |
| `标题技法库.md` | `api/lieflat/标题技法库.md` |
| `句子对照库.md` | `api/lieflat/句子对照库.md` |
| `公文语料/语言DNA.md` | `api/lieflat/公文语料/语言DNA.md` |
| `公文语料/结构全量统计.md` | `api/lieflat/公文语料/结构全量统计.md` |
| `公文语料/文章结构模板.md` | `api/lieflat/公文语料/文章结构模板.md` |
| `公文语料/写作视角与认知框架.md` | `api/lieflat/公文语料/写作视角与认知框架.md` |
| `党建语料/党建DNA.md` | `api/lieflat/党建语料/党建DNA.md` |
| `党建语料/文章结构模板.md` | `api/lieflat/党建语料/文章结构模板.md` |
| `党建语料/写作视角与认知框架.md` | `api/lieflat/党建语料/写作视角与认知框架.md` |
| `参考/法定公文样例/README.md` | `api/lieflat/参考/法定公文样例/README.md` |

## 改动

- 按固定 commit 抓取，只引入 Markdown/YAML/TXT 文本文件。
- 未引入脚本、图片、测试、示例与构建产物。
- 场景包外层路由 `SKILL.md` 为本仓库改写；workflow 保留上游正文，仅按需调整入口名称。
- 卡面与详情字段见 `skill.json`。

## 未包含

- 上游仓库中未列入本包的文件与目录。
- 备注：上游许可为 NOASSERTION，按用户要求先上线并保留来源；收到授权反馈按 24 小时下架流程处理。
