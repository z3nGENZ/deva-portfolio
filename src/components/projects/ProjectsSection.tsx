import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { Project } from "@/types";

export function ProjectCover({ project, tall = false }: { project: Project; tall?: boolean }) {
  return (
    <div className={`distort cover-${project.cover} relative w-full bg-carbon ${tall ? "aspect-[16/10]" : "aspect-[16/9]"}`}>
      <div className="distort-a absolute inset-0 flex items-center justify-center">
        <span className="font-display text-[7rem] font-bold leading-none text-outline opacity-70 md:text-[10rem]" aria-hidden="true">
          {project.index}
        </span>
      </div>
      <div className={`distort-b cover-${project.cover} bg-panel`} aria-hidden="true" />
      <span className="label absolute left-4 top-4 bg-void/70 px-2 py-1">{project.category}</span>
      <span className="absolute bottom-4 right-4 h-2 w-2 bg-signal" aria-hidden="true" />
    </div>
  );
}

export default function ProjectsSection({ projects, limit }: { projects: Project[]; limit?: number }) {
  const list = limit ? projects.slice(0, limit) : projects;
  return (
    <div>
      {list.map((project, i) => (
        <article
          key={project.id}
          data-reveal
          className={`group grid items-center gap-8 py-12 md:grid-cols-12 md:gap-10 md:py-16 ${i > 0 ? "hairline-t" : ""}`}
        >
          <div className={`md:col-span-7 ${i % 2 === 1 ? "md:order-2" : ""}`}>
            <Link href={`/projects#${project.id}`} data-cursor="View" aria-label={`${project.title} — case study`}>
              <ProjectCover project={project} />
            </Link>
          </div>
          <div className="md:col-span-5">
            <p className="label mb-4">
              <span className="text-signal">{project.index}</span> — {project.category}
            </p>
            <h3 className="font-display text-4xl font-bold uppercase leading-[0.95] tracking-tight text-bone md:text-6xl">
              <Link href={`/projects#${project.id}`} className="transition-colors duration-200 hover:text-signal">
                {project.title}
              </Link>
            </h3>
            <p className="mt-5 max-w-md leading-relaxed text-fog">{project.description}</p>
            <ul className="mt-6 flex flex-wrap gap-2" aria-label="Technologies">
              {project.tags.map((tag) => (
                <li key={tag} className="border border-line px-3 py-1 font-mono text-[11px] uppercase tracking-[0.14em] text-fog">
                  {tag}
                </li>
              ))}
            </ul>
            <Link
              href={`/projects#${project.id}`}
              className="mt-8 inline-flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-bone transition-colors hover:text-signal"
            >
              Case study <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </div>
        </article>
      ))}
      {limit && (
        <div className="hairline-t pt-10" data-reveal>
          <Link
            href="/projects"
            className="group inline-flex items-center gap-3 font-display text-2xl font-bold uppercase tracking-tight text-bone transition-colors hover:text-signal md:text-3xl"
          >
            All projects
            <ArrowUpRight className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" size={26} aria-hidden="true" />
          </Link>
        </div>
      )}
    </div>
  );
}
