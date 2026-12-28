import type { Metadata } from "next";
import { AboutHashRedirect } from "@/components/AboutHashRedirect";
import { HomePlay } from "@/components/HomePlay";
import { HomeWork } from "@/components/HomeWork";
import { WindChime } from "@/components/WindChime";
import { DEFAULT_DESCRIPTION, pageMetadata, SITE_NAME } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: SITE_NAME,
  description: DEFAULT_DESCRIPTION,
  path: "/",
  image: "/og/home.png",
});

export default function HomePage() {
  return (
    <>
      <AboutHashRedirect />
      <section id="top">
        <div className="hero mx-auto flex max-w-content flex-wrap items-center justify-between gap-x-10 px-[clamp(20px,4.4vw,60px)]">
          <div className="hero-copy flex min-w-0 flex-[1_1_520px] flex-col gap-5 pt-8 pb-8">
            <h1 className="m-0 text-[clamp(32px,4.2vw,56px)] leading-none font-medium tracking-[-0.03em] text-balance">
              A product-minded engineer and designer based in New York.
            </h1>
            <p className="m-0 max-w-[27em] text-[21px] leading-[1.4] text-pretty">
              With a background in computer science and interactive media, I
              bring together engineering, design, and marketing to build
              thoughtful products and experiences.
            </p>
          </div>
          <div className="hero-chime mx-auto w-full max-w-[300px] flex-[0_1_300px] pt-10">
            <WindChime />
          </div>
        </div>
      </section>
      <div className="mx-auto w-full max-w-content px-[clamp(20px,4.4vw,60px)]">
        <HomeWork />
        <HomePlay />
      </div>
    </>
  );
}
