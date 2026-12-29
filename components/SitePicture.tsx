import type { CSSProperties } from "react";
import { mediaEntry, mediaSrcSet } from "@/lib/media";

export function SitePicture({
  src,
  alt,
  width,
  height,
  className,
  style,
  loading = "lazy",
  sizes = "(max-width: 768px) 100vw, 640px",
  draggable = false,
}: {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  className?: string;
  style?: CSSProperties;
  loading?: "eager" | "lazy";
  sizes?: string;
  draggable?: boolean;
}) {
  const entry = mediaEntry(src);
  const avif = mediaSrcSet(src, "avif");
  const webp = mediaSrcSet(src, "webp");

  return (
    <picture className="site-picture">
      {avif ? <source type="image/avif" srcSet={avif} sizes={sizes} /> : null}
      {webp ? <source type="image/webp" srcSet={webp} sizes={sizes} /> : null}
      <img
        src={src}
        alt={alt}
        width={width ?? entry?.width}
        height={height ?? entry?.height}
        className={className}
        style={style}
        loading={loading}
        decoding="async"
        draggable={draggable}
      />
    </picture>
  );
}
