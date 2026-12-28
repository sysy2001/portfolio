"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { Clothesline } from "@/components/Clothesline";
import { PlayList } from "@/components/PlayList";
import { projects, type ProjectKind } from "@/content/projects";
import {
  DEFAULT_KIND,
  DEFAULT_VIEW,
  parseKind,
  parseView,
  type KindFilter,
  type PlayView,
} from "@/lib/play";

const KIND_LABELS: Record<KindFilter, string> = {
  all: "all",
  web: "web",
  games: "games",
  physical: "physical",
};

function countFor(kind: KindFilter) {
  if (kind === "all") return projects.length;
  return projects.filter((project) => project.kinds.includes(kind as ProjectKind))
    .length;
}

function LineIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className="h-6 w-6"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
    >
      <rect x="4.5" y="4.5" width="6.2" height="6.2" rx="1" />
      <rect x="13.3" y="4.5" width="6.2" height="6.2" rx="1" />
      <rect x="4.5" y="13.3" width="6.2" height="6.2" rx="1" />
      <rect x="13.3" y="13.3" width="6.2" height="6.2" rx="1" />
    </svg>
  );
}

function ListIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className="h-6 w-6"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
    >
      <path d="M5 7h14" />
      <path d="M5 12h14" />
      <path d="M5 17h14" />
    </svg>
  );
}

function writePlayUrl(kind: KindFilter, view: PlayView) {
  const url = new URL(window.location.href);
  if (kind === DEFAULT_KIND) url.searchParams.delete("kind");
  else url.searchParams.set("kind", kind);
  if (view === DEFAULT_VIEW) url.searchParams.delete("view");
  else url.searchParams.set("view", view);
  window.history.replaceState(null, "", `${url.pathname}${url.search}${url.hash}`);
}

export function PlayBoard() {
  const [kind, setKindState] = useState<KindFilter>(DEFAULT_KIND);
  const [view, setViewState] = useState<PlayView>(DEFAULT_VIEW);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const nextKind = parseKind(params.get("kind"));
    const nextView = parseView(params.get("view"));
    if (nextKind === DEFAULT_KIND && nextView === DEFAULT_VIEW) return;
    const frame = requestAnimationFrame(() => {
      setKindState(nextKind);
      setViewState(nextView);
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  const setKind = useCallback(
    (next: KindFilter) => {
      setKindState(next);
      writePlayUrl(next, view);
    },
    [view],
  );

  const setView = useCallback(
    (next: PlayView) => {
      setViewState(next);
      writePlayUrl(kind, next);
    },
    [kind],
  );

  const visible = useMemo(() => {
    return projects
      .map((project, index) => ({ project, index }))
      .filter(
        ({ project }) => kind === "all" || project.kinds.includes(kind as ProjectKind),
      );
  }, [kind]);

  return (
    <>
      <section className="flex flex-col gap-y-5 pt-6 pb-6 md:gap-y-7 md:pt-16 md:pb-10">
        <div className="min-w-0">
          <h1 className="sr-only md:not-sr-only md:m-0 md:text-[clamp(48px,6vw,80px)] md:leading-none md:font-medium md:tracking-[-0.03em]">
            playground
          </h1>
          <p className="mt-0 mb-0 max-w-[26em] text-[23px] leading-[1.4] md:mt-4">
            Games, sites and objects I made to see what would happen. Hung out to
            dry, newest first.
          </p>
        </div>
        <div className="flex w-full flex-col items-start gap-2">
          <div
            role="group"
            aria-label="Filter projects"
            className="flex w-[calc(100%+2*clamp(20px,4.4vw,60px))] max-w-none -mx-[clamp(20px,4.4vw,60px)] flex-nowrap gap-1 overflow-x-auto px-[clamp(20px,4.4vw,60px)] [scrollbar-width:none] md:mx-0 md:w-full md:gap-2 md:px-0 [&::-webkit-scrollbar]:hidden"
          >
            {(Object.keys(KIND_LABELS) as KindFilter[]).map((value) => {
              const pressed = kind === value;
              return (
                <button
                  key={value}
                  type="button"
                  aria-pressed={pressed}
                  onClick={() => setKind(value)}
                  className={`min-h-11 shrink-0 cursor-pointer rounded-[12px] border-0 px-2 py-1 font-[inherit] text-[17px] hover:text-link-hover focus-visible:text-link-hover md:px-6 ${
                    pressed
                      ? "bg-ink text-cream hover:text-cream focus-visible:text-cream"
                      : "bg-glass-soft text-ink"
                  }`}
                >
                  {`(${KIND_LABELS[value]} ${countFor(value)})`}
                </button>
              );
            })}
          </div>
          <div role="group" aria-label="View" className="flex w-full justify-end gap-1">
            {(
              [
                ["line", "on the line", LineIcon],
                ["list", "as a list", ListIcon],
              ] as const
            ).map(([value, label, Icon]) => {
              const pressed = view === value;
              return (
                <button
                  key={value}
                  type="button"
                  aria-label={label}
                  aria-pressed={pressed}
                  onClick={() => setView(value)}
                  className={`relative inline-flex min-h-11 min-w-11 cursor-pointer items-center justify-center border-0 bg-transparent px-1 py-1.5 hover:text-link-hover focus-visible:text-link-hover ${
                    pressed ? "text-ink" : "text-thread"
                  }`}
                >
                  <Icon />
                  {pressed ? (
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute bottom-0 left-1/2 flex -translate-x-1/2 gap-[5px]"
                    >
                      <span className="h-[5px] w-[5px] rounded-full bg-[#92CAA0]" />
                      <span className="h-[5px] w-[5px] rounded-full bg-[#92CAA0]" />
                      <span className="h-[5px] w-[5px] rounded-full bg-[#92CAA0]" />
                    </span>
                  ) : null}
                </button>
              );
            })}
          </div>
        </div>
      </section>
      {view === "line" ? (
        <Clothesline items={visible} />
      ) : (
        <PlayList projects={visible.map(({ project }) => project)} />
      )}
    </>
  );
}
