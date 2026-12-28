import { readdir, readFile } from "node:fs/promises";
import path from "node:path";

const ROOT = path.resolve("out");
const FORBIDDEN = ["[YOUR", "[WHAT", "Your photo", "lorem"];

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

const files = await walk(ROOT);
const hits = [];

for (const file of files) {
  const html = await readFile(file, "utf8");
  for (const needle of FORBIDDEN) {
    if (html.toLowerCase().includes(needle.toLowerCase())) {
      hits.push(`${path.relative(ROOT, file)} contains ${JSON.stringify(needle)}`);
    }
  }
}

if (hits.length > 0) {
  console.error("Placeholder text found in the built HTML:");
  for (const hit of hits) console.error(`- ${hit}`);
  process.exit(1);
}

console.log(`Checked ${files.length} HTML files. No placeholder text found.`);
