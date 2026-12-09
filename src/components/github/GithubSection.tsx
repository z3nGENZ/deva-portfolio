"use client";

import { useEffect, useMemo, useState } from "react";
import { ArrowUpRight } from "lucide-react";

const USER = "z3nGENZ";
const LEVEL_COLORS = [
  "rgba(242,240,234,0.08)",
  "rgba(255,83,16,0.30)",
  "rgba(255,83,16,0.55)",
  "rgba(255,83,16,0.80)",
  "#FF5310",
];

interface ContributionDay {
  date: string;
  count: number;
  level: number;
}

interface Signal {
  text: string;
  when: string;
}

function timeAgo(iso: string): string {
  const seconds = Math.max(1, Math.floor((Date.now() - new Date(iso).getTime()) / 1000));
  if (seconds < 3600) return `${Math.max(1, Math.floor(seconds / 60))}m ago`;
  if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`;
  return `${Math.floor(seconds / 86400)}d ago`;
}

function describeEvent(event: {
  type: string;
  repo?: { name: string };
  created_at: string;
  payload?: {
    commits?: unknown[];
    release?: { tag_name?: string; name?: string };
    ref_type?: string;
    ref?: string | null;
    action?: string;
  };
}): Signal | null {
  const repo = (event.repo?.name ?? "").replace(`${USER}/`, "");
  if (!repo) return null;
  const p = event.payload ?? {};
  switch (event.type) {
    case "PushEvent": {
      const n = p.commits?.length ?? 0;
      return { text: `pushed ${n > 0 ? `${n} commit${n === 1 ? "" : "s"}` : "code"} to ${repo}`, when: timeAgo(event.created_at) };
    }
    case "ReleaseEvent":
      return { text: `released ${p.release?.tag_name ?? "a build"} of ${repo}`, when: timeAgo(event.created_at) };
    case "CreateEvent":
      return {
        text: p.ref_type === "repository" ? `created the ${repo} repository` : `created ${p.ref_type ?? "a ref"} ${p.ref ?? ""} in ${repo}`.trim(),
        when: timeAgo(event.created_at),
      };
    case "PublicEvent":
      return { text: `made ${repo} public`, when: timeAgo(event.created_at) };
    case "WatchEvent":
      return { text: `starred ${repo}`, when: timeAgo(event.created_at) };
    default:
      return null;
  }
}

export default function GithubSection() {
  const [days, setDays] = useState<ContributionDay[] | null>(null);
  const [total, setTotal] = useState<number | null>(null);
  const [repos, setRepos] = useState<number | null>(null);
  const [signals, setSignals] = useState<Signal[]>([]);
  const [signalIdx, setSignalIdx] = useState(0);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const [contribRes, userRes, eventsRes] = await Promise.allSettled([
          fetch(`https://github-contributions-api.jogruber.de/v4/${USER}?y=last`),
          fetch(`https://api.github.com/users/${USER}`),
          fetch(`https://api.github.com/users/${USER}/events/public?per_page=30`),
        ]);
        if (cancelled) return;
        if (contribRes.status === "fulfilled" && contribRes.value.ok) {
          const data = await contribRes.value.json();
          setDays(data.contributions as ContributionDay[]);
          setTotal(data.total?.lastYear ?? null);
        } else {
          setFailed(true);
        }
        if (userRes.status === "fulfilled" && userRes.value.ok) {
          const user = await userRes.value.json();
          setRepos(typeof user.public_repos === "number" ? user.public_repos : null);
        }
        if (eventsRes.status === "fulfilled" && eventsRes.value.ok) {
          const events = await eventsRes.value.json();
          const mapped = (Array.isArray(events) ? events : [])
            .map(describeEvent)
            .filter((s): s is Signal => s !== null);
          // shuffled on every visit — no two loads show the same order
          for (let i = mapped.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [mapped[i], mapped[j]] = [mapped[j], mapped[i]];
          }
          setSignals(mapped.slice(0, 8));
        }
      } catch {
        if (!cancelled) setFailed(true);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (signals.length < 2) return;
    const id = setInterval(() => setSignalIdx((i) => (i + 1) % signals.length), 4000);
    return () => clearInterval(id);
  }, [signals]);

  // last 26 weeks, aligned to Sundays, as columns of 7
  const weeks = useMemo(() => {
    if (!days) return [];
    const trimmed = days.slice(-182);
    const firstSunday = trimmed.findIndex((d) => new Date(`${d.date}T12:00:00`).getDay() === 0);
    const aligned = firstSunday > 0 ? trimmed.slice(firstSunday) : trimmed;
    const cols: ContributionDay[][] = [];
    for (let i = 0; i < aligned.length; i += 7) cols.push(aligned.slice(i, i + 7));
    return cols;
  }, [days]);

  if (failed) return null;

  const signal = signals[signalIdx];

  return (
    <section aria-label="GitHub activity" className="hairline-t px-5 py-24 md:px-8 md:py-36">
      <div className="mb-12 flex flex-wrap items-end justify-between gap-6" data-reveal>
        <div>
          <p className="label mb-5">SYS.02 — GitHub, Live</p>
          <h2 className="font-display text-5xl font-bold uppercase leading-[0.9] tracking-tight text-bone md:text-7xl">
            The Public<br />Record<span className="text-signal">.</span>
          </h2>
        </div>
        <p className="max-w-sm leading-relaxed text-fog">
          Every commit, in the open. This diagram is pulled live from GitHub — nothing staged, nothing
          screenshotted. When I build, it lights up.
        </p>
      </div>

      <div className="grid gap-px border border-line bg-line md:grid-cols-3" data-reveal>
        <div className="bg-void p-6 md:p-8">
          <p className="label mb-3">Public Repositories</p>
          <p className="font-display text-5xl font-bold text-bone">{repos ?? "—"}</p>
        </div>
        <div className="bg-void p-6 md:p-8">
          <p className="label mb-3">Contributions · Last Year</p>
          <p className="font-display text-5xl font-bold text-bone">{total ?? "—"}</p>
        </div>
        <div className="bg-void p-6 md:p-8">
          <p className="label mb-3">Latest Signal</p>
          {signal ? (
            <p key={signalIdx} className="font-mono text-[13px] leading-relaxed text-fog">
              <span className="text-signal">▸</span> {signal.text}{" "}
              <span className="text-smoke">· {signal.when}</span>
            </p>
          ) : (
            <p className="font-mono text-[13px] text-smoke">listening…</p>
          )}
        </div>
      </div>

      <div className="mt-px border border-t-0 border-line bg-void p-6 md:p-8" data-reveal>
        <div className="overflow-x-auto pb-2">
          {weeks.length > 0 ? (
            <div className="flex min-w-[640px] gap-[3px]" role="img" aria-label={`GitHub contribution diagram: ${total ?? ""} contributions in the last year`}>
              {weeks.map((week, wi) => (
                <div key={wi} className="flex flex-1 flex-col gap-[3px]">
                  {week.map((day) => (
                    <span
                      key={day.date}
                      title={`${day.count} contribution${day.count === 1 ? "" : "s"} · ${day.date}`}
                      className="aspect-square w-full min-w-[10px]"
                      style={{ background: LEVEL_COLORS[day.level] ?? LEVEL_COLORS[0] }}
                    />
                  ))}
                </div>
              ))}
            </div>
          ) : (
            <div className="flex min-w-[640px] gap-[3px]" aria-hidden="true">
              {Array.from({ length: 26 }).map((_, wi) => (
                <div key={wi} className="flex flex-1 flex-col gap-[3px]">
                  {Array.from({ length: 7 }).map((_, di) => (
                    <span key={di} className="aspect-square w-full min-w-[10px]" style={{ background: LEVEL_COLORS[0] }} />
                  ))}
                </div>
              ))}
            </div>
          )}
        </div>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-smoke">Last 26 weeks — one square, one day</p>
          <p className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-smoke" aria-hidden="true">
            Less
            {LEVEL_COLORS.map((c) => (
              <span key={c} className="inline-block h-[10px] w-[10px]" style={{ background: c }} />
            ))}
            More
          </p>
        </div>
      </div>

      <div className="mt-8" data-reveal>
        <a
          href={`https://github.com/${USER}`}
          target="_blank"
          rel="noreferrer"
          data-cursor="GitHub"
          className="group inline-flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-bone transition-colors hover:text-signal"
        >
          github.com/{USER}
          <ArrowUpRight size={14} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
