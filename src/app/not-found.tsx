import Link from "next/link";
import { ArrowRight, FlaskConical } from "lucide-react";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[70vh] w-full max-w-[1600px] flex-col justify-center px-5 py-28 md:px-10">
      <p className="label mb-6">Error 404</p>
      <h1 className="font-display text-[clamp(3.4rem,11vw,9rem)] font-bold uppercase leading-[0.85] tracking-tight text-bone">
        Lost in<br />the machine<span className="text-signal">.</span>
      </h1>
      <p className="mt-7 max-w-md leading-relaxed text-fog">
        This page does not exist. It may have been moved, renamed, or never built in the first
        place. The rest of the site is very real, though.
      </p>
      <div className="mt-10 flex flex-wrap gap-4">
        <Link
          href="/"
          className="inline-flex items-center gap-2 bg-bone px-7 py-3.5 font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-void transition-colors duration-200 hover:bg-signal"
        >
          Back home <ArrowRight size={14} aria-hidden="true" />
        </Link>
        <Link
          href="/experiments"
          className="inline-flex items-center gap-2 border border-line-strong px-7 py-3.5 font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-bone transition-colors duration-200 hover:border-bone"
        >
          <FlaskConical size={14} aria-hidden="true" /> Enter the lab
        </Link>
      </div>
    </div>
  );
}
