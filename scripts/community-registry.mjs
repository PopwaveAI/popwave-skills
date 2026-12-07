import { createHash } from 'node:crypto';
import { cp, mkdir, mkdtemp, readdir, readFile, rm, writeFile } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { readSkillManifest, validateSkillManifest } from './skill-manifest.mjs';
import { runCommunityChecks } from './community-checks.mjs';
import { writeZipFile } from './zip.mjs';


async function filesIn(root, relative = '') {
  const files = [];
  for (const entry of await readdir(path.join(root, relative), { withFileTypes: true })) {
    const name = path.posix.join(relative, entry.name);
    if (/[\r\n\\]/.test(entry.name)) throw new Error(`Unsupported community filename: ${name}`);
    if (entry.isSymbolicLink()) throw new Error(`Community packages cannot contain symlinks: ${name}`);
    if (entry.isDirectory()) files.push(...await filesIn(root, name));
    else if (entry.isFile()) files.push(name);
    else throw new Error(`Unsupported community file: ${name}`);
  }
  return files.sort();
}

export async function communitySkills(root) {
  const directory = path.join(root, 'community');
  const entries = await readdir(directory, { withFileTypes: true });
  const skills = [];
  for (const entry of entries) {
    if (entry.name.startsWith('.') || entry.name.startsWith('_')) continue;
    if (entry.isSymbolicLink()) throw new Error(`Community skill cannot be a symlink: ${entry.name}`);
    if (!entry.isDirectory()) continue;
    const skillRoot = path.join(directory, entry.name);
    const resolved = await readSkillManifest(skillRoot, entry.name);
    const manifest = await validateSkillManifest({ directoryName: entry.name, skillRoot, ...resolved });
    const files = await filesIn(skillRoot);
    const checks = await runCommunityChecks({ skillRoot, manifest, files });
    skills.push({ skillRoot, manifest, files, checks });
  }
  return skills.sort((a, b) => a.manifest.id.localeCompare(b.manifest.id));
}

function fallbackStage(manifest) {
  return Array.isArray(manifest.tags) && typeof manifest.tags[0] === 'string' && manifest.tags[0].trim() ? manifest.tags[0].trim() : '未分类';
}

function registryMarket(manifest, checks, checkedAt) {
  const market = manifest.market && typeof manifest.market === 'object' ? manifest.market : {};
  const category = market.category && typeof market.category === 'object' ? market.category : {};
  const permissions = manifest.permissions ?? {};
  const compatibility = market.compatibility ?? {
    hosts: ['desktop'],
    network: permissions.network === true,
    shell: permissions.shell === true,
    dependencies: [],
  };
  const author = market.author ?? (manifest.author ? { name: manifest.author } : undefined);
  const result = {
    outcome: market.outcome ?? manifest.summary,
    category: {
      domain: category.domain ?? '通用',
      stage: category.stage ?? fallbackStage(manifest),
      genres: category.genres ?? ['通用'],
      platforms: category.platforms ?? ['通用'],
      artifact: category.artifact ?? '生成',
      type: category.type ?? '单卡',
    },
    tags: Array.isArray(market.tags) ? market.tags : (manifest.tags ?? []),
    useCases: market.useCases ?? [],
    notFor: market.notFor ?? [],
    ...(author ? { author } : {}),
    ...(market.license || manifest.license ? { license: market.license ?? manifest.license } : {}),
    ...(market.source ? { source: market.source } : {}),
    compatibility,
    quality: {
      staticPassed: checks.passed,
      staticTotal: checks.total,
      lastCheckedAt: checkedAt,
      score: null,
    },
    ...(market.updatedAt ? { updatedAt: market.updatedAt } : {}),
    ...(market.changelogPath ? { changelogPath: market.changelogPath } : {}),
    ...(Array.isArray(market.related) ? { related: market.related } : {}),
    ...(market.bundle ? { bundle: market.bundle } : {}),
    ...(market.capabilityKey ? { capabilityKey: market.capabilityKey } : {}),
    ...(market.supersedes ? { supersedes: market.supersedes } : {}),
    ...(market.deprecatedBy ? { deprecatedBy: market.deprecatedBy } : {}),
  };
  return Object.fromEntries(Object.entries(result).filter(([, value]) => value !== undefined));
}

async function readCollections(root, skillIds) {
  let value;
  try {
    value = JSON.parse((await readFile(path.join(root, 'community', 'collections.json'), 'utf8')).replace(/^\uFEFF/, ''));
  } catch (error) {
    if (error?.code === 'ENOENT') return [];
    throw new Error(`community/collections.json 读取失败: ${error.message}`);
  }
  if (!Array.isArray(value)) throw new Error('community/collections.json 必须是数组');
  const ids = new Set();
  return value.map((item, index) => {
    if (!item || typeof item !== 'object') throw new Error(`collections[${index}] 不是对象`);
    if (!/^[a-z0-9-]+$/.test(item.id ?? '')) throw new Error(`collections[${index}].id 无效`);
    if (ids.has(item.id)) throw new Error(`collections 存在重复 id: ${item.id}`);
    ids.add(item.id);
    if (typeof item.title !== 'string' || !item.title.trim()) throw new Error(`collections[${index}].title 缺失`);
    if (typeof item.description !== 'string' || !item.description.trim()) throw new Error(`collections[${index}].description 缺失`);
    if (!Array.isArray(item.skills) || item.skills.length < 1) throw new Error(`collections[${index}].skills 为空`);
    for (const id of item.skills) {
      if (!skillIds.has(id)) throw new Error(`collections[${index}] 引用了不存在的 skill: ${id}`);
    }
    if (item.featured !== undefined && (!Number.isInteger(item.featured) || item.featured < 1 || item.featured > 99)) throw new Error(`collections[${index}].featured 无效`);
    return {
      id: item.id,
      title: item.title.trim(),
      description: item.description.trim(),
      skills: item.skills,
      ...(item.featured !== undefined ? { featured: item.featured } : {}),
    };
  }).sort((left, right) => (left.featured ?? 99) - (right.featured ?? 99) || left.id.localeCompare(right.id));
}

export async function buildCommunityRegistry(root, distRoot) {
  const checkedAt = new Date().toISOString().slice(0, 10);
  const skills = [];
  await mkdir(path.join(distRoot, 'community'), { recursive: true });
  for (const { skillRoot, manifest, checks } of await communitySkills(root)) {
    if (checks.failures.length) {
      throw new Error(`A 层检查未通过 ${manifest.id}: ${checks.failures.map(item => `${item.name}（${item.detail}）`).join('；')}`);
    }
    const temp = await mkdtemp(path.join(os.tmpdir(), 'community-build-'));
    try {
      const source = path.join(temp, 'source');
      await cp(skillRoot, source, { recursive: true });
      const files = await filesIn(source);
      const zipPath = path.join(temp, 'skill-package.zip');
      await writeZipFile({ sourceDir: source, destination: zipPath, files });
      const bytes = await readFile(zipPath);
      const digest = createHash('sha256').update(bytes).digest('hex');
      const packageUrl = `community/${manifest.id}/${manifest.version}/${digest}/skill-package.zip`;
      await mkdir(path.dirname(path.join(distRoot, packageUrl)), { recursive: true });
      await writeFile(path.join(distRoot, packageUrl), bytes);
      skills.push({ id: manifest.id, displayName: manifest.displayName || manifest.id, summary: manifest.summary, description: manifest.description,
        ...(manifest.featured !== undefined ? { featured: manifest.featured } : {}),
        ...(manifest.hidden !== undefined ? { hidden: manifest.hidden } : {}),
        ...registryMarket(manifest, checks, checkedAt),
        latest: manifest.version,
        versions: [{ version: manifest.version, packageUrl, checksum: `sha256-${digest}`, packageSize: bytes.length }] });
    } finally { await rm(temp, { recursive: true, force: true }); }
  }
  await mkdir(distRoot, { recursive: true });
  const sizes = new Map(skills.map((skill) => [skill.id, skill.versions[0]?.packageSize ?? 0]));
  const collections = (await readCollections(root, new Set(skills.map((skill) => skill.id))))
    .map((collection) => ({ ...collection, totalSize: collection.skills.reduce((sum, id) => sum + (sizes.get(id) ?? 0), 0) }));
  await writeFile(path.join(distRoot, 'community-registry.json'), JSON.stringify({ schemaVersion: 1, updatedAt: new Date().toISOString(), collections, skills }));
  return skills.length;
}
