"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import type { HeroSlideItem } from "./servicesData";

interface ServicesHeroSliderProps {
  slides: HeroSlideItem[];
}

const ServicesHeroSlider = ({ slides }: ServicesHeroSliderProps) => {
  const [current, setCurrent] = useState(0);
  const [userPaused, setUserPaused] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [focused, setFocused] = useState(false);
  const [announcedLabel, setAnnouncedLabel] = useState("");
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) {
      setUserPaused(true);
    }
    const handleChange = (e: MediaQueryListEvent) => {
      if (e.matches) {
        setUserPaused(true);
      }
    };
    mq.addEventListener("change", handleChange);
    return () => mq.removeEventListener("change", handleChange);
  }, []);

  const showSlide = useCallback(
    (index: number, announce: boolean) => {
      const nextIndex = (index + slides.length) % slides.length;
      setCurrent(nextIndex);
      if (announce) {
        setAnnouncedLabel(
          `${nextIndex + 1} of ${slides.length}: ${slides[nextIndex].title}`
        );
      }
    },
    [slides]
  );

  useEffect(() => {
    if (userPaused || hovering || focused) return;
    const timer = window.setTimeout(() => {
      if (!document.hidden) {
        showSlide(current + 1, false);
      }
    }, 5000);
    return () => window.clearTimeout(timer);
  }, [current, userPaused, hovering, focused, showSlide]);

  return (
    <div
      ref={containerRef}
      role="region"
      aria-roledescription="carousel"
      aria-label="Real estate development portfolio"
      onPointerEnter={(e) => {
        if (e.pointerType !== "touch") setHovering(true);
      }}
      onPointerLeave={() => setHovering(false)}
      onFocus={() => setFocused(true)}
      onBlur={(e) => {
        if (!containerRef.current?.contains(e.relatedTarget as Node | null)) {
          setFocused(false);
        }
      }}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
          e.preventDefault();
          showSlide(current + (e.key === "ArrowRight" ? 1 : -1), true);
        }
      }}
      className="relative h-[375px] min-w-0 overflow-hidden rounded-[8px] bg-[#343b32] shadow-[0_20px_50px_rgba(0,0,0,0.2)] isolate max-[360px]:h-[325px] md:h-[410px] lg:h-[520px] max-[1100px]:lg:h-[465px]"
    >
      <div className="absolute inset-0" aria-live="off">
        {slides.map((slide, idx) => {
          const isActive = idx === current;
          return (
            <div
              key={slide.id}
              role="group"
              aria-roledescription="slide"
              aria-label={`${idx + 1} of ${slides.length}: ${slide.title}`}
              aria-hidden={!isActive}
              className={[
                "absolute inset-0 overflow-hidden transition-[opacity,visibility] duration-700 ease-in-out",
                isActive
                  ? "visible z-[1] opacity-100 pointer-events-auto"
                  : "invisible opacity-0 pointer-events-none",
              ].join(" ")}
            >
              <Image
                src={slide.image}
                alt={slide.alt}
                fill
                unoptimized
                priority={idx === 0}
                className={`object-cover ${slide.objectPositionClass}`}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 top-[48%] z-[1] bg-[linear-gradient(transparent,rgba(0,0,0,0.86))]"
              />
              <div className="absolute right-[17px] bottom-[60px] left-[17px] z-[2] flex flex-col gap-[5px] text-white md:bottom-[64px] lg:right-[25px] lg:bottom-[70px] lg:left-[25px]">
                <strong className="text-[22px] leading-[1.15] tracking-[-0.02em] [text-shadow:0_2px_10px_rgba(0,0,0,0.53)] md:text-[clamp(21px,2.2vw,30px)]">
                  {slide.title}
                </strong>
                {slide.badgeNote && (
                  <span className="text-[13px] text-[#e0d7c7]">
                    {slide.badgeNote}
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <div className="absolute right-[17px] bottom-[14px] left-[17px] z-[3] flex items-center justify-between gap-[15px] lg:right-[25px] lg:bottom-[17px] lg:left-[25px]">
        <div className="flex items-center gap-[6px]" role="group" aria-label="Select development category">
          {slides.map((slide, idx) => {
            const isCurrent = idx === current;
            return (
              <button
                key={slide.id}
                type="button"
                aria-label={`Show ${slide.title}`}
                aria-current={isCurrent ? "true" : undefined}
                onClick={() => showSlide(idx, true)}
                className="group grid h-[28px] w-[29px] cursor-pointer place-items-center border-0 bg-transparent p-0 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#d9b96e]"
              >
                <span
                  aria-hidden="true"
                  className={[
                    "block h-[4px] rounded-[8px] transition-all duration-200",
                    isCurrent
                      ? "w-[25px] bg-[#d7ba73]"
                      : "w-[20px] bg-white/45 group-hover:bg-white",
                  ].join(" ")}
                />
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => setUserPaused((p) => !p)}
          aria-label={userPaused ? "Play slideshow" : "Pause slideshow"}
          className="min-w-[61px] cursor-pointer rounded-[5px] border border-white/60 bg-[#161713]/45 px-3 py-[7px] text-[13px] leading-[1.3] text-white transition-colors hover:bg-white/15 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#d9b96e]"
        >
          {userPaused ? "Play" : "Pause"}
        </button>
      </div>

      <p className="sr-only" aria-live="polite">
        {announcedLabel}
      </p>
    </div>
  );
};

export default ServicesHeroSlider;
