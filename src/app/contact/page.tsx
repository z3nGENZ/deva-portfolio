"use client";


import { useState } from "react";
import { ArrowUpRight, CheckCircle2, Camera, FolderGit2, Mail, Play } from "lucide-react";
import Magnetic from "@/components/transitions/Magnetic";

const EMAIL = "z3nxyron@gmail.com";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sent, setSent] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs: Record<string, string> = {};
    if (name.trim().length < 2) errs.name = "Please enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errs.email = "Please enter a valid email address.";
    if (message.trim().length < 10) errs.message = "Your message needs at least 10 characters.";
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;
    const subject = encodeURIComponent(`Portfolio contact from ${name.trim()}`);
    const body = encodeURIComponent(`${message.trim()}\n\nFrom ${name.trim()} (${email})`);
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
    setSent(true);
  };

  return (
    <div className="px-5 pb-28 pt-32 md:px-8 md:pt-40">
      <header data-reveal>
        <p className="label mb-5">Transmission channel is open</p>
        <h1 className="font-display text-[clamp(3rem,10vw,7.5rem)] font-bold uppercase leading-[0.85] tracking-tight text-bone">
          Contact<span className="text-signal">.</span>
        </h1>
        <p className="mt-7 max-w-xl text-[17px] leading-relaxed text-fog">
          Project ideas, systems questions, collaboration, or a bug you found in the
          lab. The channel is open. Fastest response is email; I usually reply
          within a day.
        </p>
      </header>

      <div className="mt-16 grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5" data-reveal>
          <Magnetic>
            <a
              href={`mailto:${EMAIL}`}
              className="group inline-flex items-center gap-3 font-display text-3xl font-bold tracking-tight text-bone transition-colors hover:text-signal md:text-4xl"
            >
              <Mail className="shrink-0" aria-hidden="true" />
              <span className="break-all">{EMAIL}</span>
            </a>
          </Magnetic>
          <ul className="mt-12 space-y-px border border-line bg-line" aria-label="Social links">
            {[
              { label: "GitHub", handle: "z3nGENZ, all the code", href: "https://github.com/z3nGENZ", Icon: FolderGit2 },
              { label: "YouTube", handle: "AI Codder", href: "https://youtube.com/@AICodderYT", Icon: Play },
              { label: "Instagram", handle: "@_k3rex", href: "https://instagram.com/_k3rex", Icon: Camera },
            ].map(({ label, handle, href, Icon }) => (
              <li key={label} className="bg-void">
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-4 px-5 py-4 transition-colors hover:bg-carbon"
                >
                  <Icon size={19} className="text-fog transition-colors group-hover:text-signal" aria-hidden="true" />
                  <span className="font-display text-lg font-bold uppercase tracking-tight text-bone">{label}</span>
                  <span className="text-sm text-fog">{handle}</span>
                  <ArrowUpRight size={16} className="ml-auto text-fog transition-colors group-hover:text-signal" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
          <p className="label mt-10">Bihar, India. Working worldwide, in the open.</p>
        </div>

        <div className="lg:col-span-7" data-reveal>
          <form onSubmit={submit} noValidate className="border border-line bg-panel p-6 md:p-9" aria-label="Contact form">
            <p className="label mb-2">Direct Transmission</p>
            <p className="mb-8 text-sm leading-relaxed text-fog">
              This form has no backend and stores nothing: on send, it opens your own
              email app with the message pre-filled. Nothing leaves your device until
              you press send there.
            </p>
            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <label htmlFor="cf-name" className="label mb-2 block">Your name</label>
                <input id="cf-name" className="field" type="text" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} aria-invalid={!!errors.name} aria-describedby={errors.name ? "cf-name-err" : undefined} />
                {errors.name && <p id="cf-name-err" role="alert" className="mt-2 text-sm text-signal">{errors.name}</p>}
              </div>
              <div>
                <label htmlFor="cf-email" className="label mb-2 block">Your email</label>
                <input id="cf-email" className="field" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} aria-invalid={!!errors.email} aria-describedby={errors.email ? "cf-email-err" : undefined} />
                {errors.email && <p id="cf-email-err" role="alert" className="mt-2 text-sm text-signal">{errors.email}</p>}
              </div>
            </div>
            <div className="mt-6">
              <label htmlFor="cf-msg" className="label mb-2 block">Message</label>
              <textarea id="cf-msg" className="field min-h-36 resize-y" value={message} onChange={(e) => setMessage(e.target.value)} aria-invalid={!!errors.message} aria-describedby={errors.message ? "cf-msg-err" : undefined} />
              {errors.message && <p id="cf-msg-err" role="alert" className="mt-2 text-sm text-signal">{errors.message}</p>}
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-5">
              <Magnetic>
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 bg-bone px-8 py-4 font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-void transition-colors duration-200 hover:bg-signal"
                >
                  Send via email <ArrowUpRight size={14} aria-hidden="true" />
                </button>
              </Magnetic>
              {sent && (
                <div role="status" className="flex items-start gap-3 border border-line bg-panel p-4">
                  <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-signal" aria-hidden="true" />
                  <p className="text-sm leading-relaxed text-fog">
                    <span className="font-medium text-bone">Almost done.</span> Your email app should
                    now be open with the message ready to go. Just press send there and I will get it.
                  </p>
                </div>
              )}
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
