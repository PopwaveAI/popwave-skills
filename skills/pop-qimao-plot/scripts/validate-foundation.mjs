#!/usr/bin/env node
// 七猫开书前门禁：只检查文件、章节与字段是否存在，不判断文学质量。
import { readFile, access, readdir } from 'node:fs/promises';
import path from 'node:path';

const args = process.argv.slice(2);
const valueOf = (name) => {
  const index = args.indexOf(name);
  return index >= 0 ? args[index + 1] : undefined;
};
const project = path.resolve(valueOf('--project') || process.cwd());
const stage = valueOf('--stage') || 'all';
const stages = ['setting', 'character', 'idea', 'direction', 'volume', 'plot'];
if (![...stages, 'all'].includes(stage)) {
  console.error(`未知 --stage ${stage}；可选 ${stages.join('/')} 或 all`);
  process.exit(2);
}
const failures = [];
const passes = [];
const check = (condition, target, message, fix) => {
  if (condition) passes.push(`${target}: ${message}`);
  else failures.push({ target, message, fix });
};
const exists = async (relative) => {
  try { await access(path.join(project, relative)); return true; } catch { return false; }
};
const read = async (relative) => {
  try { return await readFile(path.join(project, relative), 'utf8'); } catch { return ''; }
};
const requireFile = async (relative, fix) => {
  const ok = await exists(relative);
  check(ok, relative, ok ? '文件存在' : '缺少文件', fix);
  return ok ? read(relative) : '';
};
const requireSections = (text, sections, target, fix) => {
  for (const section of sections) check(text.includes(section), target, `包含 ${section}`, fix);
};
const enabled = (name) => stage === 'all' || stage === name || (stage === 'plot' && ['direction', 'volume'].includes(name));

if (enabled('idea') || stage === 'all') {
  const text = await requireFile('立项/创作承诺.md', '回 pop-qimao-idea 完成创作承诺');
  if (text) {
    requireSections(text, ['基本定位', '故事尺度', '结局与温度', '雷区与边界', '确认状态'], '立项/创作承诺.md', '回 idea 补齐承诺五项');
    check(!/平台\/读者：\s*\{|核心阅读情绪：\s*\{/.test(text), '立项/创作承诺.md', '没有未替换的模板占位', '把承诺卡中的待填项改为已确认或待定');
  }
}

if (enabled('setting')) {
  const portrait = await requireFile('设定/世界画像.md', '回 pop-qimao-setting 生成世界画像');
  if (portrait) requireSections(portrait, ['时代与风貌', '根本因果', '独特规则', '代价', '普通人的一天', '总危机'], '设定/世界画像.md', '回 setting 补世界规则、代价、日常或总危机');
  const law = await requireFile('设定/世界法则.md', '回 setting 生成世界法则；弱世界可用社会资源变体');
  const weakWorld = /弱世界观|关系版图|弱世界变体/.test(`${portrait}\n${law}`);
  if (law) {
    const lawSections = weakWorld
      ? ['基石', '资源', '对抗系统', '成长', '硬边界']
      : ['基石', '资源', '对抗系统', '养成线', '档位', '敌方共用规则', '硬边界'];
    requireSections(law, lawSections, '设定/世界法则.md', weakWorld ? '回 setting 补社会资源、关系/职场对抗、成长或边界' : '回 setting 补资源、对抗、成长或边界');
  }
  const layout = await requireFile('设定/世界格局.md', '回 setting 生成世界格局');
  if (layout) requireSections(layout, ['起步舞台', '势力表', '冲突线', '主角路径'], '设定/世界格局.md', '回 setting 补起步格、势力、冲突或迁移路径');
  await requireFile('设定/世界地图.md', '回 setting 补世界地图/生活圈图');
  await requireFile('设定/世界历史.md', '回 setting 补当前冲突的历史根源');
  const summary = await requireFile('设定/世界.md', '回 setting 生成正文用世界摘要');
  if (summary) requireSections(summary, ['世界底线', '权力/力量阶梯', '稀缺资源与经济锚点', '总危机与当前冲突'], '设定/世界.md', '回 setting 同步世界摘要');
}

if (enabled('character')) {
  const protagonist = await requireFile('人物/主角定位.md', '回 pop-qimao-character 的主角入口模式');
  if (protagonist) requireSections(protagonist, ['入口方案 A', '强烈欲望', '开局亏缺', '底线', '世界裂缝', '失败的具体代价', '用户选择/合成'], '人物/主角定位.md', '回 character 补入口比较、欲望、底线或世界接口');
}

if (enabled('idea')) {
  const story = await requireFile('立项/故事.md', '回 pop-qimao-idea 的故事核心模式');
  if (story) {
    const fullStory = story.match(/^##\s+完整故事\s*$/m)?.index;
    const summaryStart = story.search(/^##\s+(?:一句话定位|待定|状态)\s*$/m);
    const narrativeEnd = summaryStart > (fullStory ?? -1) ? summaryStart : story.length;
    const narrative = fullStory >= 0
      ? story.slice(story.indexOf('\n', fullStory) + 1, narrativeEnd)
      : story;
    const compact = narrative.replace(/[#*>\-\s]/g, '');
    check(compact.length >= 800, '立项/故事.md', `完整故事约 ${compact.length} 字`, '回 idea 按起因、经过、转折、最终冲突与结局补完整故事，而非只填五段字段');
    check(!/^###\s+(?:主线设计|支线设计|剧情循环)\s*$/m.test(story), '立项/故事.md', '未把旧五节栏目当成完整故事', '回 idea 将字段资料改写为连续因果叙事；旧稿先归档');
    const one = story.match(/#{2,3}\s*(?:\d+[.、]\s*)?一句话(?:梗概|定位)[^\n]*\n+([\s\S]*?)(?=\n#{2,3}\s|\n##\s|$)/)?.[1]?.replace(/[#*\s]/g, '') || '';
    if (one) check(one.length <= 60, '立项/故事.md', `一句话定位 ${one.length} 字`, '压缩到 60 字内，或删除可选的一句话定位');
  }
}

if (enabled('character') && stage === 'all') {
  const cards = await requireFile('人物/人物卡.md', '回 character 完整模式生成人物卡');
  const index = await requireFile('人物/人物索引.md', '回 character 生成人物索引');
  if (cards && index) {
    const resistanceSection = cards.split(/^##\s+对手与阻力\s*$/m)[1] || '';
    const humanResistance = new Set([...resistanceSection.matchAll(/^###\s+(.+)$/gm)].map((m) => m[1].replace(/[（(].*?[）)]/g, '').trim()).filter((name) => !['第一档', '第二档', '第三档'].includes(name) && !/董事会|无貌者|大城醮|神册|制度|组织|自然|舆论|市场|疾病|规则|列车|漏刻|异常|非人际/.test(name)));
    const characterSection = cards.split(/^##\s+对手与阻力\s*$/m)[0];
    const names = [...characterSection.matchAll(/^###\s+(.+)$/gm)].map((m) => m[1].replace(/[（(].*?[）)]/g, '').trim()).concat([...humanResistance]);
    const missing = names.filter((name) => name && !index.includes(name));
    check(missing.length === 0, '人物/人物索引.md', `人物卡 ${names.length} 个二级标题均有索引或为分节标题`, `补索引或检查标题：${missing.join('、')}`);
    check(index.includes('｜'), '人物/人物索引.md', '使用统一竖线字段', '按人物索引模板补齐字段');
  }
}

if (enabled('direction')) {
  const direction = await requireFile('剧情/全书方向.md', '回 pop-qimao-plot 方向模式');
  if (direction) requireSections(direction, ['创作承诺与终点', '三层舞台', '卷级方向', '卷间继承表'], '剧情/全书方向.md', '回 plot 补舞台、卷级主问题或卷间继承');
}

if (enabled('volume')) {
  const volume = await requireFile('剧情/卷1-卷纲.md', '回 plot 生成首卷卷纲');
  if (volume) {
    requireSections(volume, ['卷目标', '卷级敌人/主要阻力', '关键选择', '局部兑付', '卷末变化', '下一卷因果入口', '卷内循环'], '剧情/卷1-卷纲.md', '回 plot 补首卷闭环、状态差或下一卷入口');
    check(/状态：\s*(draft|final)/i.test(volume), '剧情/卷1-卷纲.md', '标明 draft/final 状态', '标注卷状态；用户认可后再转 final');
  }
}

if (stage === 'all' || stage === 'plot') {
  const chapterDir = path.join(project, '章纲');
  let files = [];
  try { files = (await readdir(chapterDir)).filter((name) => /^ch\d{3}\.md$/.test(name)).sort(); } catch {}
  if (stage === 'all') {
    check(files.length >= 10, '章纲', `找到 ${files.length} 个标准章纲`, '首卷至少补 ch001–ch010');
    for (let i = 1; i <= 10; i++) {
      const name = `ch${String(i).padStart(3, '0')}.md`;
      check(files.includes(name), `章纲/${name}`, '章号存在', '补齐或修正三位连续章号');
    }
  }
  for (const name of files.slice(0, 10)) {
    const text = await read(`章纲/${name}`);
    const headings = [...text.matchAll(/^##\s+(.+?)\s*$/gm)];
    const sections = new Map();
    headings.forEach((heading, index) => {
      const start = heading.index + heading[0].length;
      const end = headings[index + 1]?.index ?? text.length;
      sections.set(heading[1].replace(/[（(].*?[）)]/g, '').trim(), text.slice(start, end));
    });
    for (const field of ['本章目标', '冲突', '事件', '转折', '章末钩子']) {
      const body = [...sections.entries()].find(([title]) => title.includes(field))?.[1] || '';
      check(body.trim().length > 0, `章纲/${name}`, `包含非空 ${field} 段`, '回 plot 按五栏模板补全');
    }
  }
  const rules = await requireFile('设定/写作规则.md', '回 setting 完成写作规则');
  if (rules) check(rules.replace(/\s/g, '').length >= 100, '设定/写作规则.md', '写作规则非空且可执行', '补视角、字数、比例、禁区等实际规则');
}

// 可选赛道专项：只在承诺/世界摘要明确选择“灵异镇关”或显式 --track 时启用。
// 这里检查设计是否具备可执行字段，不判断规则是否新颖、恐怖或好看。
const promiseForTrack = await read('立项/创作承诺.md');
const worldForTrack = await read('设定/世界.md');
const trackLine = `${promiseForTrack.split(/\r?\n/).filter((line) => /主分类|主类型|核心标签|赛道/.test(line)).join('\n')}\n${worldForTrack.slice(0, 1200)}`;
const zhenguan = valueOf('--track') === '灵异镇关' || valueOf('--track') === 'lingyi-zhenguan' || /灵异镇关|lingyi-zhenguan/i.test(trackLine);

if (zhenguan) {
  const zgCheck = (condition, target, message, fix) => check(condition, `[灵异镇关] ${target}`, message, fix);
  const zgSection = (text, heading) => {
    const lines = text.split(/\r?\n/);
    const headingAt = lines.find((line) => /^#{2,4}\s+/.test(line) && line.includes(heading));
    if (!headingAt) return '';
    const start = lines.indexOf(headingAt);
    const level = headingAt.match(/^(#+)/)[1].length;
    let end = lines.length;
    for (let i = start + 1; i < lines.length; i++) {
      const match = lines[i].match(/^(#{2,4})\s+/);
      if (match && match[1].length <= level) { end = i; break; }
    }
    return lines.slice(start + 1, end).join('\n');
  };
  const zgField = (body, label) => {
    const escaped = label.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    return body.match(new RegExp(`^\\s*[-*]?\\s*(?:\\*\\*)?${escaped}(?:\\*\\*)?\\s*[：:]\\s*(.+)$`, 'm'))?.[1]?.trim() || '';
  };
  const tableRows = (body) => body.split(/\r?\n/).filter((line) => /^\s*\|/.test(line) && !/^\s*\|?[\s:|-]+\|?\s*$/.test(line) && !/^\s*\|\s*(?:档位|位阶|路径|资源|章|幕|战斗|节点|异常|势力|防线)\b/.test(line)).length;

  if (enabled('setting')) {
    const abnormalities = await requireFile('设定/异常图鉴.md', '灵异镇关必须建立异常规则图鉴；回 setting 按赛道模板补');
    if (abnormalities) {
      const rows = abnormalities.split(/\r?\n/).filter((line) => /^\s*\|\s*(?:Y\d+|E|D|C|B|A|S|灾|异|规)/i.test(line));
      zgCheck(rows.length >= 4, '设定/异常图鉴.md', `识别到 ${rows.length} 个异常条目`, '至少写 4 个代表异常；测试项目应达到 6–10 个');
      for (const field of ['触发条件', '杀人/污染规律', '真正破绽', '代价/后果', '回收/封印方式']) {
        zgCheck(abnormalities.includes(field), '设定/异常图鉴.md', `包含 ${field} 口径`, `每个异常都要能回答${field}`);
      }
    }

    const power = await requireFile('设定/力量与代价.md', '灵异镇关必须明确力量路径、位阶、失控与代价');
    if (power) {
      const tierBody = zgSection(power, '位阶表') || zgSection(power, '七阶');
      const tiers = tierBody.split(/\r?\n/).filter((line) => /^\s*\|\s*(?:[1-7１-７]|第[一二三四五六七]阶|初|中|高|顶)/.test(line));
      zgCheck(tiers.length >= 7, '设定/力量与代价.md', `识别到 ${tiers.length} 个位阶行`, '建立七阶或等价的七级行动权限，不只写强弱形容词');
      zgCheck(/驭异|规则契合|神性代理|组织装备/.test(power) && ['驭异', '规则契合', '神性代理', '组织装备'].filter((p) => power.includes(p)).length >= 3,
        '设定/力量与代价.md', '区分主要力量路径', '至少区分驭异、规则契合、神性代理、组织装备中的三条路径');
      zgCheck(/失控|反噬|污染|同化/.test(power), '设定/力量与代价.md', '存在失控/反噬/污染/同化约束', '写清使用力量的身体、认知、关系或组织代价');
      zgCheck(/不能处理|无法处理|边界|克制/.test(power), '设定/力量与代价.md', '写清能力不能处理什么', '每阶都要有明确短板和克制关系');
    }

    const defense = await requireFile('设定/镇关防务.md', '灵异镇关必须写城市/战区防线、资源归属与撤离');
    if (defense) {
      for (const field of ['一线', '二线', '三线']) zgCheck(defense.includes(field), '设定/镇关防务.md', `包含${field}或等价防线`, '把街区/城区/区域三层防线的失守后果写清');
      for (const field of ['资源', '归属', '撤离', '补给']) zgCheck(defense.includes(field), '设定/镇关防务.md', `包含${field}`, '防务图必须回答资源归谁、如何补给、往哪里撤');
      zgCheck(/资源(?:及|与|\/)?归属|归属与资源|资源来源/.test(defense), '设定/镇关防务.md', '防务表明确资源及归属列', '写清物资、情报、车辆或封印物由谁控制和分配，不能只写“有资源”');
      zgCheck(tableRows(defense) >= 3, '设定/镇关防务.md', '防线/据点不是一句背景', '至少列三个防区或据点及其力量、资源、交通和失守后果');
    }
  }

  if (enabled('character')) {
    const cards = await read('人物/人物卡.md');
    if (cards) zgCheck(/反噬|失控|污染|同化/.test(cards), '人物/人物卡.md', '主要驭异者有反噬状态', '给主角和至少两名战斗角色写力量代价、当前污染和失控征兆');
  }

  if (enabled('direction')) {
    const budget = await requireFile('剧情/篇幅与升级预算.md', '灵异镇关需要总篇幅、卷灾难规模和升级节点预算');
    if (budget) {
      zgCheck(/总章数|目标章数/.test(budget) && /\d/.test(budget), '剧情/篇幅与升级预算.md', '标明总章数或目标章数', '把预计字数、章数、单章字数写清');
      zgCheck(tableRows(budget) >= 3, '剧情/篇幅与升级预算.md', '存在卷级篇幅/升级预算表', '每卷写章节区间、灾难层级、地图、位阶/权限和代价');
      zgCheck(/前\s*3\s*章|前三章/.test(budget) && /ch001/.test(budget) && /ch003/.test(budget), '剧情/篇幅与升级预算.md', '单列前三章兑现节点', '逐章写异常、主角主动动作、代价与钩子');
    }
  }

  if (enabled('volume')) {
    const volume = await read('剧情/卷1-卷纲.md');
    if (volume) {
      const disaster = zgSection(volume, '灾难尺度');
      zgCheck(Boolean(disaster), '剧情/卷1-卷纲.md', '包含灾难尺度节', '写触发条件、范围/人数、失败后果和各方应对');
      for (const field of ['灾难层级', '触发条件', '受影响范围', '失败后果']) {
        zgCheck(Boolean(zgField(disaster, field)), '剧情/卷1-卷纲.md', `灾难尺度已填 ${field}`, `首卷灾难必须回答${field}`);
      }
      zgCheck(/城市|城区|区域|全城|全区|防线|数万人|数十万人|百万人/.test(disaster), '剧情/卷1-卷纲.md', '危机超过单屋/单村/一次献祭', '首卷至少影响街区—城区—区域之一，并有升级到城市级的后果');

      const capacity = zgSection(volume, '幕结构与事件容量') || zgSection(volume, '事件容量');
      const acts = capacity.split(/\r?\n/).filter((line) => /^###\s+/.test(line) || /^\s*\|\s*(?:第\s*)?[一二三四五六七八九十1-9]+\s*(?:幕)?\s+[^|｜]+[|｜]/.test(line) || /^\s*\|\s*(?:幕)?[一二三四五六七八九十1-9]+\s*[|｜]/.test(line));
      zgCheck(acts.length >= 6, '剧情/卷1-卷纲.md', `识别到 ${acts.length} 个幕/事件段`, '60–70 章首卷至少安排 7 个左右因果递进的幕，而非一次逃生拉满');
      const range = volume.match(/目标章节范围[^\n]*?(\d+)\s*[-–—~至]\s*(\d+)\s*章/);
      zgCheck(Boolean(range && Number(range[2]) - Number(range[1]) + 1 >= 60), '剧情/卷1-卷纲.md', '首卷目标容量至少 60 章', '按 60–70 章重新分配事件，或明确说明压缩篇幅的理由');

      const actRows = capacity.split(/\r?\n/).filter((line) => /^\s*\|/.test(line) && /^\s*\|\s*(?:第\s*)?[一二三四五六七八九十1-9]+\s*(?:幕)?\s+[^|｜]+[|｜]/.test(line));
      const actChanges = actRows.filter((line) => {
        const cells = line.split('|').map((cell) => cell.trim()).filter(Boolean);
        return cells.length >= 6 && cells[5] && cells[5].length >= 12 && !/^待定|^无$/.test(cells[5]);
      });
      zgCheck(actChanges.length >= Math.min(6, actRows.length), '剧情/卷1-卷纲.md', `逐幕状态变化 ${actChanges.length}/${actRows.length}`, '每幕最后一列写清不可逆的人员、权限、证据、敌方进度或地图变化，不能只写“继续调查”');

      const calendar = zgSection(volume, '换站日历') || zgSection(volume, '仪式日历') || zgSection(volume, '灾难时间表');
      if (/换站|三次|仪式/.test(volume)) {
        zgCheck(Boolean(calendar), '剧情/卷1-卷纲.md', '多次换站/仪式有统一日历', '单列节点、章节、预演/正式、完成度和不可逆后果，避免时间线互相抵消');
      }

      const progression = zgSection(volume, '升级与代价节点');
      zgCheck(tableRows(progression) >= 3, '剧情/卷1-卷纲.md', '首卷至少三个升级/权限/代价节点', '标出章节范围、获得什么、失去什么、下一阶段限制');
      const battle = zgSection(volume, '战斗与规则审查');
      zgCheck(tableRows(battle) >= 2, '剧情/卷1-卷纲.md', '至少两场关键战斗接受规则审查', '逐场列已知规则、准备、代价、破局和战后结算');
      for (const field of ['已知规则', '代价', '破局']) zgCheck(battle.includes(field), '剧情/卷1-卷纲.md', `战斗审查包含${field}`, '禁止临时新增能力或规则解决危机');
      const battleLines = battle.split(/\r?\n/);
      const battleHeaderAt = battleLines.findIndex((line) => /^\s*\|/.test(line) && line.includes('已知规则'));
      const battleHeaders = battleHeaderAt >= 0 ? battleLines[battleHeaderAt].split('|').map((cell) => cell.trim()) : [];
      const ruleColumn = battleHeaders.findIndex((cell) => cell.includes('已知规则'));
      const battleRows = battleLines.filter((line, index) => index > battleHeaderAt && /^\s*\|/.test(line) && !/^\s*\|?[\s:|-]+\|?\s*$/.test(line));
      const ungrounded = battleRows.filter((line) => {
        const cells = line.split('|').map((cell) => cell.trim());
        const ruleCell = ruleColumn >= 0 ? cells[ruleColumn] || '' : '';
        return !/ch\d{3}|第\s*\d+\s*章|前文|前[二三两]章|提前|先由|档案|记录|试验|线索|已知/.test(ruleCell);
      });
      zgCheck(battleRows.length >= 2 && ungrounded.length === 0, '剧情/卷1-卷纲.md', '关键战斗的规则铺垫可定位', `每场战斗在“已知规则及铺垫”列写清 ch 区间或前文线索；未定位：${ungrounded.length} 行`);
    }
  }

  if (stage === 'all' || stage === 'plot') {
    for (let i = 1; i <= 3; i++) {
      const name = `ch${String(i).padStart(3, '0')}.md`;
      const chapter = await read(`章纲/${name}`);
      if (chapter) {
        zgCheck(/主动|选择|实施|设局|反击|救|逃|验证|谈判|封印|驾驭/.test(chapter), `章纲/${name}`, '有主角主动动作/选择', '不能只写主角看见、被追、被告知');
        zgCheck(/代价|反噬|污染|受伤|失去|消耗|暴露|债务/.test(chapter), `章纲/${name}`, '有代价或风险结算', '本章能力使用、逃生或救援必须留下可追踪后果');
        zgCheck(/线索|记录|票|规则|运行图|档案|名单/.test(chapter), `章纲/${name}`, '关键动作可回查规则/证据', '在对账中写清使用哪条已验证规则、票根或档案，不靠临时猜中');
      }
    }
  }
}

const result = { project, stage, track: zhenguan ? '灵异镇关' : '通用', passed: passes.length, failed: failures.length, failures, pending: [] };
console.log(JSON.stringify(result, null, 2));
if (failures.length) process.exit(1);
