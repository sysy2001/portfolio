import Link from "next/link";
import { SitePicture } from "@/components/SitePicture";
import type { Project } from "@/content/projects";

const PEGS = ["#BFDDEA", "#FFADD0", "#C6E5CD", "#FFF0AE"] as const;
const TILTS = [-1.4, 1.1, -0.7, 1.5, -1.1, 0.8, 1.3, -1.5, 0.9, -1.2, 1.0] as const;

export function HungProjectLink({
  project,
  index,
  label,
  align = "left",
}: {
  project: Project;
  index: number;
  label: string;
  align?: "left" | "right";
}) {
  const peg = PEGS[index % PEGS.length];
  const tilt = TILTS[index % TILTS.length];

  return (
    <Link
      href={`/playground/${project.slug}/`}
      className="relative block min-w-0 flex-1 px-2 no-underline sm:px-4"
    >
      <span
        className={`mb-2 block text-[16px] ${align === "right" ? "text-right" : "text-left"}`}
      >
        {label}
      </span>
      <div className="relative pt-10">
        <svg
          viewBox="0 0 100 40"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-0 h-10 w-full"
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
              sizes="(max-width: 768px) 45vw, 240px"
              style={{
                objectPosition:
                  project.playPosition ?? project.cover.position ?? "center",
              }}
            />
            <span className="mt-2 block bg-pink px-2 py-1.5 text-center text-[12px] leading-[1.3] text-ink md:hidden">
              {project.tags.map((tag) => `(${tag})`).join(" ")}
            </span>
            <strong className="mt-2.5 block text-[16px] leading-[1.2] font-medium md:mt-3.5 md:text-[20px]">
              {project.title}
            </strong>
          </div>
        </div>
      </div>
    </Link>
  );
}
