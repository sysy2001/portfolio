import { mkdir, readdir, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const ROOT = path.resolve(".");
const SOURCE_ROOT = path.join(ROOT, "media-src");
const OUTPUT_ROOT = path.join(ROOT, "public/media");
const MANIFEST_PATH = path.join(ROOT, "lib/media-manifest.json");
const WIDTHS = [640, 1280, 1920];
const FOLDERS = ["projects", "work"];

function variantName(file, width, ext) {
  const parsed = path.parse(file);
  return `${parsed.name}-${width}.${ext}`;
}

async function processImage(folder, file) {
  const source = path.join(SOURCE_ROOT, folder, file);
  const image = sharp(source, { failOn: "none" }).rotate();
  const meta = await image.metadata();
  const sourceWidth = meta.width ?? 0;
  const sourceHeight = meta.height ?? 0;
  if (!sourceWidth || !sourceHeight) {
    throw new Error(`Could not read ${folder}/${file}`);
  }

  const widths = WIDTHS.filter((width) => width < sourceWidth);
  const maxWidth = Math.min(sourceWidth, 1920);
  if (!widths.includes(maxWidth)) widths.push(maxWidth);
  widths.sort((a, b) => a - b);

  const outputDir = path.join(OUTPUT_ROOT, folder);
  await mkdir(outputDir, { recursive: true });

  const parsed = path.parse(file);
  const fallbackExt = parsed.ext.slice(1).toLowerCase() === "jpeg" ? "jpg" : parsed.ext.slice(1).toLowerCase();
  const fallbackName = `${parsed.name}.${fallbackExt}`;
  const fallbackPath = path.join(outputDir, fallbackName);
  const fallback = sharp(source, { failOn: "none" }).rotate().resize({
    width: maxWidth,
    withoutEnlargement: true,
  });

  if (fallbackExt === "png") {
    await fallback.png({ compressionLevel: 9 }).toFile(fallbackPath);
  } else if (fallbackExt === "webp") {
    await fallback.webp({ quality: 74 }).toFile(fallbackPath);
  } else {
    await fallback.jpeg({ quality: 78, mozjpeg: true }).toFile(fallbackPath);
  }

  const fallbackMeta = await sharp(fallbackPath).metadata();

  for (const width of widths) {
    const resized = sharp(source, { failOn: "none" }).rotate().resize({
      width,
      withoutEnlargement: true,
    });
    await resized
      .clone()
      .avif({ quality: 52 })
      .toFile(path.join(outputDir, variantName(file, width, "avif")));
    await resized
      .clone()
      .webp({ quality: 74 })
      .toFile(path.join(outputDir, variantName(file, width, "webp")));
  }

  return {
    src: `/media/${folder}/${fallbackName}`,
    width: fallbackMeta.width ?? maxWidth,
    height: fallbackMeta.height ?? sourceHeight,
    widths,
  };
}

const manifest = {};

for (const folder of FOLDERS) {
  const files = (await readdir(path.join(SOURCE_ROOT, folder))).filter((file) =>
    /\.(jpe?g|png|webp)$/i.test(file),
  );
  for (const file of files) {
    const entry = await processImage(folder, file);
    manifest[entry.src] = {
      width: entry.width,
      height: entry.height,
      widths: entry.widths,
    };
    const original = `/media/${folder}/${file}`;
    if (original !== entry.src) {
      manifest[original] = manifest[entry.src];
    }
    console.log(`optimized ${entry.src} (${entry.widths.join(", ")})`);
  }
}

await writeFile(MANIFEST_PATH, `${JSON.stringify(manifest, null, 2)}\n`);
console.log(`Wrote ${Object.keys(manifest).length} image entries.`);
