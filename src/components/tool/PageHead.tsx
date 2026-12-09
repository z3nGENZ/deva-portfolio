/**
 * A clean page header: a small label, a very large title, one honest paragraph, and a quiet row of
 * facts. No frames, no panels, nothing that floats. Same props the pages already pass.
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
  return (
    <header className="px-5 pt-32 md:px-8 md:pt-44">
      <p className="label flex items-center gap-2.5">
        <span className="h-1.5 w-1.5 rotate-45 bg-signal" aria-hidden="true" />
        {label}
      </p>
      <h1
        className="mt-7 font-display font-bold uppercase leading-[0.88] tracking-tight text-bone"
        style={{ fontSize: "clamp(3.4rem, 10vw, 9rem)", fontVariationSettings: '"wdth" 72' }}
      >
        {title.map((line) => (
          <span key={line} className="block">
            {line}
          </span>
        ))}
      </h1>
      {sub && <p className="mt-8 max-w-xl text-[17px] leading-relaxed text-fog">{sub}</p>}
      {(aside || meta) && (
        <div className="mt-12 flex flex-wrap gap-x-14 gap-y-6 border-t border-line pt-7">
          {aside
            ? aside.map(([k, v]) => (
                <div key={k}>
                  <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-smoke">{k}</p>
                  <p className="mt-1.5 font-display text-xl font-bold text-bone">{v}</p>
                </div>
              ))
            : meta!.map((m) => (
                <span key={m} className="font-mono text-[11px] uppercase tracking-[0.14em] text-fog">
                  {m}
                </span>
              ))}
        </div>
      )}
    </header>
  );
}
