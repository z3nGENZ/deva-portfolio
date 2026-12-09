"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";
import Magnetic from "@/components/transitions/Magnetic";

const LINKS = [
  { href: "/", label: "Home", index: "01" },
  { href: "/projects", label: "Projects", index: "02" },
  { href: "/experiments", label: "Experiments", index: "03" },
  { href: "/about", label: "About", index: "04" },
  { href: "/contact", label: "Contact", index: "05" },
];

function Clock() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      timeZone: "Asia/Kolkata",
    });
    const update = () => setTime(fmt.format(new Date()));
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, []);
  return <span className="tabular-nums">{time} IST</span>;
}

/**
 * Corner-based navigation: wordmark top-left, clock + menu top-right.
 * The menu opens a full-screen overlay with oversized staggered links.
 * Fully keyboard operable (Esc closes, focus returns to the button).
 */
export default function Nav() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const buttonRef = useRef<HTMLButtonElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);

  const close = useCallback(() => {
    setOpen(false);
    buttonRef.current?.focus();
  }, []);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    firstLinkRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open, close]);


  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-0 z-[110] flex items-start justify-between p-5 md:p-8">
        <Link
          href="/"
          className="pointer-events-auto font-display text-xl font-bold tracking-tight text-bone"
          aria-label="DEVA home page"
        >
          DEVA<span className="text-signal">.</span>
        </Link>
        <div className="pointer-events-auto flex items-center gap-5 md:gap-8">
          <span className="label hidden items-center gap-2 sm:flex">
            <span className="pulse-dot inline-block h-1.5 w-1.5 rounded-full bg-signal" aria-hidden="true" />
            <Clock />
          </span>
          <Magnetic>
            <button
              ref={buttonRef}
              type="button"
              onClick={() => setOpen(true)}
              aria-expanded={open}
              aria-haspopup="dialog"
              className="border border-line-strong bg-void/60 px-5 py-2.5 font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-bone backdrop-blur transition-colors duration-200 hover:bg-bone hover:text-void"
            >
              Menu
            </button>
          </Magnetic>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            className="fixed inset-0 z-[125] flex flex-col bg-carbon"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex items-start justify-between p-5 md:p-8">
              <span className="label">Navigation</span>
              <button
                type="button"
                onClick={close}
                aria-label="Close menu"
                className="flex items-center gap-2 border border-line-strong px-4 py-2.5 font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-bone transition-colors duration-200 hover:bg-bone hover:text-void"
              >
                Close <X size={14} aria-hidden="true" />
              </button>
            </div>
            <nav className="flex flex-1 flex-col justify-center px-5 md:px-8" aria-label="Primary">
              <ul>
                {LINKS.map((link, i) => {
                  const active = pathname === link.href;
                  return (
                    <motion.li
                      key={link.href}
                      initial={{ y: 44, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ delay: 0.15 + i * 0.06, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                      className="hairline-b last:border-b-0"
                    >
                      <Link
                        ref={i === 0 ? firstLinkRef : undefined}
                        href={link.href}
                        onClick={() => setOpen(false)}
                        aria-current={active ? "page" : undefined}
                        className="group flex items-baseline gap-4 py-3 md:gap-8 md:py-4"
                      >
                        <span className="font-mono text-xs text-signal">{link.index}</span>
                        <span
                          className={`font-display text-5xl font-bold uppercase leading-none tracking-tight transition-colors duration-200 group-hover:text-signal md:text-7xl ${
                            active ? "text-signal" : "text-bone"
                          }`}
                        >
                          {link.label}
                        </span>
                        <ArrowUpRight
                          className="ml-auto shrink-0 text-fog opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                          size={30}
                          aria-hidden="true"
                        />
                      </Link>
                    </motion.li>
                  );
                })}
              </ul>
            </nav>
            <div className="flex flex-wrap items-center justify-between gap-3 p-5 md:p-8">
              <span className="label">Linux, Android, security and AI</span>
              <a className="label transition-colors hover:text-signal" href="mailto:z3nxyron@gmail.com">
                z3nxyron@gmail.com
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
