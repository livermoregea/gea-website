"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import styles from "./seasonal-appearance.module.css";

const firstPassDelay = 2_200;
const nextPassDelay = () => 60_000 + Math.random() * 35_000;

export default function ChristmasFlyby() {
  const reducedMotion = useReducedMotion();
  const lane = useRef<HTMLDivElement>(null);
  const [flying, setFlying] = useState(false);

  useEffect(() => {
    if (reducedMotion) {
      setFlying(false);
      return;
    }

    let timer: number | undefined;
    let hasFlown = false;

    function schedule(delay: number) {
      timer = window.setTimeout(() => {
        const bounds = lane.current?.getBoundingClientRect();
        if (!document.hidden && bounds && bounds.bottom > 0 && bounds.top < window.innerHeight) {
          hasFlown = true;
          setFlying(true);
        }
        schedule(nextPassDelay());
      }, delay);
    }

    function updateVisibility() {
      window.clearTimeout(timer);
      if (document.hidden) {
        setFlying(false);
      } else {
        schedule(hasFlown ? nextPassDelay() : firstPassDelay);
      }
    }

    updateVisibility();
    document.addEventListener("visibilitychange", updateVisibility);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("visibilitychange", updateVisibility);
    };
  }, [reducedMotion]);

  return (
    <div ref={lane} className={styles.flybyLane} aria-hidden="true">
      {flying && !reducedMotion && (
        <div className={styles.flyby} data-christmas-flyby onAnimationEnd={() => setFlying(false)}>
          <span className={styles.sleigh} />
          <span className={styles.reins} />
          <span className={styles.reindeer} />
          <span className={styles.reindeer} />
          <span className={styles.reindeer} />
        </div>
      )}
    </div>
  );
}
