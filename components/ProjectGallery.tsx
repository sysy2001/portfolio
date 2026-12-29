"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";
import { ProjectMedia } from "@/components/ProjectMedia";
import type { ProjectMedia as ProjectMediaItem } from "@/content/play";

function GalleryArrow({ direction }: { direction: "left" | "right" }) {
  return (
    <svg
      viewBox="0 0 16 24"
      width="16"
      height="24"
      aria-hidden="true"
      fill="none"
    >
      {direction === "left" ? (
        <path
          d="M12 3 4 12l8 9"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="butt"
          strokeLinejoin="miter"
        />
      ) : (
        <path
          d="M4 3l8 9-8 9"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="butt"
          strokeLinejoin="miter"
        />
      )}
    </svg>
  );
}

export function ProjectGallery({ items }: { items: ProjectMediaItem[] }) {
  const galleryRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const jumping = useRef(false);
  const drag = useRef({
    active: false,
    pointerId: -1,
    startX: 0,
    startY: 0,
    startScroll: 0,
    axis: null as null | "x" | "y",
  });
  const [index, setIndex] = useState(0);
  const [perView, setPerView] = useState(items.length);
  const maxIndex = Math.max(0, items.length - perView);
  const currentIndex = Math.min(index, maxIndex);
  const canScroll = items.length > perView;

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const measure = () => {
      const slide = track.querySelector<HTMLElement>(".project-gallery-slide");
      if (!slide) return;
      const gap = Number.parseFloat(getComputedStyle(track).columnGap || "0");
      const visible = Math.max(
        1,
        Math.round((track.clientWidth + gap) / (slide.offsetWidth + gap)),
      );
      setPerView(visible);
    };

    const frame = window.requestAnimationFrame(measure);
    const observer = new ResizeObserver(measure);
    observer.observe(track);
    return () => {
      window.cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, [items.length]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track || !canScroll || drag.current.active) return;
    const slide = track.querySelector<HTMLElement>(".project-gallery-slide");
    if (!slide) return;
    const gap = Number.parseFloat(getComputedStyle(track).columnGap || "0");
    const target = currentIndex * (slide.offsetWidth + gap);
    if (Math.abs(track.scrollLeft - target) < 1) {
      jumping.current = false;
      return;
    }
    jumping.current = true;
    track.scrollTo({
      left: target,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
    });
    const done = window.setTimeout(() => {
      jumping.current = false;
    }, 1000);
    return () => window.clearTimeout(done);
  }, [canScroll, currentIndex, perView]);

  useEffect(() => {
    const gallery = galleryRef.current;
    const track = trackRef.current;
    if (!gallery || !track || !canScroll) return;

    const placeArrows = () => {
      const slides = [
        ...track.querySelectorAll<HTMLElement>(".project-gallery-slide"),
      ];
      const visible = slides[currentIndex] ?? slides[0];
      const media = visible?.querySelector("img, video");
      if (!media) return;
      const galleryBox = gallery.getBoundingClientRect();
      const mediaBox = media.getBoundingClientRect();
      const top = mediaBox.top - galleryBox.top + mediaBox.height / 2;
      gallery.style.setProperty("--gallery-arrow-top", `${top}px`);
    };

    const frame = window.requestAnimationFrame(placeArrows);
    const observer = new ResizeObserver(placeArrows);
    observer.observe(gallery);
    observer.observe(track);
    return () => {
      window.cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, [canScroll, currentIndex, perView]);

  function syncIndexFromScroll() {
    if (drag.current.active || jumping.current) return;
    const track = trackRef.current;
    const slide = track?.querySelector<HTMLElement>(".project-gallery-slide");
    if (!track || !slide) return;
    const gap = Number.parseFloat(getComputedStyle(track).columnGap || "0");
    const next = Math.round(track.scrollLeft / (slide.offsetWidth + gap));
    setIndex(Math.max(0, Math.min(maxIndex, next)));
  }

  function onPointerDown(event: PointerEvent<HTMLDivElement>) {
    if (!canScroll) return;
    if (event.pointerType === "mouse" && event.button !== 0) return;
    const track = trackRef.current;
    if (!track) return;
    drag.current = {
      active: true,
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      startScroll: track.scrollLeft,
      axis: event.pointerType === "mouse" ? "x" : null,
    };
    if (event.pointerType === "mouse") {
      event.preventDefault();
      try {
        track.setPointerCapture(event.pointerId);
      } catch {
        // Synthetic or already-released pointers cannot be captured.
      }
    }
  }

  function onPointerMove(event: PointerEvent<HTMLDivElement>) {
    const state = drag.current;
    if (!state.active || event.pointerId !== state.pointerId) return;
    const track = trackRef.current;
    if (!track) return;
    const dx = event.clientX - state.startX;
    const dy = event.clientY - state.startY;
    if (!state.axis) {
      if (Math.abs(dx) < 8 && Math.abs(dy) < 8) return;
      state.axis = Math.abs(dx) > Math.abs(dy) ? "x" : "y";
      if (state.axis === "x") {
        try {
          track.setPointerCapture(event.pointerId);
        } catch {
          // Synthetic or already-released pointers cannot be captured.
        }
      }
    }
    if (state.axis !== "x") return;
    event.preventDefault();
    jumping.current = false;
    track.scrollLeft = state.startScroll - dx;
  }

  function onPointerUp(event: PointerEvent<HTMLDivElement>) {
    const state = drag.current;
    if (!state.active || event.pointerId !== state.pointerId) return;
    const swiped = state.axis === "x";
    drag.current.active = false;
    drag.current.axis = null;
    if (swiped) syncIndexFromScroll();
  }

  return (
    <div
      ref={galleryRef}
      className="project-gallery"
      aria-roledescription="carousel"
      aria-label="Project pictures"
    >
      {canScroll ? (
        <button
          type="button"
          className="project-gallery-arrow project-gallery-arrow-left"
          aria-label="Previous picture"
          onClick={() =>
            setIndex((current) => (current <= 0 ? maxIndex : current - 1))
          }
        >
          <GalleryArrow direction="left" />
        </button>
      ) : null}
      <div
        ref={trackRef}
        className="project-gallery-track"
        tabIndex={canScroll ? 0 : undefined}
        onScroll={syncIndexFromScroll}
        onScrollEnd={() => {
          jumping.current = false;
          syncIndexFromScroll();
        }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        onKeyDown={(event) => {
          if (!canScroll) return;
          if (event.key === "ArrowRight") {
            event.preventDefault();
            setIndex((current) => (current >= maxIndex ? 0 : current + 1));
          }
          if (event.key === "ArrowLeft") {
            event.preventDefault();
            setIndex((current) => (current <= 0 ? maxIndex : current - 1));
          }
        }}
      >
        {items.map((item, itemIndex) => (
          <div className="project-gallery-slide" key={itemIndex}>
            <ProjectMedia media={item} />
          </div>
        ))}
      </div>
      {canScroll ? (
        <button
          type="button"
          className="project-gallery-arrow project-gallery-arrow-right"
          aria-label="Next picture"
          onClick={() =>
            setIndex((current) => (current >= maxIndex ? 0 : current + 1))
          }
        >
          <GalleryArrow direction="right" />
        </button>
      ) : null}
    </div>
  );
}
