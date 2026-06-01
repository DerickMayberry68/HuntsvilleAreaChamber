"use client";
import { useState } from "react";

export default function Contact() {
  const [sent, setSent] = useState(false);

  return (
    <>
      <section className="relative overflow-hidden bg-forest-900 pb-16 pt-36 text-cream-100 lg:pt-40">
        <div className="topo absolute inset-0 opacity-30" />
        <div className="relative mx-auto max-w-site px-5 lg:px-8">
          <p className="eyebrow text-amber-400"><span className="h-px w-8 bg-amber-400" /> Get in touch</p>
          <h1 className="mt-4 max-w-3xl font-display text-5xl font-700 leading-[1.05] lg:text-6xl text-balance">
            Any questions? Reach out.
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-cream-200/75">
            Whether you're a local business, a visitor, or someone looking to connect with our community,
            we're here to help.
          </p>
        </div>
      </section>

      <section className="topo bg-cream-100 py-24 lg:py-28">
        <div className="mx-auto grid max-w-site gap-14 px-5 lg:grid-cols-[1fr_1.2fr] lg:px-8">
          <div className="reveal">
            <h2 className="font-display text-3xl font-700 text-forest-900">Contact details</h2>
            <div className="mt-8 space-y-6">
              <a href="mailto:huntsvillearchamber@gmail.com" className="flex items-start gap-4 rounded-2xl border border-forest-900/10 bg-white p-5 transition hover:shadow-md">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-clay-500/15 text-clay-600">
                  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></svg>
                </span>
                <span>
                  <span className="block text-sm font-semibold uppercase tracking-wide text-forest-700">Email</span>
                  <span className="text-ink/75">huntsvillearchamber@gmail.com</span>
                </span>
              </a>
              <div className="flex items-start gap-4 rounded-2xl border border-forest-900/10 bg-white p-5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-clay-500/15 text-clay-600">
                  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 21s-7-5.5-7-11a7 7 0 1114 0c0 5.5-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/></svg>
                </span>
                <span>
                  <span className="block text-sm font-semibold uppercase tracking-wide text-forest-700">Location</span>
                  <span className="text-ink/75">Huntsville, Madison County, AR 72740</span>
                </span>
              </div>
              <div className="flex gap-3 pt-2">
                <a href="https://www.facebook.com/HuntsvilleARChamber/" target="_blank" rel="noreferrer" className="flex h-11 w-11 items-center justify-center rounded-full border border-forest-900/15 text-forest-800 transition hover:bg-forest-800 hover:text-cream-100">
                  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor"><path d="M13 22v-8h3l.5-4H13V8c0-1.1.3-1.9 2-1.9h1.6V2.6C16.2 2.5 15 2.4 13.7 2.4 11 2.4 9.2 4 9.2 7v3H6v4h3.2v8H13z"/></svg>
                </a>
                <a href="https://www.instagram.com/huntsville.arkansas/" target="_blank" rel="noreferrer" className="flex h-11 w-11 items-center justify-center rounded-full border border-forest-900/15 text-forest-800 transition hover:bg-forest-800 hover:text-cream-100">
                  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>
                </a>
              </div>
            </div>
          </div>

          <div className="reveal rounded-3xl border border-forest-900/10 bg-white p-8 shadow-sm lg:p-10">
            {sent ? (
              <div className="flex h-full min-h-[320px] flex-col items-center justify-center text-center">
                <span className="flex h-16 w-16 items-center justify-center rounded-full bg-moss-300/40 text-forest-700">
                  <svg viewBox="0 0 24 24" className="h-8 w-8" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 13l4 4L19 7"/></svg>
                </span>
                <h3 className="mt-5 font-display text-2xl font-700 text-forest-900">Thank you!</h3>
                <p className="mt-2 max-w-sm text-ink/65">We've received your message and will get back to you soon.</p>
              </div>
            ) : (
              <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="space-y-5">
                <h2 className="font-display text-2xl font-700 text-forest-900">Send us a message</h2>
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field label="Name" name="name" required />
                  <Field label="Email" name="email" type="email" required />
                </div>
                <Field label="Subject" name="subject" />
                <div>
                  <label className="mb-1.5 block text-sm font-semibold text-forest-800">Message</label>
                  <textarea required rows={5} className="w-full rounded-xl border border-forest-900/15 bg-cream-100 px-4 py-3 text-ink focus:border-forest-600 focus:outline-none focus:ring-2 focus:ring-forest-600/30" />
                </div>
                <button type="submit" className="btn-primary w-full">Send message</button>
                <p className="text-center text-xs text-ink/45">This demo form is for the new website preview. We'll wire it to the Chamber's inbox on launch.</p>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}

function Field({ label, name, type = "text", required }) {
  return (
    <div>
      <label className="mb-1.5 block text-sm font-semibold text-forest-800">{label}{required && <span className="text-clay-500"> *</span>}</label>
      <input type={type} name={name} required={required} className="w-full rounded-xl border border-forest-900/15 bg-cream-100 px-4 py-3 text-ink focus:border-forest-600 focus:outline-none focus:ring-2 focus:ring-forest-600/30" />
    </div>
  );
}
