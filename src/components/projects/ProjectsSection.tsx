import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { Project } from "@/types";

export function ProjectCover({ project, tall = false }: { project: Project; tall?: boolean }) {
  return (
    <div className={`distort cover-${project.cover} relative w-full overflow-hidden bg-carbon ${tall ? "aspect-[16/10]" : "aspect-[16/10]"}`}>
      <div className="distort-a absolute inset-0">
        {/* eslint-disable-next-line @next/next/no-img-element -- static export; plain img keeps full control of loading */}
        <img
          src={project.image}
          alt={project.imageAlt}
          width={1280}
          height={800}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover"
        />
      </div>
      <div className="distort-b" aria-hidden="true">
        {/* eslint-disable-next-line @next/next/no-img-element -- decorative duplicate for the hover distortion */}
        <img src={project.image} alt="" width={1280} height={800} loading="lazy" decoding="async" className="h-full w-full object-cover" />
      </div>
      <span className="label absolute left-4 top-4 z-10 bg-void/70 px-2 py-1">{project.category}</span>
      <span className="absolute bottom-4 right-4 z-10 font-display text-5xl font-bold leading-none text-bone/85 drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)]" aria-hidden="true">
        {project.index}
      </span>
      <span className="absolute bottom-4 left-4 z-10 h-2 w-2 bg-signal" aria-hidden="true" />
    </div>
  );
}

export default function ProjectsSection({ projects, limit }: { projects: Project[]; limit?: number }) {
  const list = limit ? projects.slice(0, limit) : projects;
  return (
    <div>
      {list.map((project, i) => (
        <article data-label="Project"
          key={project.id}
          data-reveal
          className={`group grid items-center gap-8 py-12 md:grid-cols-12 md:gap-10 md:py-16 ${i > 0 ? "hairline-t" : ""}`}
        >
          <div className={`md:col-span-7 ${i % 2 === 1 ? "md:order-2" : ""}`}>
            <Link href={`/projects#${project.id}`} data-cursor="View" aria-label={`${project.title} case study`}>
              <ProjectCover project={project} />
            </Link>
          </div>
          <div className="md:col-span-5">
            <p className="label mb-4">
              <span className="text-signal">{project.index}</span><span className="ml-3">{project.category}</span>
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
