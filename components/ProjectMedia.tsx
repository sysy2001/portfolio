import { ProjectVideo } from "@/components/ProjectVideo";
import { SitePicture } from "@/components/SitePicture";
import type { ProjectMedia as ProjectMediaItem } from "@/content/play";
import { videoEntry } from "@/lib/media";

export function ProjectMedia({
  media,
  hero = false,
}: {
  media: ProjectMediaItem;
  hero?: boolean;
}) {
  return (
    <figure className={`m-0 w-full ${hero ? "project-hero" : ""}`}>
      {media.type === "video" ? (
        <ProjectVideo
          src={media.src}
          sound={media.sound}
          poster={media.src.replace(/\.mp4$/, "-poster.webp")}
          width={videoEntry(media.src)?.width}
          height={videoEntry(media.src)?.height}
          className={hero ? "project-hero-media" : "w-full"}
        />
      ) : (
        <SitePicture
          src={media.src}
          alt={media.alt}
          width={media.width}
          height={media.height}
          className={`block h-auto rounded-[24px] ${hero ? "project-hero-media" : "w-full"}`}
          loading={hero ? "eager" : "lazy"}
          sizes={hero ? "(max-width: 768px) 100vw, 560px" : "(max-width: 768px) 100vw, 640px"}
        />
      )}
      {media.caption ? (
        <figcaption className="mt-2 text-center text-[16px] leading-[1.35]">
          {media.caption}
        </figcaption>
      ) : null}
    </figure>
  );
}
