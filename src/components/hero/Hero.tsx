import Link from "next/link";
import { ArrowRight } from "lucide-react";

const STATS: [string, string][] = [
  ["16", "Public repos"],
  ["87", "GitHub contributions"],
  ["04", "Flagship projects"],
];

/**
 * The clean hero: a name set very large, one paragraph, two actions, the portrait, and a quiet row
 * of real numbers. Nothing builds, nothing floats, nothing performs.
 */
export default function Hero() {
  return (
    <section className="flex min-h-svh flex-col px-5 pt-28 md:px-8 md:pt-36" aria-label="Introduction">
      <div className="flex items-center justify-between">
        <p className="label flex items-center gap-2.5">
          <span className="h-1.5 w-1.5 rotate-45 bg-signal" aria-hidden="true" />
          Keshav Kumar
        </p>
        <p className="label hidden sm:block">Portfolio, 2026</p>
      </div>

      <h1
        className="mt-10 font-display font-bold uppercase leading-[0.85] tracking-tight text-bone"
        style={{ fontSize: "clamp(4.2rem, 14.5vw, 13rem)", fontVariationSettings: '"wdth" 70' }}
      >
        Keshav
        <br />
        Kumar.
      </h1>

      <div className="mt-14 grid items-end gap-12 md:grid-cols-12">
        <div className="md:col-span-7">
          <p className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-signal">
            Creative developer, systems engineer
          </p>
          <p className="mt-5 max-w-lg text-[17px] leading-relaxed text-fog">
            I engineer digital experiences, explore systems and create tools at the intersection of
            technology and creativity.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4">
            <Link
              href="/projects"
              className="inline-flex h-12 items-center gap-2.5 rounded-full bg-bone px-6 text-[15px] font-semibold text-void transition-opacity hover:opacity-85"
            >
              View projects <ArrowRight size={17} aria-hidden="true" />
            </Link>
            <a
              href="/assets/resume.pdf"
              className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-bone underline decoration-line-strong underline-offset-8 transition-colors hover:decoration-signal"
            >
              Download CV
            </a>
          </div>
        </div>
        <figure className="md:col-span-5">
          {/* eslint-disable-next-line @next/next/no-img-element -- static export; plain img keeps it simple */}
          <img
            src="/images/portrait.webp"
            alt="Keshav Kumar, black and white portrait"
            width={1402}
            height={1122}
            className="aspect-[4/3] w-full max-w-md border border-line object-cover grayscale md:ml-auto"
            style={{ objectPosition: "50% 18%" }}
          />
        </figure>
      </div>

      <dl className="mt-16 grid grid-cols-3 gap-6 border-t border-line py-9 md:mt-20">
        {STATS.map(([value, label]) => (
          <div key={label}>
            <dd className="font-display text-4xl font-bold text-bone md:text-6xl">{value}</dd>
            <dt className="mt-2 font-mono text-[10px] uppercase tracking-[0.16em] text-smoke md:text-[10.5px]">
              {label}
            </dt>
          </div>
        ))}
      </dl>
    </section>
  );
}
