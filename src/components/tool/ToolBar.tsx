"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ToolMenu } from "./ToolMenu";
import "./tool.css";

const FILES: Record<string, string> = {
  "/projects": "keshav-kumar / projects",
  "/experiments": "keshav-kumar / the-lab",
  "/about": "keshav-kumar / about",
  "/contact": "keshav-kumar / contact",
};

const LINKS: [string, string][] = [
  ["Projects", "/projects"],
  ["Lab", "/experiments"],
  ["About", "/about"],
  ["Contact", "/contact"],
];

/** The design tool's toolbar, at the top of every page except Home (whose hero carries its own). */
export function ToolBar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  return (
    <>
      <header className="tl-bar">
        <Link className="logo" href="/" aria-label="DEVA, home">
          deva<span className="dot">/</span>
        </Link>
        <span className="file">{FILES[pathname] ?? "keshav-kumar / portfolio-2026"}</span>
        <nav className="links" aria-label="Pages">
          {LINKS.map(([l, href]) => (
            <Link key={l} href={href} aria-current={pathname === href ? "page" : undefined} className={pathname === href ? "on" : undefined}>
              {l}
            </Link>
          ))}
        </nav>
        <Link className="talk" href="/contact">
          Let&apos;s talk <span aria-hidden="true">↗</span>
        </Link>
        <button type="button" className="menu-btn" onClick={() => setOpen(true)} aria-expanded={open} aria-haspopup="dialog">
          Menu
        </button>
      </header>
      <ToolMenu open={open} onClose={() => setOpen(false)} />
    </>
  );
}
