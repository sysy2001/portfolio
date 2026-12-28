"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "(home)", match: "/", dots: "var(--color-pink)" },
  { href: "/work/", label: "(work)", match: "/work", dots: "#8FC3D8" },
  { href: "/playground/", label: "(playground)", match: "/playground", dots: "#92CAA0" },
  { href: "/about/", label: "(about)", match: "/about", dots: "var(--color-pink)" },
] as const;

function isCurrent(pathname: string, match: string) {
  if (match === "/") return pathname === "/" || pathname === "";
  return pathname === match || pathname === `${match}/` || pathname.startsWith(`${match}/`);
}

function CurrentDots({ color }: { color: string }) {
  return (
    <span
      aria-hidden="true"
      className="pointer-events-none absolute bottom-0 left-1/2 flex -translate-x-1/2 gap-[5px]"
    >
      <span className="h-[5px] w-[5px] rounded-full" style={{ background: color }} />
      <span className="h-[5px] w-[5px] rounded-full" style={{ background: color }} />
      <span className="h-[5px] w-[5px] rounded-full" style={{ background: color }} />
    </span>
  );
}

export function SiteHeader() {
  const pathname = usePathname() ?? "/";

  return (
    <header className="sticky top-0 z-[5] bg-cream">
      <div className="mx-auto flex max-w-content flex-col items-stretch px-[clamp(20px,4.4vw,60px)] pt-1 pb-2 md:flex-row md:flex-nowrap md:items-center md:justify-between md:gap-x-6 md:py-2">
        <Link
          href="/"
          className="inline-flex min-h-11 items-center whitespace-nowrap text-[22px] font-medium no-underline"
        >
          SANGYU CHEN
        </Link>
        <nav
          aria-label="Primary"
          className="flex flex-nowrap justify-end gap-x-2 min-[360px]:gap-x-3 min-[390px]:gap-x-5 md:ml-auto"
        >
          {links.map((link) => {
            const current = isCurrent(pathname, link.match);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={current ? "page" : undefined}
                className={`relative inline-flex min-h-11 items-center no-underline max-[359px]:text-[17px] ${
                  current ? "font-medium" : ""
                }`}
              >
                {link.label}
                {current ? <CurrentDots color={link.dots} /> : null}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
