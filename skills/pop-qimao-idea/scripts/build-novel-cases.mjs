#!/usr/bin/env node
// 从小说立项库的二手整理稿生成压缩案例包；只读 library，不修改源文件。
import { createHash } from 'node:crypto';
import { access, mkdir, readFile, unlink, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const SCRIPT_DIR = path.dirname(fileURLToPath(import.meta.url));
const DEFAULT_OUTPUT = path.resolve(SCRIPT_DIR, '../references/novel-cases');
const USAGE_NOTE = '二手整理，非逐章原著事实';

function parseArgs(argv) {
  const options = { library: process.env.POPWAVE_NOVEL_LIBRARY || '', output: DEFAULT_OUTPUT, all: false, help: false };
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === '--all') options.all = true;
    else if (arg === '--help' || arg === '-h') options.help = true;
    else if (arg === '--library' || arg === '--output') {
      const value = argv[i + 1];
      if (!value || value.startsWith('--')) throw new Error(`${arg} 缺少目录参数`);
      options[arg.slice(2)] = path.resolve(value);
      i += 1;
    } else if (arg.startsWith('--library=')) options.library = path.resolve(arg.slice('--library='.length));
    else if (arg.startsWith('--output=')) options.output = path.resolve(arg.slice('--output='.length));
    else throw new Error(`未知参数：${arg}；可用 --library、--output、--all、--help`);
  }
  return options;
}

function compareText(a, b) {
  return a < b ? -1 : a > b ? 1 : 0;
}

async function exists(file) {
  try {
    await access(file);
    return true;
  } catch {
    return false;
  }
}

async function readJson(file) {
  return JSON.parse(await readFile(file, 'utf8'));
}

function cleanInline(value = '') {
  return String(value)
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/<[^>]+>/g, '')
    .replace(/`([^`]*)`/g, '$1')
    .replace(/\*\*|__/g, '')
    .replace(/^\s*>\s?/gm, '')
    .replace(/[ \t\u3000]+/g, ' ')
    .replace(/\s*\r?\n\s*/g, ' ')
    .trim();
}

function clip(value, maxChars) {
  const text = cleanInline(value);
  const chars = Array.from(text);
  if (chars.length <= maxChars) return text;
  const head = chars.slice(0, Math.max(1, maxChars - 1)).join('');
  const punctuation = Math.max(head.lastIndexOf('。'), head.lastIndexOf('！'), head.lastIndexOf('？'));
  if (punctuation >= Math.floor(maxChars * 0.55)) return head.slice(0, punctuation + 1);
  return `${head.replace(/[，、；：,\s]+$/, '')}…`;
}

function parseIndexRows(markdown) {
  const rows = [];
  for (const line of markdown.split(/\r?\n/)) {
    if (!line.startsWith('|')) continue;
    const cells = line.split('|').slice(1, -1).map((cell) => cell.trim());
    if (cells.length < 8 || !/^\d+$/.test(cells[0])) continue;
    rows.push({
      index: Number(cells[0]),
      title: cleanInline(cells[1]),
      author: cleanInline(cells[2]),
      category: cleanInline(cells[3]),
      indexGrade: cleanInline(cells[4]),
      depthLabel: cleanInline(cells[5]),
      coverage: cleanInline(cells[6]),
    });
  }
  return rows;
}

function indexKey(category, title) {
  return `${category}\u0000${title}`;
}

function parseYaml(raw) {
  const frontmatter = raw.match(/^---\r?\n([\s\S]*?)\r?\n---/m)?.[1]
    || raw.match(/```ya?ml\r?\n([\s\S]*?)```/i)?.[1]
    || '';
  return frontmatter;
}

function yamlField(yaml, field) {
  const escaped = field.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const value = yaml.match(new RegExp(`^${escaped}\\s*[：:]\\s*(.*)$`, 'm'))?.[1]?.trim() || '';
  return value.replace(/^(['"])([\s\S]*)\1$/, '$2').trim();
}

function findHeadings(lines) {
  const headings = [];
  lines.forEach((line, lineIndex) => {
    const match = line.match(/^(#{1,6})\s+(.+?)\s*#*\s*$/);
    if (match) headings.push({ level: match[1].length, title: cleanInline(match[2]), lineIndex });
  });
  return headings;
}

function findSection(raw, titlePattern, wantedLevel = null) {
  const lines = raw.split(/\r?\n/);
  const headings = findHeadings(lines);
  const heading = headings.find((item) => (!wantedLevel || item.level === wantedLevel) && titlePattern.test(item.title));
  if (!heading) return null;
  const next = headings.find((item) => item.lineIndex > heading.lineIndex && item.level <= heading.level);
  const endLine = next ? next.lineIndex : lines.length;
  return {
    ...heading,
    endLine,
    headingText: lines[heading.lineIndex].replace(/^#{1,6}\s+/, '').trim(),
    body: lines.slice(heading.lineIndex + 1, endLine).join('\n'),
    lines,
    headings,
  };
}

function parseNumberedItems(body) {
  if (!body) return [];
  const items = [];
  let current = null;
  const push = () => {
    if (current !== null) {
      const text = cleanInline(current);
      if (text) items.push(text);
    }
  };
  for (const line of body.split(/\r?\n/)) {
    const start = line.match(/^\s*\d+[.、)]\s+(.*)$/);
    if (start) {
      push();
      current = start[1];
      continue;
    }
    if (/^\s*>/.test(line)) continue;
    if (current !== null && line.trim()) current += ` ${line.trim()}`;
  }
  push();
  return items;
}

function parseLabeledBullets(body) {
  const fields = new Map();
  let currentLabel = null;
  for (const line of (body || '').split(/\r?\n/)) {
    const match = line.match(/^\s*[-*]\s*\*\*([^*]+)\*\*\s*[：:]\s*(.*)$/);
    if (match) {
      currentLabel = match[1].replace(/\s+/g, '');
      fields.set(currentLabel, match[2]);
    } else if (currentLabel && line.trim() && !/^\s*[-*]\s+/.test(line)) {
      fields.set(currentLabel, `${fields.get(currentLabel) || ''} ${line.trim()}`);
    }
  }
  return fields;
}

function getLabel(fields, testers) {
  for (const [label, value] of fields) {
    if (testers.some((tester) => tester.test(label))) return value;
  }
  return '';
}

function extractBook(raw) {
  const yaml = parseYaml(raw);
  const oneLineSection = findSection(raw, /一句话梗概/, 3);
  const synopsisSection = findSection(raw, /一段话梗概/, 3);
  const mainSection = findSection(raw, /主线设计|四阶冲突/, 3);
  const gapSection = findSection(raw, /资料缺口|证据缺口|待核事项/, 2);
  const volumeSection = findSection(raw, /分卷设计|卷纲/, 2);

  let firstVolume = null;
  if (volumeSection) {
    const firstHeading = volumeSection.headings.find((item) => (
      item.level === 3
      && item.lineIndex > volumeSection.lineIndex
      && item.lineIndex < volumeSection.endLine
    ));
    if (firstHeading) {
      const next = volumeSection.headings.find((item) => (
        item.lineIndex > firstHeading.lineIndex
        && item.lineIndex < volumeSection.endLine
        && item.level <= firstHeading.level
      ));
      const endLine = next ? next.lineIndex : volumeSection.endLine;
      const body = volumeSection.lines.slice(firstHeading.lineIndex + 1, endLine).join('\n');
      const fields = parseLabeledBullets(body);
      const preface = volumeSection.lines
        .slice(volumeSection.lineIndex + 1, firstHeading.lineIndex)
        .filter((line) => /^\s*>/.test(line))
        .map((line) => line.replace(/^\s*>\s?/, '').trim())
        .filter(Boolean)
        .join(' ');
      firstVolume = {
        heading: cleanInline(firstHeading.title),
        plot: clip(getLabel(fields, [/剧情/]), 520),
        goal: clip(getLabel(fields, [/目标/]), 240),
        resistance: clip(getLabel(fields, [/敌人/, /阻力/]), 280),
        ending: clip(getLabel(fields, [/卷末变化/, /阶段结果/, /卷末/]), 320),
        scopeNote: clip(preface, 320),
      };
    }
  }

  const oneLine = cleanInline(oneLineSection?.body.split(/\r?\n/).find((line) => line.trim() && !/^\s*>/.test(line)) || '');
  const synopsis = clip(synopsisSection?.body || '', 500);
  const mainStages = parseNumberedItems(mainSection?.body || '').slice(0, 4).map((item) => clip(item, 300));
  const gaps = parseNumberedItems(gapSection?.body || '').slice(0, 3).map((item) => clip(item, 240));

  return {
    author: yamlField(yaml, '作者'),
    depthDeclared: yamlField(yaml, '采集深度'),
    oneLine: oneLine || '资料未单列一句话梗概，需按 sourceFile 查看原稿。',
    synopsis: synopsis || '资料未单列一段话梗概，需按 sourceFile 查看原稿。',
    mainStages,
    firstVolume: firstVolume || { heading: '', plot: '', goal: '', resistance: '', ending: '', scopeNote: '' },
    gaps,
  };
}

function safeFileStem(title) {
  let stem = String(title || 'untitled')
    .replace(/[<>:"/\\|?*\u0000-\u001f]/g, '_')
    .replace(/\s+/g, ' ')
    .replace(/^[. ]+|[. ]+$/g, '');
  stem = Array.from(stem).slice(0, 80).join('').replace(/[. ]+$/g, '');
  if (!stem) stem = 'untitled';
  if (/^(con|prn|aux|nul|com[1-9]|lpt[1-9])(?:\.|$)/i.test(stem)) stem = `_${stem}`;
  return stem;
}

function sourceHref(caseFile, sourceAbsolute) {
  const relative = path.relative(path.dirname(caseFile), sourceAbsolute).split(path.sep).join('/');
  return encodeURI(relative)
    .replace(/#/g, '%23')
    .replace(/\?/g, '%3F')
    .replace(/\(/g, '%28')
    .replace(/\)/g, '%29');
}

function renderCase(entry, caseAbsolutePath, sourceAbsolutePath) {
  const sourceLink = sourceHref(caseAbsolutePath, sourceAbsolutePath);
  const depth = entry.depthLabel || entry.depthDeclared || '未声明';
  const lines = [
    `# ${entry.title}`,
    '',
    `> ${USAGE_NOTE}；只作结构比较，不照搬专名、能力组合与结局。`,
    '',
    `- 分类：${entry.category}`,
    `- 传播等级：${entry.heatGrade}；实质卷/阶段单元：${entry.substantiveUnits}（占位 ${entry.placeholderUnits}）`,
    `- 内容深度：${depth}`,
    `- sourceFile：[打开源稿](${sourceLink})`,
    '',
    '## 一句话梗概',
    '',
    clip(entry.oneLine, 90),
    '',
    '## 一段话梗概（压缩摘录）',
    '',
    clip(entry.synopsis, 180),
    '',
    '## 四阶主线（压缩摘录）',
    '',
  ];

  if (entry.mainStages.length) {
    entry.mainStages.forEach((stage, index) => lines.push(`${index + 1}. ${clip(stage, 65)}`));
  } else {
    lines.push('- 原稿未提取到四阶主线；不补写。');
  }

  lines.push('', `## 首个卷/阶段：${clip(entry.firstVolume.heading || '未单列', 110)}`, '');
  const volume = entry.firstVolume;
  lines.push(`- 剧情：${clip(volume.plot, 140) || '未单列，需回源稿核查。'}`);
  lines.push(`- 目标：${clip(volume.goal, 60) || '未单列'}`);
  lines.push(`- 阻力：${clip(volume.resistance, 75) || '未单列'}`);
  lines.push(`- 卷末变化：${clip(volume.ending, 90) || '未单列'}`);
  lines.push('', '## 资料缺口（最多3条，摘录）', '');
  if (entry.gaps.length) {
    entry.gaps.forEach((gap, index) => lines.push(`${index + 1}. ${clip(gap, 60)}`));
  } else {
    lines.push('- 原稿未单列资料缺口；这不代表资料完整，仍须核查证据范围。');
  }
  lines.push('');
  return lines.join('\n');
}

async function main() {
  const options = parseArgs(process.argv.slice(2));
  if (options.help) {
    console.log('用法：node build-novel-cases.mjs [--library <小说立项根目录>] [--output <输出目录>] [--all]');
    return;
  }

  if (!options.library) {
    throw new Error('未提供小说立项 library；请使用 --library <目录>，或设置 POPWAVE_NOVEL_LIBRARY 环境变量。');
  }
  const library = path.resolve(options.library);
  const progressDir = path.join(library, '_progress');
  const validation = await readJson(path.join(progressDir, 'library-validation.json'));
  const heat = await readJson(path.join(progressDir, 'heat-ledger.json'));
  const coreIndex = parseIndexRows(await readFile(path.join(library, 'INDEX-CORE.md'), 'utf8'));
  let fullIndex = [];
  try {
    fullIndex = parseIndexRows(await readFile(path.join(library, 'INDEX.md'), 'utf8'));
  } catch {
    // C 类书的作者与深度可从书稿 YAML 读取；全量 INDEX 仅用于补充展示标签。
  }

  const validationByKey = new Map();
  const validationByTitle = new Map();
  for (const book of validation.books || []) {
    validationByKey.set(indexKey(book.category, book.title), book);
    if (!validationByTitle.has(book.title)) validationByTitle.set(book.title, []);
    validationByTitle.get(book.title).push(book);
  }

  const heatByTitle = new Map();
  const heatConflicts = [];
  for (const row of heat.rows || []) {
    const prior = heatByTitle.get(row.title);
    if (prior && prior.grade !== row.grade) heatConflicts.push(`${row.title}: ${prior.grade}/${row.grade}`);
    if (!prior || String(row.grade).localeCompare(String(prior.grade)) < 0) heatByTitle.set(row.title, row);
  }

  const fullIndexByKey = new Map(fullIndex.map((row) => [indexKey(row.category, row.title), row]));
  const selected = [];
  const warnings = [...heatConflicts.map((item) => `heat-ledger 同书名等级不一致：${item}`)];
  const coreTitles = new Set(coreIndex.map((row) => row.title));

  for (const indexRow of coreIndex) {
    const heatRow = heatByTitle.get(indexRow.title);
    if (!heatRow || !['A', 'B'].includes(heatRow.grade) || !['A', 'B'].includes(indexRow.indexGrade)) {
      warnings.push(`INDEX-CORE 书目未同时满足 INDEX/heat-ledger A/B：${indexRow.title}`);
      continue;
    }
    selected.push({ indexRow, heatRow, isCore: true });
  }

  const selectedKeys = new Set(selected.map(({ indexRow }) => indexKey(indexRow.category, indexRow.title)));
  if (options.all) {
    for (const heatRow of heat.rows || []) {
      if (heatRow.grade !== 'C') continue;
      const candidates = validationByTitle.get(heatRow.title) || [];
      const book = candidates.find((item) => item.category === heatRow.category) || candidates[0];
      if (!book) {
        warnings.push(`C 类书目在 library-validation 中未找到：${heatRow.title}`);
        continue;
      }
      const key = indexKey(book.category, book.title);
      if (selectedKeys.has(key)) continue;
      selectedKeys.add(key);
      selected.push({ indexRow: fullIndexByKey.get(key) || null, heatRow, isCore: false, bookOverride: book });
    }
  }

  for (const row of heat.rows || []) {
    if (['A', 'B'].includes(row.grade) && !coreTitles.has(row.title)) {
      warnings.push(`heat-ledger A/B 书目不在 INDEX-CORE，已排除：${row.title}`);
    }
  }

  selected.sort((a, b) => {
    const left = a.indexRow || a.bookOverride;
    const right = b.indexRow || b.bookOverride;
    return compareText(left.category, right.category)
      || compareText(left.title, right.title)
      || compareText(left.file || '', right.file || '');
  });

  const entries = [];
  const usedStems = new Map();
  for (const item of selected) {
    const indexRow = item.indexRow;
    const book = item.bookOverride
      || validationByKey.get(indexKey(indexRow.category, indexRow.title))
      || (validationByTitle.get(indexRow.title) || []).find((candidate) => candidate.category === indexRow.category)
      || (validationByTitle.get(indexRow.title) || [])[0];
    if (!book) {
      warnings.push(`library-validation 未找到文件：${indexRow?.title || item.heatRow.title}`);
      continue;
    }

    const sourceAbsolute = path.resolve(library, ...String(book.file).split('/'));
    const relativeToLibrary = path.relative(library, sourceAbsolute);
    if (relativeToLibrary.startsWith('..') || path.isAbsolute(relativeToLibrary)) {
      throw new Error(`sourceFile 越出 library：${book.file}`);
    }
    if (!(await exists(sourceAbsolute))) throw new Error(`sourceFile 不存在：${book.file}`);

    const raw = await readFile(sourceAbsolute, 'utf8');
    const extracted = extractBook(raw);
    const category = book.category || indexRow?.category || item.heatRow.category || '未分类';
    const title = book.title || indexRow?.title || item.heatRow.title;
    const sourceFile = String(book.file).split(path.sep).join('/');
    const depthDeclared = extracted.depthDeclared || '未显式声明 L2/L3';
    const substantiveUnits = Number.isInteger(book.substantiveVolumeHeadings)
      ? book.substantiveVolumeHeadings
      : Number.isInteger(book.volumeHeadings) ? book.volumeHeadings : 0;

    const baseStem = safeFileStem(title);
    let stem = baseStem;
    let collisionKey = stem.toLocaleLowerCase('en-US');
    if (usedStems.has(collisionKey)) {
      const hash = createHash('sha256').update(sourceFile).digest('hex').slice(0, 10);
      stem = `${baseStem}--${hash}`;
      collisionKey = stem.toLocaleLowerCase('en-US');
      let suffix = 2;
      while (usedStems.has(collisionKey)) {
        stem = `${baseStem}--${hash}-${suffix}`;
        collisionKey = stem.toLocaleLowerCase('en-US');
        suffix += 1;
      }
    }
    usedStems.set(collisionKey, title);

    const entry = {
      title,
      category,
      author: extracted.author || indexRow?.author || '未核实',
      heatGrade: item.heatRow.grade,
      depthDeclared,
      depthLabel: indexRow?.depthLabel || '',
      substantiveUnits,
      placeholderUnits: Number.isInteger(book.thinVolumePlots) ? book.thinVolumePlots : 0,
      sourceFile,
      caseFile: `cases/${stem}.md`,
      oneLine: extracted.oneLine,
      synopsis: extracted.synopsis,
      mainStages: extracted.mainStages,
      firstVolume: extracted.firstVolume,
      gaps: extracted.gaps,
      usageNote: USAGE_NOTE,
    };
    entries.push(entry);
  }

  await mkdir(path.join(options.output, 'cases'), { recursive: true });
  const catalogPath = path.join(options.output, 'catalog.json');

  // 只清理上一版 catalog 明确登记、且本次不再生成的 cases 文件；不碰 genres/ 与 README。
  try {
    const previous = JSON.parse(await readFile(catalogPath, 'utf8'));
    const oldEntries = Array.isArray(previous) ? previous : previous.cases || [];
    const keep = new Set(entries.map((entry) => entry.caseFile));
    for (const old of oldEntries) {
      const oldCase = old?.caseFile;
      if (typeof oldCase !== 'string' || !oldCase.startsWith('cases/') || oldCase.includes('..') || keep.has(oldCase)) continue;
      const oldAbsolutePath = path.resolve(options.output, ...oldCase.split('/'));
      await unlink(oldAbsolutePath).catch((error) => {
        if (error.code !== 'ENOENT') throw error;
      });
    }
  } catch (error) {
    if (error.code !== 'ENOENT' && !(error instanceof SyntaxError)) throw error;
  }

  for (const entry of entries) {
    const caseAbsolutePath = path.resolve(options.output, ...entry.caseFile.split('/'));
    const sourceAbsolutePath = path.resolve(library, ...entry.sourceFile.split('/'));
    const markdown = renderCase(entry, caseAbsolutePath, sourceAbsolutePath);
    await writeFile(caseAbsolutePath, markdown, 'utf8');
  }
  await writeFile(catalogPath, `${JSON.stringify(entries, null, 2)}\n`, 'utf8');

  const gradeCounts = entries.reduce((counts, entry) => {
    counts[entry.heatGrade] = (counts[entry.heatGrade] || 0) + 1;
    return counts;
  }, {});
  console.log(`novel-cases：生成 ${entries.length} 本（${Object.entries(gradeCounts).map(([grade, count]) => `${grade}=${count}`).join('，')}）`);
  if (!options.all && entries.length !== coreIndex.length) {
    console.warn(`数据不一致：INDEX-CORE 有 ${coreIndex.length} 本，实际入选 ${entries.length} 本`);
  }
  for (const warning of warnings) console.warn(`DATA WARNING: ${warning}`);
}

main().catch((error) => {
  console.error(`build-novel-cases 失败：${error.message}`);
  process.exitCode = 1;
});
