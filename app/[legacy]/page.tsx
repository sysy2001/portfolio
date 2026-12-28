import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LegacyRedirect } from "@/components/LegacyRedirect";
import {
  getLegacyRedirect,
  LEGACY_REDIRECTS,
  type LegacySlug,
} from "@/lib/legacy";

type LegacyPageProps = {
  params: Promise<{ legacy: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return (Object.keys(LEGACY_REDIRECTS) as LegacySlug[]).map((legacy) => ({
    legacy,
  }));
}

export async function generateMetadata({
  params,
}: LegacyPageProps): Promise<Metadata> {
  const { legacy } = await params;
  const redirect = getLegacyRedirect(legacy);
  if (!redirect) return { title: "Sangyu Chen" };
  return {
    title: `${redirect.label} · Sangyu Chen`,
    alternates: { canonical: redirect.to },
    robots: { index: false, follow: true },
  };
}

export default async function LegacyPage({ params }: LegacyPageProps) {
  const { legacy } = await params;
  const redirect = getLegacyRedirect(legacy);
  if (!redirect) notFound();
  return <LegacyRedirect to={redirect.to} label={redirect.label} />;
}
