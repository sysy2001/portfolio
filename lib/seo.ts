import type { Metadata } from "next";

export const SITE_URL = "https://sangyu-chen.com";
export const SITE_NAME = "Sangyu Chen";
export const DEFAULT_DESCRIPTION =
  "A product-minded engineer and designer based in New York. With a background in computer science and interactive media, I bring together engineering, design, and marketing to build thoughtful products and experiences.";

export function pageMetadata({
  title,
  description,
  path,
  image = "/og/home.png",
}: {
  title: string;
  description: string;
  path: string;
  image?: string;
}): Metadata {
  const url = path === "/" ? `${SITE_URL}/` : `${SITE_URL}${path}`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url,
      siteName: SITE_NAME,
      type: "website",
      images: [{ url: image, width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}
