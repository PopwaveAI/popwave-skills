import { copyFile, mkdir, readFile, readdir, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { readSkillManifest, validateSkillManifest } from "./skill-manifest.mjs";
import { runCommunityChecks } from "./community-checks.mjs";

const root = process.cwd();
const communityRoot = path.join(root, "community");
const sourcesPath = path.join(communityRoot, "import-sources.json");
const cacheRoot = path.join(root, ".import-cache");
const token = process.env.GH_TOKEN || process.env.GITHUB_TOKEN;
const headers = {
  Accept: "application/vnd.github+json",
  "User-Agent": "popwave-skill-import",
  ...(token ? { Authorization: `Bearer ${token}` } : {}),
};

function fail(message) {
  throw new Error(message);
}

function parseArgs(argv) {
  const args = { command: argv[0], source: "", force: false, all: false };
  for (let index = 1; index < argv.length; index += 1) {
    const value = argv[index];
    if (value === "--source") args.source = argv[++index] ?? "";
    else if (value === "--force") args.force = true;
    else if (value === "--all") args.all = true;
    else fail(`未知参数：${value}`);
  }
  return args;
}

async function loadSources() {
  const value = JSON.parse(await readFile(sourcesPath, "utf8"));
  if (!value || !Array.isArray(value.sources)) fail("community/import-sources.json 缺少 sources 数组");
  const ids = new Set();
  for (const source of value.sources) {
    if (!source.id || ids.has(source.id)) fail(`导入源 id 缺失或重复：${source.id}`);
    ids.add(source.id);
  }
  return value;
}

function pickSource(document, id) {
  const source = document.sources.find((item) => item.id === id);
  if (!source) fail(`找不到导入源：${id}`);
  return source;
}

function ownerOf(source) {
  return source.repo.split("/")[0].replace(/[^A-Za-z0-9_-]/g, "-");
}

function isInside(base, target) {
  const relative = path.relative(base, target);
  return relative !== "" && !relative.startsWith("..") && !path.isAbsolute(relative);
}

async function githubFile(repo, commit, filePath) {
  const encoded = filePath.split("/").map(encodeURIComponent).join("/");
  const response = await fetch(`https://api.github.com/repos/${repo}/contents/${encoded}?ref=${commit}`, { headers });
  if (!response.ok) fail(`${repo}/${filePath}：GitHub 返回 ${response.status}`);
  const data = await response.json();
  if (!data || data.type !== "file" || typeof data.content !== "string") fail(`${repo}/${filePath} 不是文件`);
  return Buffer.from(data.content, "base64");
}

async function listFiles(directory, base = directory) {
  const files = [];
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const absolute = path.join(directory, entry.name);
    if (entry.isDirectory()) files.push(...await listFiles(absolute, base));
    else if (entry.isFile()) files.push(path.relative(base, absolute).split(path.sep).join("/"));
  }
  return files.sort();
}

function rewriteFrontmatterName(text, name) {
  if (!text.startsWith("---\n")) return text;
  const end = text.indexOf("\n---", 4);
  if (end < 0) return text;
  const frontmatter = text.slice(4, end);
  if (!/^name:\s*.+$/m.test(frontmatter)) return text;
  const next = frontmatter.replace(/^name:\s*.+$/m, `name: ${name}`);
  return `---\n${next}${text.slice(end)}`;
}

async function fetchSource(source) {
  const cacheDir = path.join(cacheRoot, source.id);
  await rm(cacheDir, { recursive: true, force: true });
  await mkdir(cacheDir, { recursive: true });
  for (const filePath of source.paths ?? []) {
    const target = path.resolve(cacheDir, filePath);
    if (!isInside(cacheDir, target)) fail(`路径越界：${filePath}`);
    await mkdir(path.dirname(target), { recursive: true });
    await writeFile(target, await githubFile(source.repo, source.commit, filePath));
    console.log(`  fetched ${filePath}`);
  }
  if (source.licensePath) {
    const license = await githubFile(source.repo, source.commit, source.licensePath);
    await writeFile(path.join(cacheDir, `LICENSE-${ownerOf(source)}`), license);
    console.log(`  fetched ${source.licensePath} -> LICENSE-${ownerOf(source)}`);
  }
  await writeFile(path.join(cacheDir, "source.meta.json"), `${JSON.stringify({
    repo: source.repo,
    commit: source.commit,
    paths: source.paths ?? [],
    license: source.license,
    fetchedAt: new Date().toISOString(),
  }, null, 2)}\n`, "utf8");
  console.log(`缓存：${cacheDir}`);
}

function sourceDoc(source) {
  const rows = (source.paths ?? []).map((filePath) => `| \`${filePath.split("/").pop()}\` | \`${filePath}\` |`).join("\n");
  return `# 来源与改动说明

- 上游仓库：https://github.com/${source.repo}
- 上游 commit：\`${source.commit}\`
- 上游许可：${source.license || "未声明"}（见 \`LICENSE-${ownerOf(source)}\`，如上游提供）
- 抓取日期：${new Date().toISOString().slice(0, 10)}

## 引入路径

| 本包文件 | 上游路径 |
| --- | --- |
${rows}

## 改动

- 按 \`community/import-sources.json\` 固定 commit 抓取。
- 只引入白名单文件；未引入 tests、assets、scripts、demo、node_modules。
- 卡面/详情市场字段由 \`skill.json\` 提供；正文保持上游原样（仅按需改写 frontmatter name）。
${source.notes ? `- 备注：${source.notes}\n` : ""}
## 未包含

- 上游仓库中未列入 \`import-sources.json\` 的文件与目录。
`;
}

function changelogDoc(source) {
  return `# Changelog

## ${source.version} - ${new Date().toISOString().slice(0, 10)}

- 首次引入：从 ${source.repo} 的 ${source.paths.join("、")} 抓取。
- 固定上游 commit \`${source.commit}\`。
`;
}

async function scaffold(source, { force = false } = {}) {
  if (!source.target || !source.skill) fail(`导入源 ${source.id} 缺少 target 或 skill`);
  const cacheDir = path.join(cacheRoot, source.id);
  const targetDir = path.join(communityRoot, source.target);
  if (!isInside(communityRoot, targetDir)) fail(`目标目录越界：${source.target}`);
  if (!force && await readdir(targetDir).catch(() => null)) fail(`目标已存在：${targetDir}；确认覆盖请加 --force`);
  await rm(targetDir, { recursive: true, force: true });
  await mkdir(targetDir, { recursive: true });
  for (const filePath of source.paths ?? []) {
    const from = path.join(cacheDir, filePath);
    const to = path.join(targetDir, filePath);
    await mkdir(path.dirname(to), { recursive: true });
    await copyFile(from, to);
    if (filePath === "SKILL.md" && source.renameTo) {
      await writeFile(to, rewriteFrontmatterName(await readFile(to, "utf8"), source.renameTo));
    }
  }
  const licenseFile = path.join(cacheDir, `LICENSE-${ownerOf(source)}`);
  if (await readFile(licenseFile).catch(() => null)) {
    await copyFile(licenseFile, path.join(targetDir, `LICENSE-${ownerOf(source)}`));
  }
  await writeFile(path.join(targetDir, "skill.json"), `${JSON.stringify(source.skill, null, 2)}\n`, "utf8");
  await writeFile(path.join(targetDir, "SOURCE.md"), sourceDoc(source), "utf8");
  await writeFile(path.join(targetDir, "CHANGELOG.md"), changelogDoc(source), "utf8");
  console.log(`已生成：${targetDir}`);
}

async function checkSource(source) {
  const targetDir = path.join(communityRoot, source.target);
  const directoryName = path.basename(targetDir);
  const resolved = await readSkillManifest(targetDir, directoryName);
  const manifest = await validateSkillManifest({ directoryName, skillRoot: targetDir, ...resolved });
  const files = await listFiles(targetDir);
  const checks = await runCommunityChecks({ skillRoot: targetDir, manifest, files });
  for (const check of checks.checks) {
    console.log(`${check.ok ? "ok" : "FAIL"}  ${check.name}${check.detail ? `：${check.detail}` : ""}`);
  }
  console.log(`A ${checks.passed}/${checks.total} · ${files.length} 个文件`);
  if (checks.failures.length) fail(`${source.id} 未通过 A 层检查：${checks.failures.map((item) => item.name).join("、")}`);
}

async function applySource(source) {
  const cacheDir = path.join(cacheRoot, source.id);
  if (!await readFile(path.join(cacheDir, "source.meta.json")).catch(() => null)) await fetchSource(source);
  await scaffold(source, { force: true });
  const targetDir = path.join(communityRoot, source.target);
  try {
    await checkSource(source);
  } catch (error) {
    await rm(targetDir, { recursive: true, force: true });
    throw error;
  }
  const document = await loadSources();
  const entry = pickSource(document, source.id);
  entry.status = "applied";
  entry.lastSync = new Date().toISOString().slice(0, 10);
  await writeFile(sourcesPath, `${JSON.stringify(document, null, 2)}\n`, "utf8");
  console.log(`已应用：${source.id} -> community/${source.target}`);
}

async function discover() {
  const document = await loadSources();
  const known = new Set(document.sources.map((source) => source.repo));
  const queries = [
    "claude skills writing",
    "agent skills writing",
    "SKILL.md writing",
    "webnovel writing skill",
    "wechat article skill",
    "xiaohongshu writing skill",
    "copywriting skill",
    "academic writing skill",
    "gongwen skill",
  ];
  for (const query of queries) {
    const response = await fetch(`https://api.github.com/search/repositories?q=${encodeURIComponent(query)}&sort=stars&order=desc&per_page=5`, { headers });
    if (!response.ok) {
      console.log(`搜索失败：${query}（${response.status}）`);
      continue;
    }
    const data = await response.json();
    console.log(`=== ${query}`);
    for (const item of data.items ?? []) {
      if (known.has(item.full_name)) continue;
      const license = item.license?.spdx_id ?? "NO-LICENSE";
      console.log(`  ${item.full_name} | ★${item.stargazers_count} | ${license} | ${item.description ?? ""}`);
    }
  }
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  if (!args.command || args.command === "list") {
    const document = await loadSources();
    for (const source of document.sources) {
      console.log(`${source.status ?? "pending"}\t${source.id}\t${source.repo}@${String(source.commit).slice(0, 8)}\t-> community/${source.target}`);
    }
    return;
  }
  if (args.command === "discover") {
    await discover();
    return;
  }
  if (!args.source) fail("必须带 --source <id>");
  const document = await loadSources();
  const source = pickSource(document, args.source);
  if (args.command === "fetch") await fetchSource(source);
  else if (args.command === "scaffold") await scaffold(source, { force: args.force });
  else if (args.command === "check") await checkSource(source);
  else if (args.command === "apply") await applySource(source);
  else fail(`未知命令：${args.command}`);
}

main().catch((error) => {
  console.error(`[import] ${error.message}`);
  process.exitCode = 1;
});
