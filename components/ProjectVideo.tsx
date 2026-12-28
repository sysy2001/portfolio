"use client";

import { useEffect, useRef, useState } from "react";

export function ProjectVideo({
  src,
  sound = false,
  poster,
  width,
  height,
  className = "",
}: {
  src: string;
  sound?: boolean;
  poster?: string;
  width?: number;
  height?: number;
  className?: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const initialRatio =
    width && height ? `${width} / ${height}` : "16 / 9";
  const [ratio, setRatio] = useState(initialRatio);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;

    video.muted = !sound;
    if (sound) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduced.matches) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!video) return;
        if (entry.isIntersecting) {
          void video.play().catch(() => undefined);
        } else {
          video.pause();
        }
      },
      { threshold: 0.35 },
    );

    observer.observe(video);
    return () => observer.disconnect();
  }, [sound]);

  return (
    <video
      ref={ref}
      className={`block h-auto rounded-[24px] bg-paper ${className}`}
      style={{
        aspectRatio: ratio,
        width: "auto",
        maxWidth: "100%",
        height: "auto",
        maxHeight: className.includes("project-hero-media")
          ? "min(62vh, 560px)"
          : undefined,
      }}
      src={src}
      poster={poster}
      width={width}
      height={height}
      preload="none"
      muted={!sound}
      playsInline
      loop={!sound}
      controls
      onLoadedMetadata={(event) => {
        if (width && height) return;
        const video = event.currentTarget;
        if (video.videoWidth && video.videoHeight) {
          setRatio(`${video.videoWidth} / ${video.videoHeight}`);
        }
      }}
    />
  );
}
