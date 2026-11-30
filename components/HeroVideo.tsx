"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "@/lib/use-reduced-motion";

export default function HeroVideo({
  src = "/images/ssp/headervideo/header.mp4",
  poster = "/images/ssp/headervideo/poster.jpg",
  preload = "metadata",
}: {
  src?: string;
  poster?: string;
  preload?: "none" | "metadata";
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const reducedMotion = useReducedMotion();
  const [paused, setPaused] = useState<boolean | null>(null);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);
  const isPaused = paused ?? reducedMotion;
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (isPaused) video.pause();
    else void video.play().catch(() => setPaused(true));
  }, [isPaused]);
  return (
    <>
      <div
        aria-hidden="true"
        className="ssp-hero-video pointer-events-none absolute inset-0 select-none bg-cover bg-center"
        style={{ backgroundImage: `url("${poster}")` }}
      >
        {!failed && (
          <video
            ref={videoRef}
            src={src}
            muted
            loop
            playsInline
            preload={preload}
            poster={poster}
            className={`h-full w-full object-cover ${playing ? "opacity-100" : "opacity-0"}`}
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
        <button type="button" onClick={() => setPaused(!isPaused)} className="absolute bottom-4 right-4 z-20 min-h-11 rounded-full border border-paper/30 bg-forestdeep/95 px-4 py-2 text-sm text-paper sm:bottom-6 sm:right-6">{isPaused ? "Play background video" : "Pause background video"}</button>
      )}
    </>
  );
}
