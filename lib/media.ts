import manifest from "@/lib/media-manifest.json";
import videoManifest from "@/lib/video-manifest.json";

type ManifestEntry = {
  width: number;
  height: number;
  widths: number[];
};

const mediaManifest = manifest as Record<string, ManifestEntry>;

function stem(src: string) {
  return src.replace(/\.(jpe?g|png|webp)$/i, "");
}

export function mediaEntry(src: string) {
  return mediaManifest[src];
}

export function mediaSrcSet(src: string, ext: "avif" | "webp") {
  const entry = mediaManifest[src];
  if (!entry) return undefined;
  const base = stem(src);
  return entry.widths.map((width) => `${base}-${width}.${ext} ${width}w`).join(", ");
}

export function posterSources(videoSrc: string) {
  const base = videoSrc.replace(/\.mp4$/, "-poster");
  return {
    avif: `${base}.avif`,
    webp: `${base}.webp`,
    jpg: `${base}.jpg`,
  };
}

export function videoEntry(src: string) {
  return (videoManifest as Record<string, { width: number; height: number; poster: string }>)[src];
}
