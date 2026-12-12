"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import hero640 from "@/public/images/activities/senior-capstone-1-hero-640.webp";
import hero1280 from "@/public/images/activities/senior-capstone-1-hero-1280.webp";
import hero1600 from "@/public/images/activities/senior-capstone-1-hero-1600.webp";
import { seniorCapstone, residentialPlanning, downtownArchitecture, junctionStemNight } from "@/lib/academy-photos";
import { useReducedMotion } from "@/lib/use-reduced-motion";

const slides = [
  seniorCapstone.photos[0],
  { src: "/images/homepage/IMG_3809.jpg", alt: "GEA students collaborating around laptops at a classroom table" },
  residentialPlanning.photos[0],
  downtownArchitecture.photos[0],
  junctionStemNight.photos[0],
  { src: "/images/homepage/IMG_3673.jpg", alt: "GEA students presenting in a school auditorium" },
  seniorCapstone.photos[6],
];

export default function HomeHeroCarousel({ className = "" }: { className?: string }) {
  const [active, setActive] = useState(0);
  const [requested, setRequested] = useState(0);
  const [previous, setPrevious] = useState<number | null>(null);
  const [initialReady, setInitialReady] = useState(false);
  const [paused, setPaused] = useState<boolean | null>(null);
  const reducedMotion = useReducedMotion();
  const isPaused = paused ?? reducedMotion;
  const total = slides.length;
  useEffect(() => {
    if (isPaused || !initialReady || requested !== active) return;
    const advance = () => {
      if (!document.hidden) setRequested((active + 1) % total);
    };
    const timer = window.setInterval(advance, 6500);
    return () => window.clearInterval(timer);
  }, [active, initialReady, isPaused, requested, total]);

  const visible = new Set([previous, active, requested]);
  useEffect(() => {
    if (requested !== previous || requested === active) return;
    setPrevious(active);
    setActive(requested);
  }, [active, previous, requested]);

  function imageReady(index: number) {
    if (index === 0) setInitialReady(true);
    if (index !== requested || index === active) return;
    setPrevious(active);
    setActive(index);
  }
  const controls = "inline-flex h-11 min-w-11 items-center justify-center rounded-full text-paper transition hover:bg-white/15";
  function changeSlide(direction: number) {
    setPaused(true);
    setRequested(index => (index + direction + total) % total);
  }
  return (
    <div className={`absolute inset-0 z-0 h-full w-full ${className}`} role="region" aria-roledescription="carousel" aria-label="GEA photographs">
      <div className="absolute inset-0 overflow-hidden">
        {Array.from(visible, index => {
          if (index === null) return null;
          const slide = slides[index];
          const className = `object-cover object-center transition-opacity duration-700 motion-reduce:transition-none ${active === index ? "opacity-100" : "opacity-0"}`;
          if (index === 0) {
            return (
              // The first slide has responsive WebP sizes built ahead of time.
              // eslint-disable-next-line @next/next/no-img-element
              <img
                key={slide.src}
                src={hero1280.src}
                srcSet={`${hero640.src} 640w, ${hero1280.src} 1280w, ${hero1600.src} 1600w`}
                alt={slide.alt}
                sizes="100vw"
                fetchPriority={initialReady ? "auto" : "high"}
                className={`absolute inset-0 h-full w-full ${className}`}
                aria-hidden={active !== index}
                onLoad={() => imageReady(index)}
              />
            );
          }
          return (
            <Image
              key={slide.src}
              src={slide.src}
              alt={slide.alt}
              fill
              loading="eager"
              sizes="100vw"
              className={className}
              aria-hidden={active !== index}
              onLoad={() => imageReady(index)}
            />
          );
        })}
      </div>
      <div aria-hidden="true" className="absolute inset-0 z-10 bg-gradient-to-r from-[#0B2418]/95 via-[#0B2418]/65 to-[#0B2418]/10" />
      <div aria-hidden="true" className="absolute inset-0 z-10 bg-gradient-to-t from-[#0B2418]/70 via-transparent to-black/20" />
      <div className="absolute bottom-4 right-4 z-20 flex items-center gap-1 rounded-full border border-white/25 bg-forestdeep/95 p-1 text-paper sm:bottom-6 sm:right-6" onFocusCapture={event => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(true);
      }}>
        <button type="button" onClick={() => changeSlide(-1)} className={controls} aria-label="Previous photo">←</button>
        <span className="min-w-12 text-center text-xs tabular-nums" aria-hidden="true">{active + 1} / {total}</span>
        <button type="button" onClick={() => changeSlide(1)} className={controls} aria-label="Next photo">→</button>
        <button type="button" onClick={() => setPaused(!isPaused)} className={`${controls} px-3 text-xs`} aria-label={isPaused ? "Play photo slideshow" : "Pause photo slideshow"}>{isPaused ? "Play" : "Pause"}</button>
      </div>
      <p className="sr-only" aria-live={isPaused ? "polite" : "off"} aria-atomic="true">Photo {active + 1} of {total}: {slides[active].alt}</p>
    </div>
  );
}
