"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { GEA_DONATION_URL } from "@/lib/donations";

const countdownSeconds = 20;

export default function DonationActions() {
  const [remaining, setRemaining] = useState<number | null>(null);
  const [staying, setStaying] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => {
    setRemaining(countdownSeconds);
    const deadline = Date.now() + countdownSeconds * 1000;
    const interval = window.setInterval(() => {
      const seconds = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
      setRemaining(seconds);
      if (seconds === 0) {
        window.clearInterval(interval);
        window.location.replace(GEA_DONATION_URL);
      }
    }, 100);
    timer.current = interval;
    return () => window.clearInterval(interval);
  }, []);

  function stopCountdown() {
    window.clearInterval(timer.current);
    setStaying(true);
  }

  return (
    <>
      <div className="mx-auto mt-8 flex w-full max-w-xs flex-col gap-3">
        <a
          href={GEA_DONATION_URL}
          onClick={stopCountdown}
          className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-gold px-5 py-3 font-semibold text-forestdeep transition-colors hover:bg-goldlight focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forest"
        >
          Continue to donation page <span aria-hidden="true">↗</span>
        </a>
        <Link
          href="/"
          onClick={stopCountdown}
          className="inline-flex min-h-12 items-center justify-center rounded-full border border-forest/40 px-5 py-3 font-semibold text-forestdeep transition-colors hover:bg-forest/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forest"
        >
          Visit the GEA homepage
        </Link>
      </div>
      {remaining !== null && <div className="mt-5 text-sm text-graphite/85">
        {staying ? (
          <p role="status">Automatic redirect canceled.</p>
        ) : (
          <p role="timer">Opening the donation page in <strong className="tabular-nums">{remaining}</strong> {remaining === 1 ? "second" : "seconds"}.</p>
        )}
        <button
          type="button"
          onClick={stopCountdown}
          aria-disabled={staying}
          className="rounded px-2 font-medium text-forest underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-forest aria-disabled:no-underline"
        >
          Stay on this page
        </button>
      </div>}
    </>
  );
}
