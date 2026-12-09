"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "@/lib/use-reduced-motion";

export default function HeroVideo({
  src = "/images/ssp/headervideo/header.mp4",
  poster = "/images/ssp/headervideo/poster.jpg",
  preload = "metadata",
  deferOnMobile = false,
  controlClassName = "absolute bottom-4 right-4 z-20 min-h-11 rounded-full border border-paper/30 bg-forestdeep/95 px-4 py-2 text-sm text-paper sm:bottom-6 sm:right-6",
}: {
  src?: string;
  poster?: string;
  preload?: "none" | "metadata";
  deferOnMobile?: boolean;
  controlClassName?: string;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const reducedMotion = useReducedMotion();
  const [paused, setPaused] = useState<boolean | null>(null);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);
  const [deferAutoplay, setDeferAutoplay] = useState(deferOnMobile);
  useEffect(() => {
    if (!deferOnMobile) return;
    const mobile = window.matchMedia("(max-width: 767px), (pointer: coarse)");
    const connection = (navigator as Navigator & { connection?: EventTarget & { saveData?: boolean } }).connection;
    const update = () => setDeferAutoplay(mobile.matches || Boolean(connection?.saveData));
    update();
    mobile.addEventListener("change", update);
    connection?.addEventListener("change", update);
    return () => {
      mobile.removeEventListener("change", update);
      connection?.removeEventListener("change", update);
    };
  }, [deferOnMobile]);

  const isPaused = paused ?? (reducedMotion || deferAutoplay);
  const [hasRequestedVideo, setHasRequestedVideo] = useState(false);
  useEffect(() => {
    if (isPaused || hasRequestedVideo) return;
    if (!deferOnMobile || paused === false) {
      setHasRequestedVideo(true);
      return;
    }

    let timer: number | undefined;
    const schedule = () => {
      timer = window.setTimeout(() => setHasRequestedVideo(true), 800);
    };
    if (document.readyState === "complete") schedule();
    else window.addEventListener("load", schedule, { once: true });

    return () => {
      window.removeEventListener("load", schedule);
      window.clearTimeout(timer);
    };
  }, [deferOnMobile, hasRequestedVideo, isPaused, paused]);
  const loadVideo = !deferOnMobile || hasRequestedVideo;
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (isPaused) video.pause();
    else void video.play().catch((error: DOMException) => {
      if (error.name !== "AbortError") setPaused(true);
    });
  }, [isPaused, loadVideo]);
  return (
    <>
      <div
        aria-hidden="true"
        className="ssp-hero-video pointer-events-none absolute inset-0 select-none bg-cover bg-center"
        style={!deferOnMobile ? { backgroundImage: `url("${poster}")` } : undefined}
      >
        {deferOnMobile && <Image src={poster} alt="" fill sizes="100vw" priority className="object-cover" />}
        {!failed && loadVideo && (
          <video
            ref={videoRef}
            src={src}
            muted
            loop
            playsInline
            preload={preload}
            poster={deferOnMobile ? undefined : poster}
            className={`relative h-full w-full object-cover ${playing ? "opacity-100" : "opacity-0"}`}
            tabIndex={-1}
            disablePictureInPicture
            disableRemotePlayback
            onPlaying={() => setPlaying(true)}
            onWaiting={() => setPlaying(false)}
            onError={() => setFailed(true)}
          />
        )}
      </div>
      {!failed && (
        <button type="button" onClick={() => setPaused(!isPaused)} className={controlClassName}>{isPaused ? "Play background video" : "Pause background video"}</button>
      )}
    </>
  );
}
