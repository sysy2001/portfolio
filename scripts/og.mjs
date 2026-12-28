import { mkdir, readFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const projectsSource = await readFile("content/projects.ts", "utf8");
const projects = [...projectsSource.matchAll(/slug: "([^"]+)",\n\s*title: "([^"]+)",[\s\S]*?line: "([^"]+)"/g)].map(
  ([, slug, title, line]) => ({ slug, title, line }),
);

const pages = [
  { file: "home", title: "Sangyu Chen", line: "A product-minded engineer and designer based in New York." },
  { file: "work", title: "Work", line: "Pacagen, MEandMine, and earlier roles." },
  { file: "play", title: "Playground", line: "Games, sites and objects I made to see what would happen." },
  { file: "about", title: "About", line: "Sangyu Chen works across design and engineering." },
  { file: "not-found", title: "Nothing hanging here.", line: "Sangyu Chen" },
  ...projects.map((project) => ({
    file: `play-${project.slug}`,
    title: project.title,
    line: project.line,
  })),
];

function escapeXml(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

await mkdir("public/og", { recursive: true });

for (const page of pages) {
  const svg = `<?xml version="1.0" encoding="UTF-8"?>
  <svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
    <rect width="1200" height="630" fill="#FFF6EB"/>
    <rect x="0" y="0" width="18" height="630" fill="#FFADD0"/>
    <text x="80" y="250" fill="#2A1712" font-family="Futura, Avenir Next, Helvetica, sans-serif" font-size="34">Sangyu Chen</text>
    <text x="80" y="340" fill="#2A1712" font-family="Futura, Avenir Next, Helvetica, sans-serif" font-size="64" font-weight="500">${escapeXml(page.title)}</text>
    <text x="80" y="410" fill="#2A1712" font-family="Futura, Avenir Next, Helvetica, sans-serif" font-size="28">${escapeXml(page.line)}</text>
  </svg>`;
  const output = path.join("public/og", `${page.file}.png`);
  await sharp(Buffer.from(svg)).png().toFile(output);
  console.log(`wrote ${output}`);
}
