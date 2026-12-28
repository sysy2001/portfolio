import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Nothing hanging here. · Sangyu Chen",
  description: "Nothing hanging here.",
  path: "/404/",
  image: "/og/not-found.png",
});

export default function NotFound() {
  return (
    <div className="mx-auto flex w-full max-w-content flex-col gap-6 px-[clamp(20px,4.4vw,60px)] py-16">
      <h1 className="m-0 text-[clamp(48px,6vw,80px)] leading-none font-medium tracking-[-0.03em]">
        Nothing hanging here.
      </h1>
      <p className="m-0 flex flex-wrap gap-5">
        <Link href="/" className="inline-flex min-h-11 items-center">
          Home
        </Link>
        <Link href="/playground/" className="inline-flex min-h-11 items-center">
          Playground
        </Link>
      </p>
    </div>
  );
}
