import type { MetadataRoute } from "next";
import { projects } from "@/content/projects";
import { SITE_URL } from "@/lib/seo";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["/", "/work/", "/playground/", "/about/"];
  return [
    ...pages.map((path) => ({
      url: path === "/" ? `${SITE_URL}/` : `${SITE_URL}${path}`,
    })),
    ...projects.map((project) => ({
      url: `${SITE_URL}/playground/${project.slug}/`,
    })),
  ];
}
