import type { Metadata } from "next";
import ParticlePlayground from "@/experiments/ParticlePlayground";
import ShaderPlayground from "@/experiments/ShaderPlayground";
import ObjectLab from "@/experiments/ObjectLab";
import TypographyDistortion from "@/experiments/TypographyDistortion";
import CursorPhysics from "@/experiments/CursorPhysics";
import GenerativeArt from "@/experiments/GenerativeArt";
import type { Experiment } from "@/types";

export const metadata: Metadata = {
  title: "The Lab — Experiments",
  description:
    "THE LAB: six working interactive experiments by DEVA — particles, live GLSL shaders, a 3D object laboratory, typography distortion, cursor physics and generative art.",
};

const EXPERIMENTS: (Experiment & { node: React.ReactNode })[] = [
  {
    id: "particles",
    index: "01",
    title: "Particle Playground",
    description: "A field of drifting particles with a pointer-sized weather system. Switch the force, change the population.",
    tech: "Canvas 2D · Pointer events",
    node: <ParticlePlayground />,
  },
  {
    id: "shader",
    index: "02",
    title: "Shader Experiment",
    description: "A fragment shader running live on your GPU — layered sine octaves you can slow down, complicate and recolour.",
    tech: "WebGL · GLSL",
    node: <ShaderPlayground />,
  },
  {
    id: "object-lab",
    index: "03",
    title: "3D Object Laboratory",
    description: "One object, dissected. Swap its geometry, strip it to wireframe, change the material, stop the spin.",
    tech: "Three.js · React Three Fiber",
    node: <ObjectLab />,
  },
  {
    id: "typography",
    index: "04",
    title: "Typography Distortion",
    description: "Display type with a force field. The letters of DISTORT scatter from your pointer and settle back like springs.",
    tech: "Pointer physics · rAF springs",
    node: <TypographyDistortion />,
  },
  {
    id: "cursor-physics",
    index: "05",
    title: "Cursor Physics",
    description: "Orbs under gravity in a box. Your pointer repels them; a click drops a new one into the arena.",
    tech: "Canvas 2D · Newtonian toy physics",
    node: <CursorPhysics />,
  },
  {
    id: "generative",
    index: "06",
    title: "Generative Visual Art",
    description: "A flow field grown from a single seed. Regenerate it, recolour it, download the frame as a PNG and keep it.",
    tech: "Seeded PRNG · Canvas 2D",
    node: <GenerativeArt />,
  },
];

export default function ExperimentsPage() {
  return (
    <div className="px-5 pb-28 pt-32 md:px-8 md:pt-40">
      <header data-reveal>
        <p className="label mb-5 flex items-center gap-3">
          <span className="pulse-dot inline-block h-1.5 w-1.5 rounded-full bg-signal" aria-hidden="true" />
          Digital Research Playground — All Systems Live
        </p>
        <h1 className="font-display text-[clamp(3rem,10vw,7.5rem)] font-bold uppercase leading-[0.85] tracking-tight text-bone">
          The <span className="text-outline">Lab</span>
        </h1>
        <p className="mt-7 max-w-xl text-[17px] leading-relaxed text-fog">
          Six experiments, each one a small working machine — not a screenshot, not a
          demo video. Touch them, tune them, break them. That is what they are for.
        </p>
      </header>

      <div className="mt-16 space-y-14">
        {EXPERIMENTS.map((exp) => (
          <section key={exp.id} id={exp.id} aria-labelledby={`${exp.id}-h`} className="scroll-mt-28" data-reveal>
            <div className="border border-line bg-panel">
              <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-line px-5 py-4">
                <h2 id={`${exp.id}-h`} className="flex items-baseline gap-3 font-display text-2xl font-bold uppercase tracking-tight text-bone md:text-3xl">
                  <span className="font-mono text-xs font-medium text-signal">EXP.{exp.index}</span>
                  {exp.title}
                </h2>
                <span className="label">{exp.tech}</span>
              </div>
              <p className="max-w-2xl px-5 pt-4 leading-relaxed text-fog">{exp.description}</p>
              <div className="pt-4">{exp.node}</div>
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
