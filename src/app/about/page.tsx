import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHead } from "@/components/tool/PageHead";
import { BuildSection } from "@/components/tool/BuildSection";
import { T } from "@/components/tool/T";
import { technologies } from "@/data/projects";

export const metadata: Metadata = {
  title: "About",
  description:
    "About DEVA, an independent creative developer and systems engineer working across Linux, Android, cybersecurity and AI.",
};

const PATH = [
  {
    n: "01",
    title: "Modding & curiosity",
    text: "It started with Android modding: rooting phones, building modules, retheming apps. And the question underneath all of it: how does this machine actually work?",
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
    text: "DEVA is where the two halves meet: the systems discipline and the urge to make interfaces that feel alive. This site, its self-building pages and its lab are part of the same practice.",
  },
];

const PRINCIPLES = [
  {
    title: "Verify, then claim",
    text: "Nothing is 'done' because the code looks right. It is done when it has been run, tested and seen working.",
  },
  {
    title: "Ship in the open",
    text: "Open source by default. Code, releases and even the dashboards are public, so the work can be checked by anyone.",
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
    <div className="pb-28">
      <PageHead
        label="About"
        title={["The human", "behind it."]}
        sub="The short version of who is behind all of this, and how he got here."
        aside={[["Based in", "Bihar, India"], ["Class of", "2027"], ["Focus", "Linux, Android"]]}
      />

      <div className="px-5 md:px-8">
        {/* the lead, with the portrait scanned in beside it */}
        <BuildSection label="The lead" className="mt-20 md:mt-24">
          <div className="grid items-start gap-12 md:grid-cols-12">
            <div className="md:col-span-7">
              <p className="label mb-5" data-b="fade" data-label="Label" data-o="1">
                The Operator
              </p>
              <h2 className="font-display text-[clamp(2.2rem,5.5vw,4.2rem)] font-bold uppercase leading-[0.92] tracking-tight text-bone">
                <span className="block" data-b="type" data-label="Heading" data-o="2">
                  <T s="I build the tools" />
                </span>
                <span className="block" data-b="type" data-label="Heading" data-o="3">
                  <T s="I wished existed." />
                </span>
              </h2>
              <p className="mt-8 max-w-2xl text-[17px] leading-relaxed text-fog" data-b="fade" data-label="Paragraph" data-o="4">
                DEVA is the working name of an independent developer and systems engineer
                based in India. A Class of 2027 student who spends his nights in the
                terminal and his releases in public. The work spans Linux engineering,
                Android systems development, cybersecurity research, AI agents and
                interactive web development.
              </p>
            </div>
            <figure className="md:col-span-5" data-label="Portrait">
              <div className="relative max-w-sm border border-line-strong">
                <span className="absolute left-2.5 top-2.5 z-10 border border-line-strong bg-void px-1.5 py-0.5 font-mono text-[9.5px] tracking-[0.06em] text-fog" aria-hidden="true">portrait.webp · 1402×1122</span>
                <div className="relative overflow-hidden" data-b="scan" data-label="Image · 3:4" data-o="5">
                  {/* eslint-disable-next-line @next/next/no-img-element -- a plain img keeps the scan reveal simple */}
                  <img
                    src="/images/portrait.webp"
                    alt="Keshav Kumar, black and white portrait"
                    className="block aspect-[3/4] w-full object-cover"
                    loading="lazy"
                  />
                </div>
              </div>
              <figcaption
                className="mt-3 font-mono text-[11px] uppercase tracking-[0.14em] text-smoke"
                data-b="fade"
                data-label="Caption"
                data-o="6"
              >
                Keshav Kumar, the human behind DEVA
              </figcaption>
            </figure>
          </div>
        </BuildSection>

        <section aria-labelledby="path-h" className="mt-24">
          <BuildSection label="The path" className="mb-8">
            <p className="label mb-4" data-b="fade" data-label="Label" data-o="1">
              How I got here
            </p>
            <h2 id="path-h" className="font-display text-4xl font-bold uppercase tracking-tight text-bone md:text-5xl">
              <span className="inline-block" data-b="type" data-label="Heading" data-o="2">
                <T s="The path" />
              </span>
            </h2>
          </BuildSection>
          <div className="grid gap-px border border-line bg-line md:grid-cols-2">
            {PATH.map((step) => (
              <article key={step.n} className="bg-void p-7 md:p-9" data-reveal data-label="Path step">
                <span className="font-mono text-xs text-signal">{step.n}</span>
                <h3 className="mt-4 font-display text-2xl font-bold uppercase tracking-tight text-bone">{step.title}</h3>
                <p className="mt-3 leading-relaxed text-fog">{step.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section aria-labelledby="principles-h" className="mt-24">
          <BuildSection label="Principles" className="mb-8">
            <p className="label mb-4" data-b="fade" data-label="Label" data-o="1">
              Development philosophy
            </p>
            <h2 id="principles-h" className="font-display text-4xl font-bold uppercase tracking-tight text-bone md:text-5xl">
              <span className="inline-block" data-b="type" data-label="Heading" data-o="2">
                <T s="How I work" />
              </span>
            </h2>
          </BuildSection>
          <div className="grid gap-10 md:grid-cols-2">
            {PRINCIPLES.map((p) => (
              <div key={p.title} className="hairline-t pt-6" data-reveal data-label="Principle">
                <h3 className="font-display text-xl font-bold uppercase tracking-tight text-bone">{p.title}</h3>
                <p className="mt-2 max-w-md leading-relaxed text-fog">{p.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section aria-labelledby="stack-h" className="mt-24">
          <BuildSection label="Technologies" className="mb-8">
            <p className="label mb-4" data-b="fade" data-label="Label" data-o="1">
              Technologies and interests
            </p>
            <h2 id="stack-h" className="font-display text-4xl font-bold uppercase tracking-tight text-bone md:text-5xl">
              <span className="inline-block" data-b="type" data-label="Heading" data-o="2">
                <T s="Tools of the trade" />
              </span>
            </h2>
          </BuildSection>
          <ul className="flex flex-wrap gap-2" data-reveal data-label="Technologies" aria-label="Technologies">
            {technologies.map((t) => (
              <li key={t} className="border border-line px-4 py-2 font-mono text-xs uppercase tracking-[0.14em] text-fog">
                {t}
              </li>
            ))}
          </ul>
          <p className="mt-8 max-w-2xl leading-relaxed text-fog" data-reveal>
            Current obsessions: making phones run real Linux, AI agents that operate
            real machines responsibly, and interfaces that treat motion as a language.
            Everything is open source. The repositories are the resume.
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
    </div>
  );
}
