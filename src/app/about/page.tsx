import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { technologies } from "@/data/projects";

export const metadata: Metadata = {
  title: "About",
  description:
    "About DEVA — an independent creative developer and systems engineer working across Linux, Android, cybersecurity and AI.",
};

const PATH = [
  {
    n: "01",
    title: "Modding & curiosity",
    text: "It started with Android modding — rooting phones, building modules, retheming apps — and the question underneath all of it: how does this machine actually work?",
  },
  {
    n: "02",
    title: "From using tools to building them",
    text: "Diagnosing devices by hand was slow, so the diagnostics became software. Managing devices one by one was repetitive, so the bridge became a platform.",
  },
  {
    n: "03",
    title: "Systems, all the way down",
    text: "Then the work went deeper: a C engine that reads the machine's own hardware, a Debian userspace running on a phone, services and dashboards running in production on a self-built workstation.",
  },
  {
    n: "04",
    title: "Creative engineering",
    text: "DEVA is where the two halves meet — the systems discipline and the urge to make interfaces that feel alive. This site, its crystal and its lab are part of the same practice.",
  },
];

const PRINCIPLES = [
  {
    title: "Verify, then claim",
    text: "Nothing is 'done' because the code looks right. It is done when it has been run, tested and seen working.",
  },
  {
    title: "Ship in the open",
    text: "Open source by default — code, releases and even the dashboards are public, so the work can be checked by anyone.",
  },
  {
    title: "The machine is the material",
    text: "Linux, Android and the web are not just platforms here; they are the medium the work is made from.",
  },
  {
    title: "Permission is a feature",
    text: "Security work happens on systems I own or am authorized to test. That constraint is part of the craft, not a footnote.",
  },
];

export default function AboutPage() {
  return (
    <div className="px-5 pb-28 pt-32 md:px-8 md:pt-40">
      <header data-reveal>
        <p className="label mb-5">The Operator</p>
        <h1 className="max-w-5xl font-display text-[clamp(2.6rem,7.5vw,6rem)] font-bold uppercase leading-[0.9] tracking-tight text-bone">
          I build the tools <span className="text-outline">I wished</span> existed.
        </h1>
        <p className="mt-8 max-w-2xl text-[17px] leading-relaxed text-fog">
          DEVA is the working name of an independent developer and systems engineer
          based in India — a Class of 2027 student who spends his nights in the
          terminal and his releases in public. The work spans Linux engineering,
          Android systems development, cybersecurity research, AI agents and
          interactive web development.
        </p>
      </header>

      <section aria-labelledby="path-h" className="mt-24">
        <h2 id="path-h" className="label mb-8" data-reveal>
          The Path
        </h2>
        <div className="grid gap-px border border-line bg-line md:grid-cols-2">
          {PATH.map((step) => (
            <article key={step.n} className="bg-void p-7 md:p-9" data-reveal>
              <span className="font-mono text-xs text-signal">{step.n}</span>
              <h3 className="mt-4 font-display text-2xl font-bold uppercase tracking-tight text-bone">{step.title}</h3>
              <p className="mt-3 leading-relaxed text-fog">{step.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section aria-labelledby="principles-h" className="mt-24">
        <h2 id="principles-h" className="label mb-8" data-reveal>
          Development Philosophy
        </h2>
        <div className="grid gap-10 md:grid-cols-2">
          {PRINCIPLES.map((p) => (
            <div key={p.title} className="hairline-t pt-6" data-reveal>
              <h3 className="font-display text-xl font-bold uppercase tracking-tight text-bone">{p.title}</h3>
              <p className="mt-2 max-w-md leading-relaxed text-fog">{p.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section aria-labelledby="stack-h" className="mt-24">
        <h2 id="stack-h" className="label mb-8" data-reveal>
          Technologies &amp; Interests
        </h2>
        <ul className="flex flex-wrap gap-2" data-reveal aria-label="Technologies">
          {technologies.map((t) => (
            <li key={t} className="border border-line px-4 py-2 font-mono text-xs uppercase tracking-[0.14em] text-fog">
              {t}
            </li>
          ))}
        </ul>
        <p className="mt-8 max-w-2xl leading-relaxed text-fog" data-reveal>
          Current obsessions: making phones run real Linux, AI agents that operate
          real machines responsibly, and interfaces that treat motion as a language.
          Everything is open source — the repositories are the resume.
        </p>
        <div className="mt-10" data-reveal>
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 bg-bone px-7 py-3.5 font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-void transition-colors duration-200 hover:bg-signal"
          >
            See the work <ArrowUpRight size={14} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  );
}
