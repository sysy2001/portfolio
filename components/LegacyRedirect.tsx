"use client";

import Link from "next/link";
import { useEffect } from "react";

export function LegacyRedirect({
  to,
  label,
}: {
  to: string;
  label: string;
}) {
  useEffect(() => {
    window.location.replace(`${to}${window.location.search}${window.location.hash}`);
  }, [to]);

  return (
    <div className="mx-auto flex w-full max-w-content flex-col gap-6 px-[clamp(20px,4.4vw,60px)] py-16">
      <meta httpEquiv="refresh" content={`0;url=${to}`} />
      <h1 className="m-0 text-[clamp(48px,6vw,80px)] leading-none font-medium tracking-[-0.03em]">
        This page moved.
      </h1>
      <p className="m-0 max-w-[36em] text-[23px] leading-[1.4]">
        Continue to{" "}
        <Link href={to} className="underline underline-offset-[5px]">
          {label}
        </Link>
        .
      </p>
    </div>
  );
}
