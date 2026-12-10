# pop-qimao-recap

> 剧情 review 环节（七猫）：从已落盘正文提取事件、新事实、人物状态、伏笔与下一章钩子。
> 当前版本 2.1.0。

## 负责什么

输入：本章正文、本章章纲、`人物/人物索引.md`、上一版 recap。

输出：

- `.popwave/metrics/recap.json`：每章一条事件 + 一份当前状态，覆盖更新；保留带证据的富结构，供本地排查与后续读取。
- `剧情日志/全书日志.md` 增量：本章事件与新事实，追加，不改旧行。

不调写作工具：本环节由主 agent 按模板提取，避免正文与摘要混在同一产出里。

## 开书初始化（仅第一章前）

首次写 `ch001` 前，若尚无 `recap.json`，由 `character` 提供出场人物的初始位置、已知信息、持有物、伤损、关系阶段和当前目标，本环节只建立初始状态与空伏笔/未结线索表，不把任何计划写成“正文已发生”。`剧情日志/全书日志.md` 可先写一行“开书状态：ch001 尚未发布”，之后只追加正文事实。

## 流程

### Step 1 读料

- `正文/chNNN.md` 全文（`NNN` 为三位补零章号，如 `ch001`）。
- `章纲/chNNN.md`：核对章纲声明的事件是否都有落点。
- 用 `popwave_project_site_read` 读 `/pages/characters` 与 `/pages/plot`：只核对本章出场人物、未解决伏笔。
- 读 `/pages/snapshots/plot` 与最近两条 `/pages/snapshots/chapters`。
- 数据结构见 `templates/recap.schema.json`。

### Step 2 提取

按 schema 生成本章对象：

- `events`：本章真正发生的事，一句话一条；写清时间、地点、结果。
- `newFacts`：正文新出现且会影响后文的事实，带原文证据短语；推测写「待核」，不写进事实。
- `characterStates`：出场人物的位置、处境、关系阶段、已知信息、持有物品的变化；只写变化项。
- `openThreads`：伏笔与未兑现承诺，标 `open / advanced / resolved`，记首次与最近章节。
- `nextHooks`：章末钩子，指向下一章。
- `conflicts`：与章纲、人物卡、世界底线不一致的地方；只记录，不自行改设定。
- **灵异镇关附加账**：主 tag 命中时，在 `characterStates` 的变化中记录力量使用、污染/失控、身份注销和组织权限；在 `newFacts`/`openThreads` 中分别登记异常规则验证、原始名单变化、封印物归属、撤离人数和未关闭节点。不得把“被替换/失踪/死亡/已撤离”混写成“都救出来了”。

### Step 3 落盘

1. 用 `popwave_project_site_update` 写 `pages.snapshots`：
   - `plot`：本章结束时的当前局面（summary 150–400 字、chapterId、openThreads ≤5）；
   - `chapters`：追加本章（chapterId／title／summary 60–160 字／openThreads）。

**总控快照投影（本地 recap 与提交结构分开）**：不能把本地 schema 整份提交。`chapterId` 用 `chNNN`，`title` 必须非空（没有章名用 `第NNN章`），`summary` 是 60–160 字字符串；`characters` 用实际出场人名字符串数组；`newFacts` 转成「事实；证据：原文短语」字符串数组写入 `facts`；`openThreads` 取各对象的 `note`（没有 note 才用 id）组成字符串数组；`nextHooks[].hook` 转成 `hooks` 字符串数组；`conflicts` 对象只取 `detail` 组成字符串数组；`characterStates` 转成 `{name,state,goal}`，其中 `state` 合并位置、处境、伤损等现有变化，`goal` 取目标变化（没有则留空），不要提交 `{name,changes}` 对象。`events`、完整证据、首末章和计划章号仍保留在本地 `recap.json`。人物档案 `currentState` 继续按角色字段单独 merge，不使用快照的扁平 `state/goal` 替代。

`chapterId` 与 `plot.chapterId` 都必须是带 `ch` 前缀的三位章号（如 `ch003`），不能写 `003`。提交 JSON 至少按下面形状构造（内容替换为本章真实信息，不能照抄示例事实）：

```json
{
  "chapterId": "ch003",
  "title": "本章标题",
  "summary": "60–160 字的本章结果与局面变化",
  "characters": ["王彦"],
  "characterStates": [{"name": "王彦", "state": "位置、处境与伤损", "goal": "当前目标"}],
  "facts": ["新事实；证据：本章原文短语"],
  "hooks": ["本章留下的具体悬念"],
  "conflicts": [],
  "openThreads": ["尚未结束的承诺或威胁"]
}
```

只有本轮实际挂载了 `popwave_project_site_read` 时，才在提交后回读刚写的章节快照，确认 `chapterId`、`facts`、`openThreads`、`characterStates` 没有因类型不符变空；被过滤时按上述映射修正。没有 read 工具时，只允许报告“update 已回执，未回读”，由 CLI/API 侧用 overview 验收，禁止声称已经回读。也不要因为无法回读就反复提交同一章快照。

2. 同步人物状态到 `pages.characters.roles`（只写变化项；不确定的不写）。
3. `recap.json`：保留最近章节条目，作为工具/排查用的本地镜像。
4. `剧情日志/全书日志.md`：追加本章事件与新事实；旧行不改。

### Step 4 门禁

1. 章纲声明的每个事件在 `events` 里都有落点，没有就记 `conflicts`。
2. 正文出现的每个名字，在 `人物/人物索引.md` 或总控 `characters.roles` 中有对应条目或别名映射。
3. 新事实带证据短语；没有证据的写「待核」。
4. 伏笔状态不倒退：`resolved` 不被改回 `open`。

## 红线

1. 不反写设定、章纲、人物卡；派生数据只读回填。
2. 不把计划写成已发生。
3. 不总结正文感悟，只记可核对的数据。
4. 不覆盖旧章节的事件与旧日志行。
