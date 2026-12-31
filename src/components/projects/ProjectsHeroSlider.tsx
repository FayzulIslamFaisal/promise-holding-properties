"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import {
  PROJECT_BANNER_FALLBACK,
  type ProjectHeroSlide,
} from "./projectsData";

interface ProjectsHeroSliderProps {
  slides: ProjectHeroSlide[];
}

const ProjectsHeroSlider = ({ slides }: ProjectsHeroSliderProps) => {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const [failedSrcs, setFailedSrcs] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) {
      setPaused(true);
    }
    const onChange = (e: MediaQueryListEvent) => {
      if (e.matches) setPaused(true);
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const showSlide = useCallback(
    (index: number) => {
      if (slides.length === 0) return;
      setCurrent((index + slides.length) % slides.length);
    },
    [slides.length]
  );

  useEffect(() => {
    if (paused || slides.length <= 1) return;
    const timer = window.setTimeout(() => {
      if (!document.hidden) {
        showSlide(current + 1);
      }
    }, 5000);
    return () => window.clearTimeout(timer);
  }, [current, paused, slides.length, showSlide]);

  const activeSlide = slides[current] || slides[0];
  if (!activeSlide) return null;

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Project categories"
      className="relative min-h-[315px] overflow-hidden rounded-[8px] bg-[#484b41] md:min-h-[395px] lg:min-h-[565px]"
    >
      <div className="absolute inset-0">
        {slides.map((item, idx) => {
          const isActive = idx === current;
          const imgSrc = failedSrcs[item.id] ? PROJECT_BANNER_FALLBACK : item.photo;
          return (
            <div
              key={item.id}
              aria-hidden={!isActive}
              className={[
                "absolute inset-0 transition-opacity duration-800 ease-in-out",
                isActive
                  ? "pointer-events-auto opacity-100"
                  : "pointer-events-none opacity-0",
              ].join(" ")}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={imgSrc}
                alt={
                  item.illustrative
                    ? `${item.categoryLabel} illustrative image`
                    : item.title
                }
                loading={idx === 0 ? "eager" : "lazy"}
                decoding="async"
                onError={() =>
                  setFailedSrcs((prev) =>
                    prev[item.id] ? prev : { ...prev, [item.id]: true }
                  )
                }
                className="h-full w-full object-cover object-center"
              />
            </div>
          );
        })}
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(0deg,rgba(17,25,16,0.9)_0%,rgba(17,25,16,0.48)_21%,transparent_65%)]"
      />

      <div className="absolute right-[19px] bottom-[61px] left-[19px] z-10 text-white md:right-[32px] md:bottom-[69px] md:left-[32px]">
        <span className="mb-[9px] inline-block text-[11px] font-extrabold uppercase tracking-[0.12em] text-[#f5d692] md:text-[12px]">
          {activeSlide.categoryLabel}
          {activeSlide.illustrative ? "  •  Illustrative image" : ""}
        </span>
        <h2 className="m-0 text-[clamp(1.6rem,3vw,2.55rem)] font-bold leading-[1.12] tracking-[-0.035em] text-white">
          {activeSlide.link ? (
            <Link
              href={activeSlide.link}
              className="transition-colors hover:text-[#f5d692]"
            >
              {activeSlide.title}
            </Link>
          ) : (
            activeSlide.title
          )}
        </h2>
        <p className="mt-2 mb-0 text-[13px] text-[#eee] md:text-[14px]">
          {activeSlide.location}
        </p>
      </div>

      <div className="absolute right-[19px] bottom-[17px] left-[19px] z-10 flex items-center gap-2 md:right-[32px] md:bottom-[22px] md:left-[32px]">
        <div
          className="mr-auto flex items-center gap-[7px]"
          aria-label="Select slide"
        >
          {slides.map((item, idx) => {
            const isActive = idx === current;
            return (
              <button
                key={item.id}
                type="button"
                aria-label={`Show ${item.categoryLabel}`}
                aria-pressed={isActive}
                onClick={() => showSlide(idx)}
                className={[
                  "h-[9px] cursor-pointer rounded-[20px] border-0 p-0 transition-all duration-250",
                  isActive ? "w-[30px] bg-[#e0bd79]" : "w-[9px] bg-white/55 hover:bg-white",
                ].join(" ")}
              />
            );
          })}
        </div>

        <button
          type="button"
          aria-label="Previous slide"
          onClick={() => showSlide(current - 1)}
          className="grid h-[32px] w-[32px] cursor-pointer place-items-center rounded-full border border-white/50 bg-[#1c211c]/45 text-[22px] leading-none text-white transition-colors hover:bg-[#bd9e60] hover:text-[#181b15] md:h-[37px] md:w-[37px] md:text-[25px]"
        >
          ‹
        </button>
        <button
          type="button"
          aria-label="Next slide"
          onClick={() => showSlide(current + 1)}
          className="grid h-[32px] w-[32px] cursor-pointer place-items-center rounded-full border border-white/50 bg-[#1c211c]/45 text-[22px] leading-none text-white transition-colors hover:bg-[#bd9e60] hover:text-[#181b15] md:h-[37px] md:w-[37px] md:text-[25px]"
        >
          ›
        </button>
        <button
          type="button"
          aria-label={paused ? "Play slideshow" : "Pause slideshow"}
          onClick={() => setPaused((prev) => !prev)}
          className="grid h-[32px] w-[32px] cursor-pointer place-items-center rounded-full border border-white/50 bg-[#1c211c]/45 text-[12px] leading-none text-white transition-colors hover:bg-[#bd9e60] hover:text-[#181b15] md:h-[37px] md:w-[37px] md:text-[14px]"
        >
          {paused ? "▶" : "Ⅱ"}
        </button>
      </div>
    </div>
  );
};

export default ProjectsHeroSlider;
