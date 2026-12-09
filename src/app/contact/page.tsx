"use client";

import { useState } from "react";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import Magnetic from "@/components/transitions/Magnetic";
import { PageHead } from "@/components/tool/PageHead";
import { BuildSection } from "@/components/tool/BuildSection";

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
    <div className="pb-28">
      <PageHead
        label="Contact"
        title={["Get in", "touch."]}
        sub="Project ideas, systems questions, collaboration, or a bug you found in the lab. The channel is open. Fastest response is email; I usually reply within a day."
        aside={[["Fastest", "Email"], ["GitHub", "z3nGENZ"], ["Timezone", "IST, UTC+5:30"]]}
      />

      <div className="px-5 md:px-8">
        <div className="mt-16 grid gap-14 lg:grid-cols-12">
          <BuildSection label="Channels" className="lg:col-span-5">
            <Magnetic>
              <a
                href={`mailto:${EMAIL}`}
                data-b="fade"
                data-o="1"
                data-label="Email address"
                className="group inline-flex items-center gap-3 font-display text-3xl font-bold tracking-tight text-bone transition-colors hover:text-signal md:text-4xl"
              >
                <span className="break-all">{EMAIL}</span>
              </a>
            </Magnetic>
            <ul
              className="mt-12 space-y-px border border-line bg-line"
              aria-label="Social links"
              data-b="fade"
              data-o="2"
              data-label="Channels"
            >
              {[
                { label: "GitHub", handle: "z3nGENZ, all the code", href: "https://github.com/z3nGENZ" },
                { label: "YouTube", handle: "AI Codder", href: "https://youtube.com/@AICodderYT" },
                { label: "Instagram", handle: "@_k3rex", href: "https://instagram.com/_k3rex" },
              ].map(({ label, handle, href }) => (
                <li key={label} className="bg-void">
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-label="Channel"
                    className="group flex items-center gap-4 px-5 py-4 transition-colors hover:bg-carbon"
                  >
                    <span className="font-display text-lg font-bold uppercase tracking-tight text-bone">{label}</span>
                    <span className="text-sm text-fog">{handle}</span>
                    <ArrowUpRight size={16} className="ml-auto text-fog transition-colors group-hover:text-signal" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
            <p className="label mt-10" data-b="fade" data-o="3" data-label="Location">
              Bihar, India. Working worldwide, in the open.
            </p>
          </BuildSection>

          <div className="lg:col-span-7">
            <BuildSection label="Message form">
              <form
                onSubmit={submit}
                noValidate
                data-b="fade"
                data-o="1"
                data-label="Contact form"
                className="border border-line bg-panel"
                aria-label="Contact form"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-6 py-4 md:px-9">
                  <p className="label">Direct transmission</p>
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-smoke">Mailto, no backend</p>
                </div>
                <div className="p-6 md:p-9">
                  <p className="mb-8 text-sm leading-relaxed text-fog">
                    This form has no backend and stores nothing: on send, it opens your own
                    email app with the message pre-filled. Nothing leaves your device until
                    you press send there.
                  </p>
                  <div className="grid gap-6 sm:grid-cols-2">
                    <div data-label="Name field">
                      <div className="mb-2 flex items-baseline justify-between gap-4">
                        <label htmlFor="cf-name" className="label">Your name</label>
                        <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-smoke">Text, required</span>
                      </div>
                      <input id="cf-name" className="field" type="text" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} aria-invalid={!!errors.name} aria-describedby={errors.name ? "cf-name-err" : undefined} />
                      {errors.name && <p id="cf-name-err" role="alert" className="mt-2 text-sm text-signal">{errors.name}</p>}
                    </div>
                    <div data-label="Email field">
                      <div className="mb-2 flex items-baseline justify-between gap-4">
                        <label htmlFor="cf-email" className="label">Your email</label>
                        <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-smoke">Email, required</span>
                      </div>
                      <input id="cf-email" className="field" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} aria-invalid={!!errors.email} aria-describedby={errors.email ? "cf-email-err" : undefined} />
                      {errors.email && <p id="cf-email-err" role="alert" className="mt-2 text-sm text-signal">{errors.email}</p>}
                    </div>
                  </div>
                  <div className="mt-6" data-label="Message field">
                    <div className="mb-2 flex items-baseline justify-between gap-4">
                      <label htmlFor="cf-msg" className="label">Message</label>
                      <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-smoke">Long text, 10 characters or more</span>
                    </div>
                    <textarea id="cf-msg" className="field min-h-36 resize-y" value={message} onChange={(e) => setMessage(e.target.value)} aria-invalid={!!errors.message} aria-describedby={errors.message ? "cf-msg-err" : undefined} />
                    {errors.message && <p id="cf-msg-err" role="alert" className="mt-2 text-sm text-signal">{errors.message}</p>}
                  </div>
                  <div className="mt-8 flex flex-wrap items-center gap-5">
                    <Magnetic>
                      <button
                        type="submit"
                        data-label="Send button"
                        className="inline-flex items-center gap-2 bg-bone px-8 py-4 font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-void transition-colors duration-200 hover:bg-signal"
                      >
                        Send via email <ArrowUpRight size={14} aria-hidden="true" />
                      </button>
                    </Magnetic>
                    {sent && (
                      <div role="status" data-label="Success" className="flex items-start gap-3 border border-line bg-panel p-4">
                        <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-signal" aria-hidden="true" />
                        <p className="text-sm leading-relaxed text-fog">
                          <span className="font-medium text-bone">Almost done.</span> Your email app should
                          now be open with the message ready to go. Just press send there and I will get it.
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </form>
            </BuildSection>
          </div>
        </div>
      </div>
    </div>
  );
}
