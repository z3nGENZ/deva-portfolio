"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { buildScene, prepare } from "./build";
import { T } from "./T";
import { ToolMenu } from "./ToolMenu";
import "./tool.css";

const NAME = ["KESHAV", "KUMAR."];
const LOGO = "deva/";
const FILE = "keshav-kumar / portfolio-2026";
const NAV: [string, string][] = [
  ["Projects", "/projects"],
  ["Lab", "/experiments"],
  ["About", "/about"],
  ["Contact", "/contact"],
];
const STATS: { value: number; suffix: string; label: string; pad?: boolean }[] = [
  { value: 16, suffix: "", label: "Public repos" },
  { value: 87, suffix: "", label: "GitHub contributions" },
  { value: 4, suffix: "", label: "Flagship projects", pad: true },
];
const AGENTS = 20;
const LAYERS_COUNT = 231;

/** a long name shrinks to fit its column instead of running into the portrait */
function fitName(root: HTMLElement) {
  const name = root.querySelector<HTMLElement>(".name");
  const copy = root.querySelector<HTMLElement>(".copy");
  if (!name || !copy) return;
  name.style.fontSize = "";
  const widest = Math.max(...[...name.children].map((s) => (s as HTMLElement).scrollWidth));
  if (widest > copy.clientWidth) name.style.fontSize = `${(parseFloat(getComputedStyle(name).fontSize) * copy.clientWidth) / widest}px`;
}

const LAYER_ROWS: [string, string][] = [
  ["T", "Hello"],
  ["T", "Name · H1"],
  ["T", "Role"],
  ["¶", "Intro"],
  ["▭", "Buttons"],
  ["▣", "Portrait"],
  ["#", "Numbers"],
];
const SECTION_ROWS: [string, string][] = [
  ["Selected work", "#work"],
  ["GitHub, live", "#github"],
  ["The Lab", "/experiments"],
  ["Projects", "/projects"],
  ["About", "/about"],
  ["Contact", "/contact"],
];

/**
 * The hero, laid out like a design tool with the file open: a Layers panel, the artboard with rulers, and an
 * Inspector with the numbers. When the page opens, a crowd of agent cursors builds the artboard live:
 * they type the name, scan the portrait in and count the numbers, then leave. Replay runs it again.
 */
export function ToolHero() {
  const root = useRef<HTMLElement>(null);
  const board = useRef<HTMLDivElement>(null);
  const [run, setRun] = useState(0);
  const [done, setDone] = useState(false);
  const [ready, setReady] = useState(false);
  const [size, setSize] = useState({ w: 0, h: 0 });
  const [menuOpen, setMenuOpen] = useState(false);

  // the Inspector shows the artboard's real size, live
  useEffect(() => {
    const ro = new ResizeObserver(([e]) => {
      setSize({ w: Math.round(e.contentRect.width), h: Math.round(e.contentRect.height) });
      if (root.current) fitName(root.current);
    });
    if (board.current) ro.observe(board.current);
    return () => ro.disconnect();
  }, []);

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
      fitName(el);
      ctx = gsap.context(() => {
        prepare(el);
        setReady(true);
        gsap.fromTo(".bg-grid", { opacity: 0 }, { opacity: 1, duration: 1.2, delay: 0.2 });
        const b = buildScene(el, {
          agents: [...el.querySelectorAll<HTMLElement>(".agent")],
          cluster: true,
          status: el.querySelector<HTMLElement>(".status"),
          layers: LAYERS_COUNT,
          every: 0.05,
          fillEvery: 0.11,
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
  }, [run]);

  return (
    <section
      className={`tl${ready ? "" : " pre"}${done ? " is-done" : ""}`}
      ref={root}
      data-scene=""
      aria-label="Keshav Kumar, creative developer and systems engineer"
    >
      {/* the toolbar */}
      <header className="nav">
        <Link className="logo" href="/" data-o="5" data-b="type" data-label="Logo">
          <T s={LOGO} />
          <span className="dot" aria-hidden="true">.</span>
        </Link>
        <span className="file" data-o="6" data-b="type" data-label="File">
          <T s={FILE} />
        </span>
        <nav className="links" data-o="7" data-b="fade" data-label="Nav · 4 links">
          {NAV.map(([l, href]) => (
            <Link key={l} href={href}>
              {l}
            </Link>
          ))}
        </nav>
        <Link className="talk" href="/contact" data-o="8" data-b="fade" data-label="Button">
          Let&apos;s talk <span aria-hidden="true">↗</span>
        </Link>
        <button type="button" className="menu-btn" onClick={() => setMenuOpen(true)} aria-expanded={menuOpen} aria-haspopup="dialog">
          Menu
        </button>
      </header>

      {/* the Layers panel */}
      <aside className="panel layers" aria-label="Layers">
        <p className="pn-h">
          <span>Layers</span>
          <span>{LAYER_ROWS.length + SECTION_ROWS.length + 1}</span>
        </p>
        <ul>
          <li className="ly frame" data-o="15" data-b="fade" data-label="Layer">
            <i>#</i>Hero
            <em>
              {size.w}×{size.h}
            </em>
          </li>
          {LAYER_ROWS.map(([ic, n], k) => (
            <li className={`ly sub${k === 1 ? " on" : ""}`} key={n} data-o="15" data-b="fade" data-label="Layer">
              <i>{ic}</i>
              {n}
            </li>
          ))}
          {SECTION_ROWS.map(([n, h]) => (
            <li className="ly frame shut" key={n} data-o="16" data-b="fade" data-label="Layer">
              {h.startsWith("#") ? (
                <a href={h}>
                  <i>#</i>
                  {n}
                </a>
              ) : (
                <Link href={h}>
                  <i>#</i>
                  {n}
                </Link>
              )}
            </li>
          ))}
        </ul>
      </aside>

      {/* the canvas: rulers and the artboard */}
      <div className="stage">
        <div className="ruler rx" aria-hidden="true">
          {Array.from({ length: 16 }, (_, i) => (
            <span key={i} style={{ left: i * 100 }}>
              {i * 100}
            </span>
          ))}
        </div>
        <div className="ruler ry" aria-hidden="true">
          {Array.from({ length: 10 }, (_, i) => (
            <span key={i} style={{ top: i * 100 }}>
              {i * 100}
            </span>
          ))}
        </div>
        <div className="board" ref={board}>
          <span className="board-tag" aria-hidden="true">
            Hero — <span className="on-d">Desktop</span>
            <span className="on-m">Mobile</span>
          </span>
          <div className="bg-grid" aria-hidden="true" />
          <div className="portrait" data-o="3" data-b="scan" data-label="Image · 3:4">
            <span className="obj-tag" aria-hidden="true">portrait.webp · 1402×1122</span>
            {/* eslint-disable-next-line @next/next/no-img-element -- a plain img keeps the scan reveal simple */}
            <img src="/images/portrait.webp" alt="Keshav Kumar, black and white portrait" />
          </div>
          <span className="board-meta" aria-hidden="true">Artboard 01 · Home · Built on Linux</span>
          <div className="copy">
            <p className="hello" data-o="4" data-b="type" data-label="Text">
              <T s="Hello, I'm" />
            </p>
            <h1 className="name">
              <span className="n1" data-o="1" data-b="type" data-label="H1">
                <T s={NAME[0]} />
              </span>
              <span className="n2" data-o="2" data-b="type" data-label="H1">
                <T s={NAME[1]} />
              </span>
            </h1>
            <p className="role" data-o="9" data-b="type" data-label="Label">
              <T s="Creative developer / Systems engineer" />
            </p>
            <p className="intro" data-o="10" data-b="fade" data-label="Paragraph">
              I engineer digital experiences, explore systems and create tools at the intersection of technology and creativity.
            </p>
            <div className="ctas" data-o="11" data-b="fade" data-label="Buttons">
              <Link className="btn" href="/projects">
                View projects <span aria-hidden="true">→</span>
              </Link>
              <a className="link" href="/assets/resume.pdf">
                Download CV
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* the Inspector */}
      <aside className="panel inspect" aria-label="Inspector">
        <p className="pn-h">
          <span>Inspector</span>
          <span>Design</span>
        </p>
        <div className="grp frame-grp" data-o="13" data-b="fade" data-label="Frame">
          <p className="g-h">Frame</p>
          <div className="fields">
            <span>
              <i>W</i>
              {size.w}
            </span>
            <span>
              <i>H</i>
              {size.h}
            </span>
            <span>
              <i>X</i>0
            </span>
            <span>
              <i>Y</i>0
            </span>
          </div>
          <p className="fill">
            <b />
            #050505<em>100%</em>
          </p>
        </div>
        <div className="grp canvas-grp">
          <p className="g-h">Canvas</p>
          <div className="fields">
            <span><i>Layers</i>231</span>
            <span><i>Grid</i>22px</span>
            <span><i>Zoom</i>100%</span>
            <span><i>Agents</i>20</span>
          </div>
        </div>
        <div className="grp">
          <p className="g-h">Numbers</p>
          <ul className="stats">
            {STATS.map((s) => (
              <li key={s.label} data-o="12" data-b="count" data-label="Stat">
                <b data-n={s.value} data-suffix={s.suffix} data-pad={s.pad ? "2" : ""}>
                  {s.pad ? String(s.value).padStart(2, "0") : s.value}
                  {s.suffix}
                </b>
                <span>{s.label}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="grp mt-auto">
          <p className="g-h">Status</p>
          <span className="avail" data-o="14" data-b="fade" data-label="Badge">
            <i />
            Building in public
          </span>
        </div>
      </aside>

      <footer className="foot">
        <span className="coords" data-o="17" data-b="type" data-label="Meta">
          <T s="Bihar, India · In the open" />
        </span>
        <span className="scroll" data-o="18" data-b="fade" data-label="Hint">
          Scroll ↓
        </span>
        <span className="ver" data-o="19" data-b="type" data-label="Meta">
          <T s="100% · © 2026 · v7.0" />
        </span>
      </footer>

      {/* the agents and their status */}
      <div className="agents" aria-hidden="true">
        {Array.from({ length: AGENTS }, (_, i) => (
          <div className={`agent${i % 3 === 2 ? " inv" : ""}`} key={i}>
            <span className="ripple" />
            <svg viewBox="0 0 24 24" width="16" height="16">
              <path d="M4 2.5l15 8.2-6.6 1.6-3.1 6.9z" />
            </svg>
            {i % 2 === 0 && <span className="tag">agent·{String(i + 1).padStart(2, "0")}</span>}
          </div>
        ))}
      </div>
      <div className="status" aria-live="polite">
        <i />
        <span className="st-text">Scanning page…</span>
        <span className="st-bar">
          <b />
        </span>
      </div>

      <ToolMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
      <button
        type="button"
        className={`replay${done ? " on" : ""}`}
        onClick={() => {
          setDone(false);
          setRun((r) => r + 1);
        }}
      >
        <span aria-hidden="true">↺</span> Replay the build
      </button>
    </section>
  );
}
