import type { Metadata } from "next";
import { ArrowUpRight, Check } from "lucide-react";
import { ProjectCover } from "@/components/projects/ProjectsSection";
import { projects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Selected projects by DEVA: GoKali, Android Systems Lab, Keshav AI, Linux Engineering and the Security Research Toolkit, with full case studies.",
};

export default function ProjectsPage() {
  return (
    <div className="px-5 pb-28 pt-32 md:px-8 md:pt-40">
      <header data-reveal>
        <p className="label mb-5">Archive, 2025 to 2026</p>
        <h1 className="font-display text-[clamp(3rem,10vw,7.5rem)] font-bold uppercase leading-[0.85] tracking-tight text-bone">
          Projects<span className="text-signal">.</span>
        </h1>
        <p className="mt-7 max-w-xl text-[17px] leading-relaxed text-fog">
          Five bodies of work across Linux, Android, security and AI. Every project
          below exists, runs, and, where it has code, is open source. No mockups,
          no invented metrics.
        </p>
      </header>

      <nav aria-label="Project index" className="mt-14 flex flex-wrap gap-2" data-reveal>
        {projects.map((p) => (
          <a
            key={p.id}
            href={`#${p.id}`}
            className="border border-line px-4 py-2 font-mono text-[11px] uppercase tracking-[0.16em] text-fog transition-colors hover:border-line-strong hover:text-bone"
          >
            {p.index}. {p.title}
          </a>
        ))}
      </nav>

      {projects.map((project, i) => (
        <article
          key={project.id}
          id={project.id}
          className={`scroll-mt-28 py-16 md:py-24 ${i > 0 ? "hairline-t" : ""}`}
        >
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7" data-reveal>
              <div className="group">
                <ProjectCover project={project} tall />
              </div>
              <ul className="mt-6 flex flex-wrap gap-2" aria-label="Technologies">
                {project.tags.map((tag) => (
                  <li key={tag} className="border border-line px-3 py-1 font-mono text-[11px] uppercase tracking-[0.14em] text-fog">
                    {tag}
                  </li>
                ))}
              </ul>
            </div>
            <div className="lg:col-span-5">
              <p className="label mb-4" data-reveal>
                <span className="text-signal">{project.index}</span><span className="ml-3">{project.category}</span>
              </p>
              <h2 className="font-display text-4xl font-bold uppercase leading-[0.95] tracking-tight text-bone md:text-5xl" data-reveal>
                {project.title}
              </h2>
              <p className="mt-6 leading-relaxed text-fog" data-reveal>
                {project.caseStudy.overview}
              </p>
              <h3 className="label mt-9 mb-4" data-reveal>
                Focus
              </h3>
              <ul className="space-y-3">
                {project.caseStudy.focus.map((item) => (
                  <li key={item} className="flex gap-3 leading-relaxed text-fog" data-reveal>
                    <Check size={17} className="mt-1 shrink-0 text-signal" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
              <blockquote className="mt-9 border-l-2 border-signal pl-5 font-display text-xl font-medium leading-snug text-bone" data-reveal>
                {project.caseStudy.philosophy}
              </blockquote>
              <div className="mt-9 flex flex-wrap gap-3" data-reveal>
                {project.links.map((link) => (
                  <a
                    key={link.href + link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 border border-line-strong px-5 py-3 font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-bone transition-colors duration-200 hover:bg-bone hover:text-void"
                  >
                    {link.label} <ArrowUpRight size={13} aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>
          </div>
              {project.gallery && (
                <div className="mt-14" data-reveal>
                  <h3 className="label mb-5">Field artwork: the official posters</h3>
                  <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {project.gallery.map((img) => (
                      <figure
                        key={img.src}
                        className={`border border-line bg-carbon ${img.wide ? "sm:col-span-2 lg:col-span-3" : ""}`}
                      >
                        <div className={img.wide ? "aspect-[16/9]" : "aspect-[4/5]"}>
                          {/* eslint-disable-next-line @next/next/no-img-element -- static export artwork */}
                          <img
                            src={img.src}
                            alt={img.alt}
                            loading="lazy"
                            decoding="async"
                            className="h-full w-full object-cover"
                          />
                        </div>
                        <figcaption className="border-t border-line px-4 py-3 font-mono text-[11px] uppercase tracking-[0.16em] text-fog">
                          {img.caption}
                        </figcaption>
                      </figure>
                    ))}
                  </div>
                </div>
              )}
        </article>
      ))}
    </div>
  );
}
