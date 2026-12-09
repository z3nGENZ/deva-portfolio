import type { Metadata } from "next";
import { PageHead } from "@/components/tool/PageHead";
import { BuildSection } from "@/components/tool/BuildSection";
import { T } from "@/components/tool/T";
import ParticlePlayground from "@/experiments/ParticlePlayground";
import ShaderPlayground from "@/experiments/ShaderPlayground";
import ObjectLab from "@/experiments/ObjectLab";
import TypographyDistortion from "@/experiments/TypographyDistortion";
import CursorPhysics from "@/experiments/CursorPhysics";
import GenerativeArt from "@/experiments/GenerativeArt";
import type { Experiment } from "@/types";

export const metadata: Metadata = {
  title: "The Lab",
  description:
    "Six working interactive experiments by DEVA: particles, live GLSL shaders, a 3D object laboratory, typography distortion, cursor physics and generative art. Every one of them runs in your browser.",
};

const EXPERIMENTS: (Experiment & { node: React.ReactNode })[] = [
  {
    id: "particles",
    index: "01",
    title: "Particle Playground",
    description: "A field of drifting particles with a pointer-sized weather system. Switch the force, change the population.",
    tech: "Canvas 2D, pointer events",
    node: <ParticlePlayground />,
  },
  {
    id: "shader",
    index: "02",
    title: "Shader Experiment",
    description: "A fragment shader running live on your GPU: layered sine octaves you can slow down, complicate and recolour.",
    tech: "WebGL, GLSL",
    node: <ShaderPlayground />,
  },
  {
    id: "object-lab",
    index: "03",
    title: "3D Object Laboratory",
    description: "One object, dissected. Swap its geometry, strip it to wireframe, change the material, stop the spin.",
    tech: "Three.js, React Three Fiber",
    node: <ObjectLab />,
  },
  {
    id: "typography",
    index: "04",
    title: "Typography Distortion",
    description: "Display type with a force field. The letters of DISTORT scatter from your pointer and settle back like springs.",
    tech: "Pointer physics, rAF springs",
    node: <TypographyDistortion />,
  },
  {
    id: "cursor-physics",
    index: "05",
    title: "Cursor Physics",
    description: "Orbs under gravity in a box. Your pointer repels them; a click drops a new one into the arena.",
    tech: "Canvas 2D, Newtonian toy physics",
    node: <CursorPhysics />,
  },
  {
    id: "generative",
    index: "06",
    title: "Generative Visual Art",
    description: "A flow field grown from a single seed. Regenerate it, recolour it, download the frame as a PNG and keep it.",
    tech: "Seeded PRNG, Canvas 2D",
    node: <GenerativeArt />,
  },
];

export default function ExperimentsPage() {
  return (
    <div className="pb-28">
      <PageHead
        label="The Lab"
        title={["The", "Lab."]}
        sub="Six experiments, and every one of them is a small working machine. Not a screenshot, not a demo video. Touch them, tune them, break them. That is what they are for."
        aside={[["Experiments", "06"], ["Rendering", "Canvas, WebGL"], ["Tracking", "None"]]}
      />

      <div className="mt-20 space-y-16 px-5 md:px-8">
        {EXPERIMENTS.map((exp) => (
          <section key={exp.id} id={exp.id} aria-labelledby={`${exp.id}-h`} className="scroll-mt-28" data-label={exp.title}>
            {/* the frame tag, like the name tab above an artboard on a canvas */}
            <div className="mb-2 flex items-baseline justify-between gap-3 font-mono text-[11px] uppercase tracking-[0.14em] text-smoke">
              <span>Frame {exp.index}</span>
              <span>{exp.tech}</span>
            </div>
            <div className="border border-line frame-dots">
              <BuildSection label={exp.title} className="border-b border-line px-5 py-5">
                <h2
                  id={`${exp.id}-h`}
                  className="font-display text-2xl font-bold uppercase tracking-tight text-bone md:text-3xl"
                >
                  <span className="inline-block" data-b="type" data-label="Heading" data-o="1">
                    <T s={exp.title} />
                  </span>
                </h2>
                <p className="mt-3 max-w-2xl leading-relaxed text-fog" data-b="fade" data-label="Paragraph" data-o="2">
                  {exp.description}
                </p>
              </BuildSection>
              <div className="pt-4">{exp.node}</div>
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
