"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import Magnetic from "@/components/transitions/Magnetic";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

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
      {/* backdrop: fine grid, a soft signal glow, and a slow pulse ring */}
      <div
        className="absolute inset-0"
        aria-hidden="true"
        style={{
          backgroundImage:
            "linear-gradient(rgba(242,240,234,0.045) 1px, transparent 1px), linear-gradient(90deg, rgba(242,240,234,0.045) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
          maskImage: "radial-gradient(ellipse 90% 70% at 70% 30%, black 30%, transparent 75%)",
          WebkitMaskImage: "radial-gradient(ellipse 90% 70% at 70% 30%, black 30%, transparent 75%)",
        }}
      />
      <div
        className="absolute inset-0"
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(560px 560px at 78% 32%, rgba(255,83,16,0.16), transparent 65%), radial-gradient(900px 500px at 85% 110%, rgba(255,83,16,0.07), transparent 60%)",
        }}
      />
      <div className="pointer-events-none absolute right-[8%] top-[16%] hidden md:block" aria-hidden="true">
        <span className="block h-64 w-64 rounded-full border border-line" />
        <span className="absolute inset-10 block rounded-full border border-line" />
        <span className="absolute inset-0 m-auto block h-2.5 w-2.5 rounded-full bg-signal" />
      </div>

      <div className="relative z-10 flex flex-1 flex-col justify-end px-5 pb-10 pt-28 md:px-8 md:pb-12">
        <Rise delay={0.15}>
          <p className="label mb-5 flex items-center gap-3">
            <span className="pulse-dot inline-block h-1.5 w-1.5 rounded-full bg-signal" aria-hidden="true" />
            Independent Creative Developer &amp; Systems Engineer
          </p>
        </Rise>

        <h1 className="font-display font-bold uppercase leading-[0.82] tracking-tight">
          <span className="sr-only">DEVA. Building beyond the interface.</span>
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
              <span className="label">System online</span>
              <span className="label">Linux, Android, security and AI</span>
              <span className="label">Bihar, India. Building in the open.</span>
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
          <span className="label ml-auto hidden sm:block">Built on Linux. Shipped in the open.</span>
        </Rise>
      </div>
    </section>
  );
}
