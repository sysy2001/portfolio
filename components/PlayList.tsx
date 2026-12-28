import Link from "next/link";
import { SitePicture } from "@/components/SitePicture";
import type { Project } from "@/content/projects";

function tagsFor(project: Project) {
  return project.tags.map((tag) => `(${tag})`).join(" ");
}

export function PlayList({ projects }: { projects: Project[] }) {
  return (
    <section aria-label="Projects" className="pt-3 pb-28">
      {projects.map((project) => (
        <Link
          key={project.slug}
          href={`/playground/${project.slug}/`}
          className="play-row flex flex-wrap items-center gap-x-7 gap-y-1 border-t-4 border-dotted border-glass px-3 py-3.5 no-underline"
        >
          <SitePicture
            src={project.cover.src}
            alt=""
            width={project.cover.width}
            height={project.cover.height}
            className="h-16 w-16 rounded-[10px] object-cover"
            sizes="64px"
            style={{
              objectPosition:
                project.playPosition ?? project.cover.position ?? "center",
            }}
          />
          <strong className="min-w-0 flex-[1_1_240px] text-[25px] leading-[1.2] font-medium">
            {project.title}
          </strong>
          <span className="min-w-0 flex-[2_1_320px]">{project.line}</span>
          <span className="min-w-0 flex-[1_1_220px]">{tagsFor(project)}</span>
        </Link>
      ))}
    </section>
  );
}
