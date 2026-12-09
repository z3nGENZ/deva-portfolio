"use client";

import { useEffect } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";

export const MENU_LINKS: [string, string, string][] = [
  ["01", "Home", "/"],
  ["02", "Projects", "/projects"],
  ["03", "The Lab", "/experiments"],
  ["04", "About", "/about"],
  ["05", "Contact", "/contact"],
];

/** The full-screen menu, styled like the layers panel of the tool. Shared by the toolbar and the hero. */
export function ToolMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="tl-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          <div className="tl-menu-head">
            <span>
              deva<span className="dot">/</span> · Menu
            </span>
            <button type="button" onClick={onClose} aria-label="Close menu" className="tl-menu-close">
              <X size={18} aria-hidden="true" /> Close
            </button>
          </div>
          <nav className="tl-menu-links" aria-label="Pages">
            {MENU_LINKS.map(([n, label, href], i) => (
              <motion.div
                key={href}
                initial={{ y: 34, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.06 + i * 0.06, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              >
                <Link href={href} onClick={onClose}>
                  <span className="idx">{n}</span>
                  {label}
                  <span className="arr" aria-hidden="true">↗</span>
                </Link>
              </motion.div>
            ))}
          </nav>
          <div className="tl-menu-foot">
            <a href="mailto:z3nxyron@gmail.com">z3nxyron@gmail.com</a>
            <span>Bihar, India · Building in public</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
