import { spawn } from "node:child_process";
import { mkdir, readdir, stat, unlink, writeFile } from "node:fs/promises";
import path from "node:path";
import { createRequire } from "node:module";
import sharp from "sharp";

const require = createRequire(import.meta.url);
const ffmpeg = require("ffmpeg-static");
const ROOT = path.resolve(".");
const SOURCE_DIR = path.join(ROOT, "media-src/projects");
const OUTPUT_DIR = path.join(ROOT, "public/media/projects");
const KEEP_SOUND = new Set(["sound1.mp4", "sound2.mp4"]);

function run(args) {
  return new Promise((resolve, reject) => {
    const child = spawn(ffmpeg, args, { stdio: ["ignore", "pipe", "pipe"] });
    let stderr = "";
    child.stderr.on("data", (chunk) => {
      stderr += chunk;
    });
    child.on("error", reject);
    child.on("close", (code) => {
      if (code === 0) resolve(stderr);
      else reject(new Error(stderr || `ffmpeg exited with ${code}`));
    });
  });
}

async function probe(file) {
  const output = await run(["-i", file, "-hide_banner", "-f", "null", "-"]);
  const size = output.match(/Video:.*?(\d{2,5})x(\d{2,5})/);
  const audio = /Audio:/.test(output);
  return {
    width: size ? Number(size[1]) : 0,
    height: size ? Number(size[2]) : 0,
    audio,
  };
}

await mkdir(SOURCE_DIR, { recursive: true });
await mkdir(OUTPUT_DIR, { recursive: true });

const sources = (await readdir(SOURCE_DIR)).filter((file) => file.endsWith(".mp4"));
if (sources.length === 0) {
  throw new Error("No source videos in media-src/projects");
}

for (const file of sources) {
  const input = path.join(SOURCE_DIR, file);
  const output = path.join(OUTPUT_DIR, file);
  const posterJpg = path.join(OUTPUT_DIR, file.replace(/\.mp4$/, "-poster.jpg"));
  const posterWebp = path.join(OUTPUT_DIR, file.replace(/\.mp4$/, "-poster.webp"));
  const info = await probe(input);
  const keepSound = KEEP_SOUND.has(file);
  const scale =
    "scale=1280:1280:force_original_aspect_ratio=decrease,scale=trunc(iw/2)*2:trunc(ih/2)*2,fps=30";

  const args = [
    "-y",
    "-i",
    input,
    "-vf",
    scale,
    "-c:v",
    "libx264",
    "-pix_fmt",
    "yuv420p",
    "-preset",
    "medium",
    "-crf",
    "28",
    "-movflags",
    "+faststart",
  ];

  if (keepSound && info.audio) {
    args.push("-c:a", "aac", "-b:a", "128k");
  } else {
    args.push("-an");
  }

  args.push(output);
  console.log(`encoding ${file}${keepSound ? " with sound" : ""}`);
  await run(args);

  const frame = path.join(OUTPUT_DIR, file.replace(/\.mp4$/, "-poster-frame.png"));
  await run(["-y", "-i", output, "-frames:v", "1", frame]);
  const poster = sharp(frame).resize({ width: 960, withoutEnlargement: true });
  await poster.clone().jpeg({ quality: 78, mozjpeg: true }).toFile(posterJpg);
  await poster.clone().webp({ quality: 74 }).toFile(posterWebp);
  await poster.clone().avif({ quality: 52 }).toFile(
    path.join(OUTPUT_DIR, file.replace(/\.mp4$/, "-poster.avif")),
  );
  await unlink(frame);

  const before = (await stat(input)).size;
  const after = (await stat(output)).size;
  console.log(
    `encoded ${file}: ${(before / 1e6).toFixed(1)}MB -> ${(after / 1e6).toFixed(1)}MB`,
  );
}

const videoManifest = {};
for (const file of sources) {
  const poster = file.replace(/\.mp4$/, "-poster.jpg");
  const meta = await probe(path.join(OUTPUT_DIR, file));
  videoManifest[`/media/projects/${file}`] = {
    width: meta.width,
    height: meta.height,
    poster: `/media/projects/${poster}`,
  };
}
await writeFile(
  path.join(ROOT, "lib/video-manifest.json"),
  `${JSON.stringify(videoManifest, null, 2)}\n`,
);
