# 来源与转换记录

- 来源仓库：https://github.com/op7418/Humanizer-zh
- 来源 commit：`f4518a8eab97b8bfebc66a89d34320a89bef6930`
- 许可：MIT（Copyright (c) 2026 歸藏），原件见 `LICENSE-op7418`
- 抓取日期：2026-12-07
- 转换方式：保留 `SKILL.md` 正文与编辑规则；只做 Popwave 元数据适配

## 改动

- 删除 Claude 专属 `allowed-tools` 与 `metadata` frontmatter。
- 补充 `name`、`summary`、`description`、`version`、`author` frontmatter，与 `skill.json` 一致。
- 正文未改；未包含 `tests/` 与 `README.md`。

## 上游说明

- 本技能是编辑指导，不是独立检测程序；不能证明文章由谁撰写，也不保证通过任何 AI 检测器。
- 上游同时注明参考了 blader/humanizer、Humanizer-zh PR #39、hardikpandya/stop-slop 等来源，详见上游 README。
