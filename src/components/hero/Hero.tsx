"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import SceneBoundary from "@/components/SceneBoundary";
import Magnetic from "@/components/transitions/Magnetic";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

const HeroScene = dynamic(() => import("@/scenes/HeroScene"), {
  ssr: false,
  loading: () => <div className="h-full w-full bg-void" aria-hidden="true" />,
});

const EASE = [0.22, 1, 0.36, 1] as const;

function Rise({
  children,
  delay = 0,
  className,
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const reduced = usePrefersReducedMotion();
  if (reduced) return <div className={className}>{children}</div>;
  return (
    <motion.div
      className={className}
      initial={{ y: 42, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.9, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

export default function Hero() {
  return (
    <section className="relative flex min-h-svh flex-col overflow-hidden" aria-label="Introduction">
      {/* 3D centerpiece */}
      <div className="absolute inset-0 md:left-[16%]">
        <SceneBoundary fallbackLabel="Abstract crystalline form">
          <HeroScene />
        </SceneBoundary>
      </div>
      {/* legibility gradient */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-void via-void/35 to-transparent" aria-hidden="true" />

      <div className="relative z-10 flex flex-1 flex-col justify-end px-5 pb-10 pt-28 md:px-8 md:pb-12">
        <Rise delay={0.15}>
          <p className="label mb-5 flex items-center gap-3">
            <span className="pulse-dot inline-block h-1.5 w-1.5 rounded-full bg-signal" aria-hidden="true" />
            Independent Creative Developer &amp; Systems Engineer
          </p>
        </Rise>

        <h1 className="font-display font-bold uppercase leading-[0.82] tracking-tight">
          <span className="sr-only">DEVA — Building beyond the interface.</span>
          <span aria-hidden="true" className="block overflow-hidden">
            <motion.span
              className="block text-[clamp(4.8rem,19vw,16rem)]"
              initial={{ y: "108%" }}
              animate={{ y: 0 }}
              transition={{ duration: 1, delay: 0.25, ease: EASE }}
            >
              DEVA<span className="text-signal">.</span>
            </motion.span>
          </span>
          <span aria-hidden="true" className="mt-3 block max-w-5xl text-[clamp(1.9rem,5.6vw,4.6rem)] leading-[0.98]">
            <motion.span
              className="block"
              initial={{ y: 34, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.9, delay: 0.55, ease: EASE }}
            >
              Building beyond
            </motion.span>
            <motion.span
              className="block text-outline"
              initial={{ y: 34, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.9, delay: 0.68, ease: EASE }}
            >
              the interface.
            </motion.span>
          </span>
        </h1>

        <div className="mt-9 flex flex-wrap items-end justify-between gap-8">
          <Rise delay={0.85} className="max-w-md">
            <p className="text-[17px] leading-relaxed text-fog">
              I engineer digital experiences, explore systems and create tools at the
              intersection of technology and creativity.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-4">
              <Magnetic>
                <Link
                  href="/projects"
                  className="inline-flex items-center gap-2 bg-bone px-7 py-3.5 font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-void transition-colors duration-200 hover:bg-signal"
                >
                  View projects <ArrowUpRight size={14} aria-hidden="true" />
                </Link>
              </Magnetic>
              <Magnetic>
                <Link
                  href="/experiments"
                  className="inline-flex items-center gap-2 border border-line-strong px-7 py-3.5 font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-bone transition-colors duration-200 hover:border-bone"
                >
                  Enter the lab
                </Link>
              </Magnetic>
            </div>
          </Rise>

          <Rise delay={1} className="hidden md:block">
            <div className="flex flex-col items-end gap-2 text-right">
              <span className="label">SYS.01 — Online</span>
              <span className="label">Linux / Android / Security / AI</span>
              <span className="label">Bihar, India — Open Source</span>
            </div>
          </Rise>
        </div>

        <Rise delay={1.15} className="mt-12 flex items-center gap-3">
          <span className="flex h-10 w-6 items-start justify-center border border-line-strong p-1.5" aria-hidden="true">
            <span className="scroll-drip block h-3 w-px bg-signal" />
          </span>
          <span className="label flex items-center gap-2">
            Scroll to explore <ArrowDown size={12} aria-hidden="true" />
          </span>
          <span className="label ml-auto hidden sm:block">Move your pointer — the crystal listens · Click it</span>
        </Rise>
      </div>
    </section>
  );
}
