"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { buildScene, prepare } from "./build";
import { T } from "./T";
import "./tool.css";

/**
 * A page header built like the hero's artboard: rulers, dot grid, and a crowd of agents that type the
 * title and fade the meta in when the page opens. Same build engine, smaller squad.
 */
export function PageHead({
  label,
  title,
  sub,
  meta,
  aside,
}: {
  label: string;
  title: string[];
  sub?: string;
  meta?: string[];
  aside?: [string, string][];
}) {
  const root = useRef<HTMLElement>(null);
  const [ready, setReady] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const el = root.current!;
    let ctx: gsap.Context | null = null;
    let killed = false;
    let layer: HTMLElement | null = null;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      queueMicrotask(() => {
        setReady(true);
        setDone(true);
      });
      return;
    }
    document.fonts.ready.then(() => {
      if (killed) return;
      ctx = gsap.context(() => {
        prepare(el);
        setReady(true);
        const b = buildScene(el, {
          count: 10,
          status: el.querySelector<HTMLElement>(".status"),
          label: label.toLowerCase(),
          layers: 84,
          every: 0.05,
          fillEvery: 0.12,
          onDone: () => setDone(true),
        });
        layer = b.layer;
      }, el);
    });
    return () => {
      killed = true;
      ctx?.revert();
      layer?.remove();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <section
      className={`tl ph${ready ? "" : " pre"}${done ? " is-done" : ""}`}
      ref={root}
      data-scene=""
      aria-label={label}
    >
      <div className="stage">
        <div className="ruler rx" aria-hidden="true">
          {Array.from({ length: 16 }, (_, i) => (
            <span key={i} style={{ left: i * 100 }}>
              {i * 100}
            </span>
          ))}
        </div>
        <div className="ruler ry" aria-hidden="true">
          {Array.from({ length: 6 }, (_, i) => (
            <span key={i} style={{ top: i * 100 }}>
              {i * 100}
            </span>
          ))}
        </div>
        <div className="board">
          <span className="board-tag" aria-hidden="true">
            {label} — Frame 01
          </span>
          <div className="bg-grid" aria-hidden="true" />
          <div className="ph-copy">
            <h1 className="ph-title">
              {title.map((line, i) => (
                <span key={line} data-o={2 + i} data-b="type" data-label="H1">
                  <T s={line} />
                </span>
              ))}
            </h1>
            {sub && (
              <p className="ph-sub" data-o="6" data-b="fade" data-label="Paragraph">
                {sub}
              </p>
            )}
            {aside && (
              <div className="ph-aside" data-o="5" data-b="fade" data-label="Readout">
                {aside.map(([k, v]) => (
                  <div className="row" key={k}>
                    <span className="k">{k}</span>
                    <span className="v">{v}</span>
                  </div>
                ))}
              </div>
            )}
            {meta && (
              <div className="ph-meta" data-o="7" data-b="fade" data-label="Meta">
                {meta.map((m) => (
                  <span key={m}>{m}</span>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
      <div className="status" aria-live="polite">
        <i />
        <span className="st-text">Scanning page…</span>
        <span className="st-bar">
          <b />
        </span>
      </div>
    </section>
  );
}
