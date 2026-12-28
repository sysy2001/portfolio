import Link from "next/link";
import { SitePicture } from "@/components/SitePicture";
import { homeProjects, type Project } from "@/content/projects";

function tagsFor(project: Project) {
  return project.tags.map((tag) => `(${tag})`).join(" ");
}

function PlayTile({
  project,
  aspect,
}: {
  project: Project;
  aspect: string;
}) {
  return (
    <Link
      href={`/playground/${project.slug}/`}
      className="toy flex min-w-0 flex-col no-underline"
    >
      <span className="toy-frame">
        <SitePicture
          className="pic block w-full object-cover"
          src={project.cover.src}
          alt={project.cover.alt}
          width={project.cover.width}
          height={project.cover.height}
          sizes="(max-width: 768px) 100vw, 420px"
          style={{
            aspectRatio: aspect,
            objectPosition: project.cover.position ?? "center",
          }}
        />
        <span className="toy-more">{project.line}</span>
      </span>
      <strong className="text-[26px] leading-[1.2] font-medium">{project.title}</strong>
      <span>{tagsFor(project)}</span>
    </Link>
  );
}

export function HomePlay() {
  const rice = homeProjects.find((project) => project.slug === "rice")!;
  const clouck = homeProjects.find((project) => project.slug === "clouck")!;
  const solo = homeProjects.find((project) => project.slug === "solo-pong")!;
  const unlock = homeProjects.find((project) => project.slug === "unlock")!;
  const readme = homeProjects.find((project) => project.slug === "readme")!;
  const sketch = homeProjects.find((project) => project.slug === "sketch-booth")!;

  return (
    <section
      id="play"
      className="flex scroll-mt-[100px] flex-col gap-11 pb-32"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2">
        <h2 className="m-0 text-[clamp(32px,4.2vw,56px)] leading-none font-medium tracking-[-0.02em]">
          playground
        </h2>
        <Link href="/playground/" className="inline-flex min-h-11 items-center py-2.5 underline-offset-[5px]">
          see all
        </Link>
      </div>

      <div className="flex flex-wrap gap-x-7 gap-y-10">
        <div className="min-w-0 flex-[1_1_310px]">
          <PlayTile project={rice} aspect="0.69" />
        </div>
        <div className="min-w-0 flex-[1_1_310px]">
          <PlayTile project={clouck} aspect="0.69" />
        </div>
        <div className="flex min-w-0 flex-[1_1_310px] flex-col gap-8">
          <PlayTile project={solo} aspect="16 / 9" />
          <PlayTile project={unlock} aspect="16 / 9" />
        </div>
      </div>

      <div className="flex flex-wrap gap-x-7 gap-y-10">
        <div className="min-w-0 flex-[1_1_420px]">
          <PlayTile project={readme} aspect="16 / 9" />
        </div>
        <div className="min-w-0 flex-[1_1_420px]">
          <PlayTile project={sketch} aspect="16 / 9" />
        </div>
      </div>
    </section>
  );
}
