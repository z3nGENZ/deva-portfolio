import type { Metadata } from "next";
import { ArrowUpRight, Check } from "lucide-react";
import { ProjectCover } from "@/components/projects/ProjectsSection";
import { PageHead } from "@/components/tool/PageHead";
import { BuildSection } from "@/components/tool/BuildSection";
import { T } from "@/components/tool/T";
import { projects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Selected projects by DEVA: GoKali, Android Systems Lab, Keshav AI, Linux Engineering and the Security Research Toolkit, with full case studies.",
};

export default function ProjectsPage() {
  return (
    <div className="pb-28">
      <PageHead
        label="Projects"
        title={["All", "Work."]}
        sub="Five bodies of work across Linux, Android, security and AI. Every project below exists, runs, and, where it has code, is open source. No mockups, no invented metrics."
        aside={[["Case studies", "05"], ["Live dashboards", "03"], ["Open source", "All"]]}
      />

      <div className="px-5 md:px-8">
        <BuildSection label="Project index" className="mt-10">
          <nav aria-label="Project index" className="flex flex-wrap gap-2">
            {projects.map((p, i) => (
              <a
                key={p.id}
                href={`#${p.id}`}
                data-b="fade"
                data-o={i + 1}
                data-label="Index link"
                className="border border-line px-4 py-2 font-mono text-[11px] uppercase tracking-[0.16em] text-fog transition-colors hover:border-line-strong hover:text-bone"
              >
                {p.index}. {p.title}
              </a>
            ))}
          </nav>
        </BuildSection>

        {projects.map((project, i) => (
          <article
            key={project.id}
            id={project.id}
            data-label="Case study"
            className={`scroll-mt-28 py-12 md:py-16 ${i > 0 ? "hairline-t" : ""}`}
          >
            <div className="grid gap-10 lg:grid-cols-12">
              <div className="lg:col-span-7" data-reveal>
                <div className="group" data-label="Project cover">
                  <ProjectCover project={project} tall />
                </div>
                <ul className="mt-6 flex flex-wrap gap-2" aria-label="Technologies" data-label="Technology tags">
                  {project.tags.map((tag) => (
                    <li key={tag} className="border border-line px-3 py-1 font-mono text-[11px] uppercase tracking-[0.14em] text-fog">
                      {tag}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="lg:col-span-5">
                <BuildSection label={`${project.title} heading`}>
                  <p className="label mb-4" data-b="fade" data-o="1" data-label="Category">
                    <span className="text-signal">{project.index}</span>
                    <span className="ml-3">{project.category}</span>
                  </p>
                  <h2
                    className="font-display text-4xl font-bold uppercase leading-[0.95] tracking-tight text-bone md:text-5xl"
                    data-b="type"
                    data-o="2"
                    data-label="Project title"
                  >
                    <T s={project.title} />
                  </h2>
                  <p className="mt-6 leading-relaxed text-fog" data-b="fade" data-o="3" data-label="Overview">
                    {project.caseStudy.overview}
                  </p>
                </BuildSection>
                <h3 className="label mt-9 mb-4" data-reveal>
                  Focus
                </h3>
                <ul className="space-y-3">
                  {project.caseStudy.focus.map((item) => (
                    <li key={item} className="flex gap-3 leading-relaxed text-fog" data-reveal data-label="Focus point">
                      <Check size={17} className="mt-1 shrink-0 text-signal" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
                <blockquote
                  className="mt-9 border-l-2 border-signal pl-5 font-display text-xl font-medium leading-snug text-bone"
                  data-reveal
                  data-label="Philosophy"
                >
                  {project.caseStudy.philosophy}
                </blockquote>
                <div className="mt-9 flex flex-wrap gap-3" data-reveal>
                  {project.links.map((link) => (
                    <a
                      key={link.href + link.label}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-label="Project link"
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
                      data-label="Official poster"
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
    </div>
  );
}
