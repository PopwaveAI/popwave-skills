import { readFile } from "node:fs/promises";
import path from "node:path";

const TEXT_FILE = /\.(md|markdown|txt|json|ya?ml|html?|css|csv)$/i;
const SCRIPT_FILE = /\.(sh|ps1|py|js|mjs|cjs|bat|cmd|exe|dll|jar)$/i;
const MAX_FILES = 500;
const MAX_TOTAL_BYTES = 5 * 1024 * 1024;
const MAX_FILE_BYTES = 5 * 1024 * 1024;

const SECRET_PATTERNS = [
  { name: "OpenAI/DeepSeek 密钥", pattern: /\bsk-[A-Za-z0-9_-]{20,}\b/ },
  { name: "GitHub Token", pattern: /\b(?:ghp|gho|ghu|ghs|ghr)_[A-Za-z0-9]{20,}\b/ },
  { name: "GitHub 细粒度 Token", pattern: /\bgithub_pat_[A-Za-z0-9_]{20,}\b/ },
  { name: "AWS Access Key", pattern: /\bAKIA[0-9A-Z]{16}\b/ },
  { name: "私钥", pattern: /-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----/ },
  { name: "Slack Token", pattern: /\bxox[abprs]-[A-Za-z0-9-]{10,}\b/ },
];

function isTextFile(name) {
  return TEXT_FILE.test(name);
}

function isInside(root, target) {
  const relative = path.relative(root, target);
  return relative !== "" && !relative.startsWith("..") && !path.isAbsolute(relative);
}

function validateUseCases(value) {
  if (!Array.isArray(value) || value.length < 1 || value.length > 5) return "useCases 需要 1-5 条";
  for (const [index, item] of value.entries()) {
    if (!item || typeof item !== "object") return `useCases[${index}] 不是对象`;
    for (const key of ["title", "input", "output"]) {
      if (typeof item[key] !== "string" || item[key].trim().length < 2) return `useCases[${index}].${key} 缺失`;
    }
  }
  return null;
}

function validateNotFor(value) {
  if (!Array.isArray(value) || value.length < 1 || value.length > 5) return "notFor 需要 1-5 条";
  if (value.some((item) => typeof item !== "string" || item.trim().length < 2)) return "notFor 存在空项";
  return null;
}

function validateCompatibility(value) {
  if (!value || typeof value !== "object") return "compatibility 缺失";
  if (!Array.isArray(value.hosts) || !value.hosts.length) return "compatibility.hosts 为空";
  if (typeof value.network !== "boolean") return "compatibility.network 必须是布尔值";
  if (typeof value.shell !== "boolean") return "compatibility.shell 必须是布尔值";
  if (value.dependencies !== undefined && !Array.isArray(value.dependencies)) return "compatibility.dependencies 必须是数组";
  return null;
}

/**
 * A 层检查：只看结构、安全与发布门槛，不判断内容质量。
 * 返回 required 失败项与完整检查列表；构建与校验都以 required 全过为准。
 */
export async function runCommunityChecks({ skillRoot, manifest, files }) {
  const checks = [];
  const add = (name, ok, detail, required = true) => checks.push({ name, ok: Boolean(ok), detail: detail ?? "", required });

  const filesUnder = new Set(files);
  const buffers = new Map();
  let totalBytes = 0;
  let largest = 0;
  let largestFile = "";
  for (const name of files) {
    const absolute = path.join(skillRoot, name);
    const buffer = await readFile(absolute);
    buffers.set(name, buffer);
    totalBytes += buffer.length;
    if (buffer.length > largest) {
      largest = buffer.length;
      largestFile = name;
    }
  }

  const entry = manifest.entry || "SKILL.md";
  add("入口文件存在", filesUnder.has(entry), entry);

  const summary = typeof manifest.summary === "string" ? manifest.summary.trim() : "";
  add("summary 为 8-40 字", summary.length >= 8 && summary.length <= 40, `${Array.from(summary).length} 字`);

  const description = typeof manifest.description === "string" ? manifest.description.trim() : "";
  add("description 存在", description.length >= 8, `${description.length} 字`);

  const tags = Array.isArray(manifest.tags) ? manifest.tags.filter((tag) => typeof tag === "string" && tag.trim()) : [];
  add("tags 非空", tags.length > 0, `${tags.length} 个`);

  const author = manifest.market?.author?.name || manifest.author;
  add("作者已声明", typeof author === "string" && author.trim().length > 0, String(author ?? ""));

  const license = manifest.market?.license || manifest.license;
  add("许可已声明", typeof license === "string" && license.trim().length > 0, String(license ?? ""));

  const market = manifest.market && typeof manifest.market === "object" ? manifest.market : null;
  const outcome = (market?.outcome || summary).trim();
  add("outcome 可展示", outcome.length >= 4 && Array.from(outcome).length <= 60, outcome);

  const category = market?.category ?? {};
  const stage = (category.stage || tags[0] || "").trim();
  add("阶段分类存在", Boolean(stage), stage || "未分类");
  add("领域分类存在", Boolean((category.domain || "").trim()), String(category.domain ?? ""));

  const useCaseError = market ? validateUseCases(market.useCases) : null;
  add("useCases 结构有效", !useCaseError, useCaseError ?? (market ? `${market.useCases?.length ?? 0} 条` : "未提供（旧卡兜底）"), Boolean(market));

  const notForError = market ? validateNotFor(market.notFor) : null;
  add("notFor 结构有效", !notForError, notForError ?? (market ? `${market.notFor?.length ?? 0} 条` : "未提供（旧卡兜底）"), Boolean(market));

  const compatibility = market?.compatibility ?? {
    hosts: ["desktop"],
    network: manifest.permissions?.network === true,
    shell: manifest.permissions?.shell === true,
    dependencies: [],
  };
  const compatibilityError = validateCompatibility(compatibility);
  add("兼容信息有效", !compatibilityError, compatibilityError ?? "ok");

  const updatedAt = market?.updatedAt;
  add("更新时间格式有效", updatedAt === undefined || /^\d{4}-\d{2}-\d{2}$/.test(String(updatedAt)), String(updatedAt ?? "未提供"), false);

  add("文件数不超过 500", files.length <= MAX_FILES, `${files.length} 个`);
  add("包体积不超过 5 MiB", totalBytes <= MAX_TOTAL_BYTES, `${(totalBytes / 1024).toFixed(1)} KiB`);
  add("单文件不超过 5 MiB", largest <= MAX_FILE_BYTES, largestFile ? `${largestFile} ${(largest / 1024).toFixed(1)} KiB` : "0");

  const bomFiles = [...buffers.entries()]
    .filter(([name, buffer]) => isTextFile(name) && buffer.length >= 3 && buffer[0] === 0xef && buffer[1] === 0xbb && buffer[2] === 0xbf)
    .map(([name]) => name);
  add("文本文件无 BOM", bomFiles.length === 0, bomFiles.join(", "));

  const secrets = [];
  for (const [name, buffer] of buffers) {
    if (!isTextFile(name)) continue;
    const text = buffer.toString("utf8");
    for (const item of SECRET_PATTERNS) {
      if (item.pattern.test(text)) secrets.push(`${name}: ${item.name}`);
    }
  }
  add("未发现密钥", secrets.length === 0, secrets.join("; "));

  const scriptFiles = files.filter((name) => SCRIPT_FILE.test(name));
  const scriptsDeclared = manifest.permissions?.shell === true && compatibility.shell === true;
  add("脚本已声明权限", scriptFiles.length === 0 || scriptsDeclared, scriptFiles.join(", "));

  const traversal = [];
  const brokenLinks = [];
  for (const name of files.filter(isTextFile)) {
    if (!/\.(md|markdown)$/i.test(name)) continue;
    const text = buffers.get(name).toString("utf8");
    for (const match of text.matchAll(/\[[^\]]*\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g)) {
      const target = match[1].trim();
      if (!target || /^(?:[a-z][a-z0-9+.-]*:|\/\/|#|<)/i.test(target)) continue;
      const clean = target.split("#")[0].split("?")[0];
      if (!clean) continue;
      const resolved = path.resolve(path.dirname(path.join(skillRoot, name)), clean);
      if (!isInside(skillRoot, resolved)) {
        traversal.push(`${name} -> ${target}`);
        continue;
      }
      if (!filesUnder.has(path.relative(skillRoot, resolved).split(path.sep).join("/"))) {
        brokenLinks.push(`${name} -> ${target}`);
      }
    }
  }
  add("链接不越出包目录", traversal.length === 0, traversal.join("; "));
  add("相对链接均存在", brokenLinks.length === 0, brokenLinks.slice(0, 8).join("; "));

  const required = checks.filter((check) => check.required);
  return {
    passed: required.filter((check) => check.ok).length,
    total: required.length,
    checks,
    failures: required.filter((check) => !check.ok),
  };
}
