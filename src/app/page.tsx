import Link from "next/link";
import { ArrowUpRight, FlaskConical } from "lucide-react";
import { ToolHero } from "@/components/tool/ToolHero";
import { BuildSection } from "@/components/tool/BuildSection";
import { T } from "@/components/tool/T";
import ProjectsSection from "@/components/projects/ProjectsSection";
import GithubSection from "@/components/github/GithubSection";
import Magnetic from "@/components/transitions/Magnetic";
import { projects, technologies } from "@/data/projects";

const TICKER = [
  "Linux Engineering",
  "Android Systems",
  "Cybersecurity Research",
  "AI Agents",
  "Interactive Web",
  "Open Source",
];

const LAB_PREVIEW = [
  { n: "01", name: "Particle Playground", note: "Pointer-reactive particle field" },
  { n: "02", name: "Shader Experiment", note: "Live GLSL, tuned by hand" },
  { n: "03", name: "3D Object Laboratory", note: "Geometry under the microscope" },
  { n: "04", name: "Typography Distortion", note: "Type that bends to the cursor" },
  { n: "05", name: "Cursor Physics", note: "Springs, gravity, collisions" },
  { n: "06", name: "Generative Visual Art", note: "Flow fields from a seed" },
];

function SectionHead({
  index,
  title,
  note,
}: {
  index: string;
  title: string;
  note: string;
}) {
  return (
    <BuildSection label={title} className="mb-4">
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <h2 className="flex items-baseline gap-4 font-display text-4xl font-bold uppercase tracking-tight text-bone md:text-6xl">
          <span className="font-mono text-sm font-medium text-signal" data-b="fade" data-label="Index" data-o="1">
            {index}
          </span>
          <span data-b="type" data-label="Heading" data-o="2">
            <T s={title} />
          </span>
        </h2>
        <span className="label" data-b="fade" data-label="Note" data-o="3">
          {note}
        </span>
      </div>
    </BuildSection>
  );
}

export default function Home() {
  return (
    <>
      <ToolHero />

      {/* ticker */}
      <div className="hairline-t hairline-b overflow-hidden py-4" aria-hidden="true" data-label="Specialties">
        <div className="marquee-track flex w-max items-center gap-8 whitespace-nowrap">
          {[...TICKER, ...TICKER].map((item, i) => (
            <span key={i} className="flex items-center gap-8 font-mono text-xs uppercase tracking-[0.22em] text-fog">
              {item} <span className="h-1.5 w-1.5 rotate-45 bg-signal" />
            </span>
          ))}
        </div>
      </div>

      {/* selected projects */}
      <section id="work" className="px-5 py-24 md:px-8 md:py-36" aria-labelledby="work-h" data-label="Selected work">
        <div id="work-h" className="sr-only">
          Selected projects
        </div>
        <SectionHead index="01" title="Selected Work" note="Five systems, all real. Hover anything, it selects." />
        <ProjectsSection projects={projects} limit={3} />
      </section>

      <div id="github" data-label="GitHub, live">
        <GithubSection />
      </div>

      {/* the lab teaser */}
      <section className="hairline-t px-5 py-24 md:px-8 md:py-36" aria-labelledby="lab-h">
        <BuildSection label="The Lab">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="label mb-4 flex items-center gap-2" data-b="fade" data-label="Label" data-o="1">
                <FlaskConical size={13} aria-hidden="true" /> Research Playground
              </p>
              <h2
                id="lab-h"
                className="font-display text-5xl font-bold uppercase leading-[0.9] tracking-tight text-bone md:text-8xl"
                data-b="type"
                data-label="Heading"
                data-o="2"
              >
                <T s="The " />
                <span className="text-outline">
                  <T s="Lab" />
                </span>
              </h2>
            </div>
            <p className="max-w-sm leading-relaxed text-fog" data-b="fade" data-label="Paragraph" data-o="3">
              Six small machines for playing with the web itself: particles, shaders,
              geometry, type, physics and generative art. Every one of them runs.
            </p>
          </div>
        </BuildSection>
        <ul className="mt-14 grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {LAB_PREVIEW.map((exp) => (
            <li key={exp.n} className="bg-void" data-reveal data-label={exp.name}>
              <Link
                href="/experiments"
                className="group flex h-full flex-col gap-10 p-7 transition-colors duration-300 hover:bg-carbon"
              >
                <span className="flex items-center justify-between">
                  <span className="font-mono text-xs text-signal">EXP.{exp.n}</span>
                  <ArrowUpRight size={18} className="text-fog transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-signal" aria-hidden="true" />
                </span>
                <span>
                  <span className="block font-display text-2xl font-bold uppercase leading-tight tracking-tight text-bone">
                    {exp.name}
                  </span>
                  <span className="mt-2 block text-sm text-fog">{exp.note}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* about teaser */}
      <section className="hairline-t px-5 py-24 md:px-8 md:py-36" aria-labelledby="about-h">
        <SectionHead index="02" title="The Operator" note="About DEVA" />
        <div className="grid gap-10 md:grid-cols-12">
          <p className="font-display text-2xl font-medium leading-snug text-bone md:col-span-7 md:text-4xl" data-reveal data-label="Statement">
            An independent developer working where the software meets the machine.
            Linux internals, Android systems, security research and AI agents that
            do real work on real hardware.
          </p>
          <div className="md:col-span-5" data-reveal>
            <ul className="flex flex-wrap gap-2" aria-label="Technologies" data-label="Technologies">
              {technologies.map((t) => (
                <li key={t} className="border border-line px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-fog">
                  {t}
                </li>
              ))}
            </ul>
            <Magnetic className="mt-9">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 border border-line-strong px-7 py-3.5 font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-bone transition-colors duration-200 hover:bg-bone hover:text-void"
              >
                More about me <ArrowUpRight size={14} aria-hidden="true" />
              </Link>
            </Magnetic>
          </div>
        </div>
      </section>
    </>
  );
}
