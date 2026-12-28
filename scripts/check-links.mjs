import { readdir, readFile, stat } from "node:fs/promises";
import path from "node:path";

const ROOT = path.resolve("out");

async function walk(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...(await walk(full)));
    } else if (entry.name.endsWith(".html")) {
      files.push(full);
    }
  }
  return files;
}

function pageUrl(file) {
  const relative = path.relative(ROOT, file).split(path.sep).join("/");
  if (relative === "index.html") return "/";
  if (relative.endsWith("/index.html")) {
    return `/${relative.slice(0, -"index.html".length)}`;
  }
  return `/${relative}`;
}

async function exists(target) {
  try {
    await stat(target);
    return true;
  } catch {
    return false;
  }
}

async function resolveLocal(fromFile, href) {
  const cleaned = href.split("#")[0].split("?")[0];
  if (!cleaned) return true;

  const fromDir = path.dirname(fromFile);
  const absolute = cleaned.startsWith("/")
    ? path.join(ROOT, cleaned)
    : path.join(fromDir, cleaned);

  const candidates = [absolute];
  if (cleaned.endsWith("/")) {
    candidates.push(path.join(absolute, "index.html"));
  } else if (!path.extname(cleaned)) {
    candidates.push(`${absolute}.html`, path.join(absolute, "index.html"));
  }

  for (const candidate of candidates) {
    if (await exists(candidate)) return true;
  }
  return false;
}

const files = await walk(ROOT);
const broken = [];
const hrefPattern = /\b(?:href|src)=["']([^"']+)["']/gi;

for (const file of files) {
  const html = await readFile(file, "utf8");
  const page = pageUrl(file);
  for (const match of html.matchAll(hrefPattern)) {
    const href = match[1];
    if (
      href.startsWith("mailto:") ||
      href.startsWith("http://") ||
      href.startsWith("https://") ||
      href.startsWith("data:") ||
      href.startsWith("//")
    ) {
      continue;
    }
    const ok = await resolveLocal(file, href);
    if (!ok) broken.push(`${page} -> ${href}`);
  }
}

if (broken.length > 0) {
  console.error("Broken local links in out/:");
  for (const item of broken) console.error(`- ${item}`);
  process.exit(1);
}

console.log(`Checked local links in ${files.length} HTML files.`);
