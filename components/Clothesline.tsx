import Link from "next/link";
import { SitePicture } from "@/components/SitePicture";
import type { Project } from "@/content/projects";

const PEGS = ["#BFDDEA", "#FFADD0", "#C6E5CD", "#FFF0AE"] as const;
const TILTS = [-1.4, 1.1, -0.7, 1.5, -1.1, 0.8, 1.3, -1.5, 0.9, -1.2, 1.0] as const;

function tagsFor(project: Project) {
  return project.tags.map((tag) => `(${tag})`).join(" ");
}

export function Clothesline({
  items,
}: {
  items: { project: Project; index: number }[];
}) {
  return (
    <section
      aria-label="Projects"
      className="clothesline grid gap-y-12 pt-3 pb-28"
    >
      {items.map(({ project, index }) => {
        const peg = PEGS[index % PEGS.length];
        const tilt = TILTS[index % TILTS.length];
        return (
          <Link
            key={project.slug}
            href={`/playground/${project.slug}/`}
            className="relative block px-4 pt-10 no-underline"
          >
            <svg
              viewBox="0 0 100 40"
              preserveAspectRatio="none"
              aria-hidden="true"
              className="absolute top-0 left-0 h-10 w-full"
            >
              <path
                d="M0 4Q50 58 100 4"
                fill="none"
                stroke="#8D6A58"
                strokeWidth="1.6"
                vectorEffect="non-scaling-stroke"
              />
            </svg>
            <div className="hang relative">
              <span
                aria-hidden="true"
                className="absolute top-[-20px] left-[calc(50%-7px)] z-[1] h-[38px] w-[14px] rounded-[5px]"
                style={{
                  background: peg,
                  boxShadow: "0 2px 4px rgba(84,70,60,.25)",
                }}
              />
              <div
                className="bg-paper px-3 pt-3 pb-[18px] shadow-photo"
                style={{ transform: `rotate(${tilt}deg)` }}
              >
                <SitePicture
                  src={project.cover.src}
                  alt={project.cover.alt}
                  width={project.cover.width}
                  height={project.cover.height}
                  className="block aspect-square w-full object-cover"
                  sizes="(max-width: 768px) 50vw, 270px"
                  loading={index < 2 ? "eager" : "lazy"}
                  style={{
                    objectPosition:
                      project.playPosition ?? project.cover.position ?? "center",
                  }}
                />
                <strong className="mt-3.5 block text-[23px] leading-[1.2] font-medium">
                  {project.title}
                </strong>
                <span className="block text-[16px]">{tagsFor(project)}</span>
                <span className="mt-1.5 block text-[17px] leading-[1.35]">
                  {project.line}
                </span>
              </div>
            </div>
          </Link>
        );
      })}
    </section>
  );
}
