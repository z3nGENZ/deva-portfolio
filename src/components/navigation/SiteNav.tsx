"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";

const LINKS = [
  { href: "/", label: "Home" },
  { href: "/projects", label: "Projects" },
  { href: "/experiments", label: "Lab" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

/** The whole chrome of the clean site: one quiet top bar, and a simple full-screen menu on phones. */
export default function SiteNav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    queueMicrotask(() => setOpen(false));
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open ]);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 border-b border-line bg-void/85 backdrop-blur-md">
        <div className="flex h-16 items-center justify-between px-5 md:px-8">
          <Link href="/" className="font-display text-[22px] font-bold tracking-tight text-bone" aria-label="DEVA, home">
            deva<span className="text-signal">/</span>
          </Link>
          <nav className="hidden items-center gap-9 md:flex" aria-label="Primary">
            {LINKS.slice(1).map((l) => (
              <Link
                key={l.href}
                href={l.href}
                aria-current={pathname === l.href ? "page" : undefined}
                className={`font-mono text-[11px] font-medium uppercase tracking-[0.18em] transition-colors hover:text-bone ${
                  pathname === l.href ? "text-bone underline decoration-signal decoration-2 underline-offset-8" : "text-fog"
                }`}
              >
                {l.label}
              </Link>
            ))}
            <Link
              href="/contact"
              className="inline-flex items-center gap-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-bone transition-colors hover:text-signal"
            >
              Let&apos;s talk <ArrowUpRight size={13} aria-hidden="true" />
            </Link>
          </nav>
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-expanded={open}
            aria-haspopup="dialog"
            className="inline-flex min-h-11 items-center px-2 font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-bone md:hidden"
          >
            Menu
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[70] flex flex-col bg-void"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
          >
            <div className="flex h-16 items-center justify-between border-b border-line px-5">
              <span className="font-display text-[22px] font-bold tracking-tight text-bone">
                deva<span className="text-signal">/</span>
              </span>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="inline-flex min-h-11 items-center gap-2 px-2 font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-bone"
              >
                <X size={16} aria-hidden="true" /> Close
              </button>
            </div>
            <nav className="flex flex-col gap-1 px-5 py-10" aria-label="Menu">
              {LINKS.map((l, i) => (
                <motion.div
                  key={l.href}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 + i * 0.05, duration: 0.35 }}
                >
                  <Link
                    href={l.href}
                    aria-current={pathname === l.href ? "page" : undefined}
                    className="group flex items-baseline gap-4 py-2"
                  >
                    <span className="font-mono text-xs text-signal">0{i + 1}</span>
                    <span
                      className={`font-display text-5xl font-bold uppercase leading-none tracking-tight transition-colors group-hover:text-signal ${
                        pathname === l.href ? "text-signal" : "text-bone"
                      }`}
                    >
                      {l.label}
                    </span>
                  </Link>
                </motion.div>
              ))}
            </nav>
            <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-line px-5 py-6">
              <a href="mailto:z3nxyron@gmail.com" className="font-mono text-xs tracking-[0.08em] text-fog">
                z3nxyron@gmail.com
              </a>
              <span className="font-mono text-xs tracking-[0.08em] text-smoke">Bihar, India. Building in public.</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
