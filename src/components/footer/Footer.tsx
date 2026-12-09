import Link from "next/link";
import { ArrowUp, ArrowUpRight } from "lucide-react";

export default function Footer() {
  return (
    <footer className="hairline-t relative overflow-hidden">
      <div className="flex flex-col gap-10 px-5 py-14 md:px-8 md:py-20">
        <div className="flex flex-wrap items-start justify-between gap-8">
          <div>
            <p className="label mb-3">Next step</p>
            <Link
              href="/contact"
              className="font-display text-4xl font-bold uppercase leading-none tracking-tight text-bone transition-colors duration-200 hover:text-signal md:text-6xl"
            >
              Let&apos;s build
              <br />
              something real
            </Link>
          </div>
          <div className="flex gap-14">
            <nav aria-label="Footer">
              <p className="label mb-4">Sitemap</p>
              <ul className="space-y-2.5 text-[15px] text-fog">
                <li><Link className="transition-colors hover:text-bone" href="/projects">Projects</Link></li>
                <li><Link className="transition-colors hover:text-bone" href="/experiments">Experiments</Link></li>
                <li><Link className="transition-colors hover:text-bone" href="/about">About</Link></li>
                <li><Link className="transition-colors hover:text-bone" href="/contact">Contact</Link></li>
              </ul>
            </nav>
            <div>
              <p className="label mb-4">Elsewhere</p>
              <ul className="space-y-2.5 text-[15px] text-fog">
                <li>
                  <a className="flex items-center gap-2 transition-colors hover:text-bone" href="mailto:z3nxyron@gmail.com">
                    Email <ArrowUpRight size={13} aria-hidden="true" />
                  </a>
                </li>
                <li>
                  <a className="flex items-center gap-2 transition-colors hover:text-bone" href="https://github.com/z3nGENZ" target="_blank" rel="noopener noreferrer">
                    GitHub <ArrowUpRight size={13} aria-hidden="true" />
                  </a>
                </li>
                <li>
                  <a className="flex items-center gap-2 transition-colors hover:text-bone" href="https://youtube.com/@AICodderYT" target="_blank" rel="noopener noreferrer">
                    YouTube <ArrowUpRight size={13} aria-hidden="true" />
                  </a>
                </li>
                <li>
                  <a className="flex items-center gap-2 transition-colors hover:text-bone" href="https://instagram.com/_k3rex" target="_blank" rel="noopener noreferrer">
                    Instagram <ArrowUpRight size={13} aria-hidden="true" />
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <span className="label">© <span suppressHydrationWarning>{new Date().getFullYear()}</span> DEVA. Built on Linux, in the open.</span>
          <span className="label hidden md:block">No trackers. No cookies. Just the work.</span>
          <a
            href="#main"
            className="flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-fog transition-colors hover:text-signal"
          >
            Back to top <ArrowUp size={13} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
