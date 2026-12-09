"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

/** A slim pill nav that appears once the hero has scrolled away. */
export function PillNav() {
  const [on, setOn] = useState(false);
  useEffect(() => {
    const f = () => setOn(scrollY > innerHeight * 0.85);
    f();
    addEventListener("scroll", f, { passive: true });
    return () => removeEventListener("scroll", f);
  }, []);
  return (
    <nav className={`deva-pill${on ? " on" : ""}`} aria-label="Sections" aria-hidden={!on}>
      <Link className="pn-logo" href="/" tabIndex={on ? 0 : -1}>
        deva<span style={{ color: "#ff5310" }}>/</span>
      </Link>
      <Link href="/projects" tabIndex={on ? 0 : -1}>
        Projects
      </Link>
      <Link href="/experiments" tabIndex={on ? 0 : -1}>
        Lab
      </Link>
      <Link href="/about" tabIndex={on ? 0 : -1}>
        About
      </Link>
      <Link className="pn-talk" href="/contact" tabIndex={on ? 0 : -1}>
        Let&apos;s talk ↗
      </Link>
    </nav>
  );
}
