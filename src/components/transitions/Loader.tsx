"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

/**
 * Intro sequence: DEVA letters stagger up, a mono counter runs, the panel
 * lifts away. Shows once per session; reduced-motion users skip it.
 * Session state is read via useSyncExternalStore so server and first
 * client render agree (no hydration mismatch).
 */
function subscribeNoop() {
  return () => {};
}
function getSeenSnapshot() {
  return sessionStorage.getItem("deva-intro") === "1";
}
function getSeenServerSnapshot() {
  return true; // server renders no loader; client decides after hydration
}

export default function Loader() {
  const reduced = usePrefersReducedMotion();
  const seen = useSyncExternalStore(subscribeNoop, getSeenSnapshot, getSeenServerSnapshot);
  const [dismissed, setDismissed] = useState(false);
  const [count, setCount] = useState(0);
  const show = !seen && !dismissed;

  useEffect(() => {
    if (reduced || !show) return;
    document.body.style.overflow = "hidden";
    const start = performance.now();
    const dur = 1150;
    let raf = 0;
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / dur);
      setCount(Math.round(p * 100));
      if (p < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        sessionStorage.setItem("deva-intro", "1");
        setTimeout(() => {
          setDismissed(true);
          document.body.style.overflow = "";
        }, 220);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      document.body.style.overflow = "";
    };
  }, [reduced, show]);

  if (reduced) return null;
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-0 z-[140] flex flex-col justify-between bg-void p-6 md:p-10"
          exit={{ y: "-100%" }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          aria-hidden="true"
        >
          <div className="flex items-start justify-between">
            <span className="label">Creative Engineering</span>
            <span className="label">Vol. 01</span>
          </div>
          <div className="flex items-end justify-between">
            <div className="flex overflow-hidden font-display text-[22vw] font-bold leading-[0.85] tracking-tight text-bone md:text-[13rem]">
              {"DEVA".split("").map((ch, i) => (
                <motion.span
                  key={i}
                  initial={{ y: "110%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.7, delay: 0.08 * i, ease: [0.22, 1, 0.36, 1] }}
                  className="inline-block"
                >
                  {ch}
                </motion.span>
              ))}
              <span className="text-signal">.</span>
            </div>
            <span className="font-mono text-sm text-fog tabular-nums">{count}%</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
