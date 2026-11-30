"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState, type CSSProperties } from "react";
import ChristmasFlyby from "./ChristmasFlyby";
import styles from "./seasonal-appearance.module.css";


const standardLogo = "/images/gea-workspace-logo.png";
const christmasLogo = "/images/branding/gea-christmas-navbar.webp";

const publicRoutes = new Set([
  "/", "/applications", "/curriculum", "/community", "/leadership", "/qa", "/contact",
  "/students/resources", "/privacy", "/macncheese", "/ssp", "/volunteer",
]);

export function useChristmasTheme() {
  const pathname = usePathname();
  return publicRoutes.has(pathname) || /^\/community\/[a-z0-9]+(?:-[a-z0-9]+)*$/.test(pathname);
}

export function ChristmasEffects() {
  const active = useChristmasTheme();
  const pathname = usePathname();
  if (!active) return null;

  return <>
    {pathname === "/" && <div className={styles.greetingPosition}>
      <ChristmasFlyby />
      <p className={styles.greeting}>Happy holidays from Green Engineering Academy!</p>
    </div>}
    <Snowfall />
  </>;
}

export function SeasonalLogo({ festive, size = 40, className = "h-full w-full object-contain" }: {
  festive: boolean; size?: number; className?: string;
}) {
  const [failed, setFailed] = useState(false);
  return <Image
    src={festive && !failed ? christmasLogo : standardLogo}
    alt=""
    width={size}
    height={size}
    unoptimized
    className={className}
    onError={() => { if (festive) setFailed(true); }}
  />;
}

export function SeasonalTrim({ garland, lights }: { garland: boolean; lights: boolean }) {
  if (!garland && !lights) return null;
  return (
    <div aria-hidden="true" className={styles.trim} data-garland={garland} data-lights={lights} />
  );
}

const flakes = Array.from({ length: 42 }, (_, index) => {
  const n = (factor: number, modulus: number) => ((index + 1) * factor) % modulus;
  return {
    "--x": `${n(61, 101)}%`,
    "--duration": `${8 + n(17, 83) / 10}s`,
    "--delay": `-${n(49, 159) / 10}s`,
    "--size": `${2 + n(29, 41) / 10}px`,
    "--drift": `${n(37, 84) - 42}px`,
    "--alpha": (38 + n(19, 45)) / 100,
  } as CSSProperties;
});

function Snowfall() {
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    const update = () => setPaused(document.hidden);
    update();
    document.addEventListener("visibilitychange", update);
    return () => document.removeEventListener("visibilitychange", update);
  }, []);
  return <div className={styles.snow} aria-hidden="true" data-paused={paused} data-seasonal-snow>
    {flakes.map((style, index) => <i key={index} style={style} />)}
  </div>;
}
