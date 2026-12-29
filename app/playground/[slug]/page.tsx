import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { HungProjectLink } from "@/components/HungProjectLink";
import { ProjectGallery } from "@/components/ProjectGallery";
import { ProjectMedia } from "@/components/ProjectMedia";
import {
  getProjectStory,
  type ProjectBlock,
  type ProjectMedia as ProjectMediaItem,
} from "@/content/play";
import { getProject, getProjectNeighbors, projects } from "@/content/projects";
import { pageMetadata } from "@/lib/seo";

type PlayProjectPageProps = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: PlayProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return { title: "Playground · Sangyu Chen" };
  return pageMetadata({
    title: `${project.title} · Sangyu Chen`,
    description: project.line,
    path: `/playground/${project.slug}/`,
    image: `/og/play-${project.slug}.png`,
  });
}

export default async function PlayProjectPage({ params }: PlayProjectPageProps) {
  const { slug } = await params;
  const project = getProject(slug);
  const story = getProjectStory(slug);
  const neighbors = getProjectNeighbors(slug);
  if (!project || !story || !neighbors) notFound();

  const withLine = project.collaborators?.length
    ? project.collaborators.join(", ")
    : "solo";

  let galleryStart = story.body.length;
  while (
    galleryStart > 0 &&
    story.body[galleryStart - 1].type !== "p" &&
    story.body[galleryStart - 1].type !== "h"
  ) {
    galleryStart -= 1;
  }
  const storyBlocks = story.body.slice(0, galleryStart);
  const gallery = story.body
    .slice(galleryStart)
    .filter((block): block is ProjectMediaItem => block.type !== "p" && block.type !== "h");
  const showGallery = gallery.length >= 2;

  const heroPoster =
    story.hero.type === "video"
      ? story.hero.src.replace(/\.mp4$/, "-poster.webp")
      : story.hero.src;

  return (
    <article className="mx-auto flex w-full max-w-content flex-col gap-10 px-[clamp(20px,4.4vw,60px)] py-16">
      <link rel="preload" as="image" href={heroPoster} fetchPriority="high" />
      <div className="project-detail">
        <header className="project-detail-header flex flex-col gap-5">
          <h1 className="m-0 text-[clamp(48px,6vw,80px)] leading-none font-medium tracking-[-0.03em]">
            {project.title}
          </h1>
          <div className="flex flex-col gap-4 border-t-[5px] border-dotted border-glass pt-4">
            <dl className="m-0 grid grid-cols-[4.5rem_1fr] items-baseline gap-x-4 gap-y-2">
              <dt className="text-[16px] leading-none text-thread">Date</dt>
              <dd className="m-0 text-[19px] leading-none">{project.date}</dd>
              {project.role ? (
                <>
                  <dt className="text-[16px] leading-none text-thread">Role</dt>
                  <dd className="m-0 text-[19px] leading-[1.45]">{project.role}</dd>
                </>
              ) : null}
              <dt className="text-[16px] leading-none text-thread">With</dt>
              <dd className="m-0 text-[19px] leading-none">{withLine}</dd>
            </dl>
            {project.honours?.map((honour) => (
              <p key={honour} className="m-0 text-[17px] leading-[1.4]">
                {honour}
              </p>
            ))}
            {project.link ? (
              <a
                href={project.link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 w-fit items-center text-[19px] underline underline-offset-[5px]"
              >
                {project.link.label}
              </a>
            ) : null}
          </div>
        </header>

        <ProjectMedia media={story.hero} hero />

        <div className="project-detail-body flex w-full flex-col gap-6 text-left">
          {(showGallery ? storyBlocks : story.body).map((block, index) => (
            <ProjectBlockView key={index} block={block} />
          ))}
        </div>

        {showGallery ? <ProjectGallery items={gallery} /> : null}
      </div>

      <nav
        aria-label="More projects"
        className="flex flex-nowrap gap-x-3 gap-y-12 pt-8 pb-12 sm:gap-x-7"
      >
        <HungProjectLink
          project={neighbors.previous.project}
          index={neighbors.previous.index}
          label="(previous)"
        />
        <HungProjectLink
          project={neighbors.next.project}
          index={neighbors.next.index}
          label="(next)"
          align="right"
        />
      </nav>
    </article>
  );
}

function ProjectBlockView({ block }: { block: ProjectBlock }) {
  if (block.type === "p") {
    return <p className="m-0 text-[19px] leading-[1.45]">{block.text}</p>;
  }
  if (block.type === "h") {
    return (
      <h2 className="mt-2 mb-0 text-[32px] leading-[1.1] font-medium tracking-[-0.02em]">
        {block.text}
      </h2>
    );
  }
  return <ProjectMedia media={block} />;
}
