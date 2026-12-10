# Skill 分类表

> 依据专家配置图（2026-08-13）整理的 skill 分类索引。图中 5 位专家各自绑定一组 skill；未在图中分配、但属于某专家命名空间家族的 skill 归入「通用·子组件」区，可按需提升到对应专家。
>
> 注（2026-10-29 平台编队）：写作类官方专家收口为番茄 / 起点 / 晋江 / 七猫 / 知乎短篇五个平台专家，每位只绑「大纲 + 正文」两个平台技能。长篇由 `pop-snow-seed` / `pop-snow-write` 复制出 `pop-{platform}-outline` / `pop-{platform}-write` 四套，首版内容一致；短篇由旧 7 步链压缩为 `short-zhihu-outline` / `short-zhihu-write`。snow / lantern / emergent / 中篇 / 短篇旧链从市场隐藏；2026-10-30 起这些隐藏 skill 已从仓库 `skills/` 下架，移到本地归档 `archive/skills/`（不入库）。仍被可见 skill 引用的 `pop-visual-shared`、`pop-outline`、`short-reviewer`、`pop-shared-skill-create` 继续留在 `skills/`。
>
> 注（2026-11-05 六环节重构，需求 0430）：长篇由「大纲 + 正文」拆成六个环节技能：`pop-{platform}-idea` / `-setting` / `-character` / `-plot` / `-write` / `-recap`。番茄已绑六包并接 v2 槽位协议。起点 / 晋江 / 七猫先复制 `idea` / `setting` / `character` / `plot` / `recap` 五个占位包；`-write` 未替换，仍配旧 `-outline` 使用，等平台切换时再一起换。旧 `pop-fanqie-outline` / `pop-{platform}-write` 保留一个版本作薄壳。

| 平台 | 环节技能 | 状态 |
|:--|:--|:--|
| 番茄网文专家 | `pop-fanqie-*` 六包 | 已绑定 |
| 起点网文专家 | `pop-qidian-*` 五个占位包 + 旧 outline/write | 占位 |
| 晋江网文专家 | `pop-jinjiang-*` 五个占位包 + 旧 outline/write | 占位 |
| 七猫网文专家 | `pop-qimao-*` 六包 + outline 总入口 | 2026-12-10 世界驱动流程＋灵异镇关专项：承诺→世界→主角入口→故事核心→人物→全书方向/首卷→前十章；含 100 本案例、异常/力量/防务模板、60–70 章容量与战斗审查门禁 |
| 知乎短篇专家 | `short-zhihu-outline` / `short-zhihu-write` | 未重构 |

## 一、五大专家 → Skill 对应

| # | 专家 | 消耗 | 说明 | 对应 Skill |
|:--|:--|:--|:--|:--|
| 1 | 番茄长篇网文专家 | 中 | 番茄/七猫等长篇网文创作（完整创作管线：立项→舞台→剧情→正文→审核） | `pop-snow-seed` `pop-snow-stage` `pop-snow-plot` `pop-outline` `pop-write` `pop-review` `pop-snow-pipeline` `pop-snow-research` `pop-dna-style` |
| 2 | 小说推书与IP化专家 | 高 | 网文→漫画/IP 化改编与视觉资产生产（跨平台视觉改编） | `pop-visual-style` `pop-visual-shared` `pop-visual-pipeline` `pop-visual-oc` `pop-visual-cover` `pop-visual-comic` `pop-visual-asset` `pop-comic-content` `pop-visual-art-bible` |
| 3 | 起点长篇网文专家 | 中 | 起点长篇网文创作（测试调整中；写作含 dnlike/海贼王类 流派专属） | `pop-snow-seed` `pop-snow-stage` `pop-snow-plot` `pop-outline` `pop-write` `pop-review` `pop-snow-pipeline` `pop-snow-research` |
| 4 | 网文拆书专家 | 高 | 长篇网文解构/逆向分析（计算密集） | `pop-decon` `pop-decon-dimension` |
| 5 | 短篇小说专家 | 低 | 知乎/豆瓣/每日阅读等短篇创作 | `short-body-generator` `short-idea-refiner` `short-opening-designer` `short-plot-structurer` `short-platform-orientation` `short-reviewer` `short-text-deconstructor` |
| 6 | Mirror 创作专家 | — | 镜界（Mirroric）创作方法论专家系列——**已归档 `temp/`（2026-09-11），方法论由灯塔流系列承接** | （归档）`pop-mirror-pipeline` `pop-mirror-onboard` `pop-mirror-world` `pop-mirror-character` `pop-mirror-opening` `pop-mirror-plot` `pop-mirror-write` `pop-mirror-deai` `pop-mirror-review` → `temp/` |
| 7 | 灯塔流专家 | 中 | 滚动化长篇规划（只锁灯塔四样、开篇读者验证前置、方向总表每卷一句话、滚动两卷；snow 完全体承接 outline/write/research） | `pop-lantern-pipeline` `pop-lantern-seed` `pop-lantern-world` `pop-lantern-character` `pop-lantern-opening` `pop-lantern-plot` `pop-review`（复用 `pop-outline` `pop-write` `pop-snow-research`） |
| 8 | 涌现流专家 | 低 | 先写后补试味流（只锁主角立身一句话+文风承诺+模糊灯塔；黄金三章直接写试味；滚动写章循环；阶段性回看；试味成功可转灯塔流稳定长跑） | `pop-emergent-pipeline` `pop-emergent-seed` `pop-emergent-opening` `pop-outline` `pop-write` `pop-review`（复用 `pop-snow-research`、`pop-write` 脚本） |

> 注（2026-09-11 review 收敛）：三线 review（`pop-lantern-review`/`pop-snow-review`/`pop-emergent-review`）同理由收敛为**一份共用中性名 skill `pop-review`**（蓝本＝灯塔，判别最全的八项）。线间差异收进其 `§0 系列适配表`（认线／本章日志路径／状态档／回看方式／线内特有动作：灯塔＝剧末回看+配方生效回填｜雪花＝无独立回看｜涌现＝阶段性回看+已长出设定落账本）；判别标准取并集八项（雪花原 6 项补上爽点密度与情绪达标）；去AI味脚本统一指 `<pop-snow-pipeline 包根>/scripts/deai_gate.py`。三线 pipeline 依赖与下游指针同步改指。旧三包删除。至此 write/outline/review 三件套全部收敛为中性名共用 skill。
>
> 注（2026-09-11 outline 收敛）：三线 outline（`pop-lantern-outline`/`pop-snow-outline`/`pop-emergent-outline`）同理由收敛为**一份共用中性名 skill `pop-outline`**（蓝本＝灯塔）。线间差异收进其 `§0 系列适配表`（认线／上游输入源／章纲输出路径／配置哪套库／线内纪律：灯塔＝单章自补位｜雪花＝情绪标准先行·无独立套路库｜涌现＝一次排1-3章·舞台只从装配单取·新设定从模板库选）；库并入本包（`references/剧情-情绪打分表.md` 消费副本＋`references/内容库/套路库.md`）。三线 pipeline 依赖、plot/state/research 下游指针同步改指。旧三包删除。
>
> 注（2026-09-11 write 收敛）：三线 write（`pop-lantern-write`/`pop-snow-write`/`pop-emergent-write`）骨架同质、三份副本反复陈旧，收敛为**一份共用中性名 skill `pop-write`**（不带系列中缀，蓝本＝灯塔）。线间差异全部收进其 `§0 系列适配表`（认线／上游输入源／章纲日志路径／文风资源／线内纪律）；文风资源并入 `<pop-write 包根>/references/`（`夜无疆.md`＋`文风兜底/` 22 赛道档＋辰东写死档）；`word-count.ps1` 随包，去AI味脚本沿用共用宿主 `<pop-snow-pipeline 包根>/scripts/deai_gate.py`。三线 pipeline 依赖清单、seed/outline 指针同步改指。旧三包删除。
>
> 注（2026-08-31 snow 定名）：统一管线八件定名 snow 家族（雪花流，L0→L1→L2→L3 逐层扩写）——`pop-snow-seed`（四层共创全书大纲）/ `pop-snow-stage`（首喷+卷级刷新）/ `pop-snow-plot`（卷需求brief/卷纲/幕白描）/ `pop-outline`（章纲组装）/ `pop-write`（章纲消费+文风兜底23份）/ `pop-review`（四步审核三范式）/ `pop-snow-pipeline`（phase 链+卷循环 2a-2g）/ `pop-snow-research`（三模式+wiki主源）。test 系列 5 件（adapt/lite/plot/research/write）已删除；旧族 7 件（`pop-fanqie-seed/plot/write`、`pop-qidian-seed/plot/write/research`）同日删除退役（备份 temp/_backup-oldfamily-20260831/）。
>
> 注（2026-08-31 合并史）：world/character 两轮合并落定——先三族各自合并，再按喷漆模型合并为舞台引擎（首喷/卷级刷新双模式），旧 `pop-world` `pop-character` 及三族 world/character 共 8 件废弃删除；review 三族合并为通用四步审核，旧 `pop-qidian-review` `pop-fanqie-review` `test-review` 3 件废弃删除；pipeline 三族合并（统一 phase 链 1→2→卷循环 2a-2g），旧 `pop-qidian-pipeline` `pop-fanqie-pipeline` `test-pipeline` 3 件废弃删除。
>
> 注（2026-08-31 全书大纲架构）：`pop-snow-seed` v3.0.0 重构——立项产出从"六要素PRD"改为与用户共创四层全书大纲（`00-L0核心卖点`/`01-命运图`/`02-命运图plus`/`03-全书大纲`），定全书即宪法；L0 核心卖点从 `卖点引擎库`（wiki.popwave.cn 顶层库）选已验证引擎杂交，过三关后进 L1。下游对齐——`pop-snow-stage` v1.1.0 首喷消费全书大纲，`pop-snow-plot` v2.0.0 在大纲本卷切片批额内展开（新增六问之"大纲批额对齐"防数值失控），`pop-snow-pipeline` v1.1.0 归位/就绪/可调度清单同步改指。
>
> 注（2026-09-11 灯塔流定名）：mirror 系列（pop-mirror-* 9 件）归档 `temp/`；灯塔流建独立系列 `pop-lantern-*`（pipeline/seed/world/character/opening/plot/review），照 snow 工程规范（SKILL.md + skill.json + CHANGELOG.md + templates/references）——只锁方向、滚动细化：方向总表（每卷一句话）为全书唯一半固定卷级规划，卷级硬约束滚动细化该卷时才执行，开篇读者验证前置、先于卷方向；outline/write/research 直接复用 snow（雪花流为完全体），不建双份。
>
> 注（2026-09-11 涌现流定名）：涌现流建独立系列 `pop-emergent-*`（pipeline/seed/opening/outline/write/review 六件），照 snow 工程规范——先写后补试味：只锁主角立身一句话＋文风承诺＋模糊灯塔（结局方向一句话），黄金三章直接写试味（opening 融合写与评），滚动写章循环（轻量章纲→直接写→三源审查回填账本），阶段性回看四问（味道/连续性/灯塔清晰化/转灯塔流）。与灯塔流是两段式不是并列：涌现流负责最快试出味道，试味成功确定写长后转灯塔流（反推方向总表→回填卷1卷纲→设定交接→状态迁移）。research 复用 snow，write 的检查脚本只剩 `word-count.ps1`（随本包；去AI味脚本已移出，见下条）。
>
> 注（2026-09-20 去AI味收口）：**三条长篇链路不再自带去AI味环节**。原先 snow／lantern／emergent 各包、以及 `pop-write`／`pop-outline`／`pop-review`／`pop-critic-panel`／`pop-decon`／`pop-decon-dimension`／`pop-dna-style` 里的「存档后跑 deai_gate、回报 `去AI味:档名|PASS`」整节、交接协议与红线条目一并删除——存档就是存档，不再有这一环。去AI味只剩一个执行方：`pop-ai-reduce-lite`。脚本宿主同步由 `<pop-snow-pipeline 包根>/scripts/deai_gate.py` 迁到 **`<pop-ai-reduce-lite 包根>/scripts/deai_gate.py`**（配置 `deai_profiles.json` 随迁，脚本按自身目录读配置），旧宿主目录已删。上面几条 2026-09-11 注里写的旧路径以此条为准。`pop-ai-reduce-lite` 升到 v5.1.0：八条语感规则 ＋ 标点规范化（引号字形必须全换），做成一次交付。

## 二、共享工具

| Skill | 作用 | 归属专家 |
|:--|:--|:--|
| `tool-download-webnovel` | 网文搜索下载 | 番茄 / 起点 / 拆书共用 |

## 三、通用 Skill（图中未分配）

按命名空间家族分组，建议归入对应专家的子组件：

### 拆书子组件（decon 家族，供「网文拆书专家」调用）
家已精简为 2：`pop-decon`（入口） / `pop-decon-dimension`（单书深度wiki主引擎：L1批次拆解→L2六模块成品）。旧维度/设计包/立项子 skill 已总部内吸合并。

### 视频与物料（推书/IP 化延伸）
`pop-video-brand` `pop-video-comic` `pop-content-card` `pop-comic-test`

### 推书
`pop-recommend`

### 去AI味改写
`pop-ai-reduce-lite`——三线之外唯一的去AI味执行方：八条语感规则改写正文，同一次交付里统一标点字形（引号必须全换），改完自查回报。脚本 `scripts/deai_gate.py` 与 `scripts/deai_profiles.json` 随本包，是全库唯一宿主；三条长篇链路不再自带这一环。

### 编辑与查稿
`pop-editor`——三个检查模式（文风质感／剧情内容／情绪节奏），一次只跑一个：拆段后拿毛病清单逐段打分出汇总报告；对章纲核兑现／落点／推进／钩子／矛盾；用情绪表逐点标分并查密度（每 300 字至少 1 个 4 分情绪点）。**番茄／起点／灯塔／涌现四条长篇线共用**（与 `pop-review` 的分工：review 管章节验收存档，editor 管查稿找问题）。

### 前端设计评审
`pop-design-critique`——审截图不改代码：按可用性／视觉层次／一致性／可读性四维挑问题，每条必须落到「位置-问题-影响」，按阻断／干扰／打磨定级，上限 10 条。缺「用户在这一页要完成什么」就不开审；交互、滚动、响应式、键盘可达标为未验证，不算验收。**与生成类技能的分工：`frontend-design`／`solo-design` 负责生成，本 skill 负责挑刺。**

### 元能力（skill 开发）
`pop-shared-skill-create`

## 四、命名空间速查

| 前缀 | 家族 | 归属 |
|:--|:--|:--|
| `pop-write` | **正文写作（三线共用·中性名）** | 灯塔/雪花/涌现共用（写作输入三条三线一致，见其 §0 写作输入；线间差异只剩路径与专有纪律） |
| `pop-outline` | **章纲（三线共用·中性名）** | 灯塔/雪花/涌现共用（线间差异见其 §0 系列适配表） |
| `pop-review` | **章节验收存档（三线共用·中性名）** | 灯塔/雪花/涌现共用（线间差异见其 §0 系列适配表） |
| `pop-editor` | **编辑查稿（三模式·中性名）** | 番茄/起点/灯塔/涌现四条长篇线共用（查稿找问题；验收存档归 `pop-review`） |
| `pop-snow-*` | 统一写作管线（雪花流） | 番茄/起点专家共用 |
| `pop-lantern-*` | 灯塔流（滚动化规划，只锁方向） | 独立专家家族（复用 snow outline/write/research） |
| `pop-emergent-*` | 涌现流（先写后补试味，设定从账本长出来） | 独立专家家族（复用 snow research/write 脚本；试味成功转灯塔流） |
| `pop-mirror-*` | Mirror 创作专家（镜界/Mirroric 方法论） | 独立专家家族（**已归档 temp/，2026-09-11**） |
| `pop-decon-*` | 网文拆解 | 拆书专家（子组件在通用区） |
| `pop-visual-*` `pop-comic-content` | 视觉/IP | 推书与IP化专家 |
| `short-*` | 短篇 | 短篇专家 |
| `pop-video-*` `pop-content-card` `pop-comic-test` `pop-recommend` | 视频物料/推书 | 通用·视频物料 |
| `pop-ai-reduce-lite` | 去AI味改写（全库唯一脚本宿主） | 通用 |
| `pop-design-critique` | 页面设计评审（只审不改） | 通用 |
| `pop-shared-skill-create` | skill 元能力 | 通用 |
| `tool-*` | 共享工具 | 跨专家共用 |

> `pop-fanqie-*` `pop-qidian-*`（起点/番茄旧族）已随 snow 定名（2026-08-31）删除退役，命名空间不再占用。
