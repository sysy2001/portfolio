import { BeadString } from "@/components/BeadString";

export function SiteFooter() {
  return (
    <footer className="flex flex-col items-center gap-5 overflow-x-clip bg-glass px-5 pt-14 text-center">
      <p className="m-0 text-[clamp(56px,9vw,124px)] leading-none font-medium tracking-[-0.03em] text-ink">
        (say hi)
      </p>
      <div className="flex gap-7">
        <a
          href="mailto:sangyuc2001@gmail.com"
          className="inline-flex min-h-11 items-center py-2.5 text-ink"
        >
          Email
        </a>
        <a
          href="https://www.linkedin.com/in/sangyu-chen/"
          className="inline-flex min-h-11 items-center py-2.5 text-ink"
        >
          LinkedIn
        </a>
        <a
          href="https://github.com/sysy2001"
          className="inline-flex min-h-11 items-center py-2.5 text-ink"
        >
          GitHub
        </a>
      </div>
      <BeadString />
    </footer>
  );
}
