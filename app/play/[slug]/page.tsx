import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LegacyRedirect } from "@/components/LegacyRedirect";
import { getProject, projects } from "@/content/projects";

type PlayMovedPageProps = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: PlayMovedPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return { title: "Playground · Sangyu Chen" };
  return {
    title: `${project.title} · Sangyu Chen`,
    alternates: { canonical: `/playground/${project.slug}/` },
    robots: { index: false, follow: true },
  };
}

export default async function PlayMovedProjectPage({
  params,
}: PlayMovedPageProps) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();
  return (
    <LegacyRedirect
      to={`/playground/${project.slug}/`}
      label={project.title}
    />
  );
}
