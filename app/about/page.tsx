import type { Metadata } from "next";
import { AboutSection } from "@/components/AboutSection";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "About · Sangyu Chen",
  description:
    "Sangyu Chen (b. 2001) works across design and engineering, making websites, products, and playful interactive pieces.",
  path: "/about/",
  image: "/og/about.png",
});

export default function AboutPage() {
  return (
    <div className="mx-auto w-full max-w-content px-[clamp(20px,4.4vw,60px)]">
      <AboutSection />
    </div>
  );
}
