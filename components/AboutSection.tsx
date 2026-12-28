import { SitePicture } from "@/components/SitePicture";
import { about } from "@/content/about";

export function AboutSection() {
  return (
    <section className="flex flex-wrap items-start gap-x-[52px] gap-y-10 pt-6 pb-28 md:gap-y-14 md:pt-16">
      <h1 className="sr-only md:not-sr-only md:m-0 md:w-full md:text-[clamp(48px,6vw,80px)] md:leading-none md:font-medium md:tracking-[-0.03em]">
        about
      </h1>
      {about.photo ? (
        <div className="relative box-border flex-[0_0_270px] rotate-[-2.5deg] bg-paper px-3.5 pt-3.5 pb-11 shadow-photo">
          <span
            aria-hidden="true"
            className="absolute top-[-18px] left-[calc(50%-7px)] z-[1] h-[38px] w-3.5 rounded-[5px] bg-pink shadow-[0_2px_4px_rgba(84,70,60,.25)]"
          />
          <SitePicture
            src={about.photo.src}
            alt={about.photo.alt}
            className="aspect-[4/5] w-full object-cover"
            sizes="270px"
            loading="eager"
          />
        </div>
      ) : null}
      <div className="flex min-w-0 max-w-[640px] flex-[1_1_300px] flex-col gap-4 md:gap-6">
        {about.paragraphs.map((paragraph) => (
          <p
            key={paragraph}
            className="m-0 text-[24px] leading-[1.4] text-pretty"
          >
            {paragraph}
          </p>
        ))}
      </div>
    </section>
  );
}
