"use client";
import { useEffect, useState } from "react";
import Image from "next/image";

const IMG = {
  hero: "https://huntsvillearchamber.org/wp-content/uploads/2024/11/dsc_9468-enhanced-nr.jpg",
};

const tiers = [
  {
    name: "Individual / Nonprofit",
    price: "$50",
    period: "/ year",
    blurb: "For individuals, civic groups, and nonprofits who want to support Huntsville.",
    perks: ["Listed in member directory", "Chamber newsletter", "Invitations to mixers & events", "A voice in the community"],
    accent: false,
  },
  {
    name: "Small Business",
    price: "$125",
    period: "/ year",
    blurb: "For local shops, services, and sole proprietors growing in Madison County.",
    perks: ["Everything in Individual", "Enhanced directory listing", "Event promotion on our channels", "Networking & referrals", "Ribbon-cutting support"],
    accent: true,
  },
  {
    name: "Business / Corporate",
    price: "$300",
    period: "/ year",
    blurb: "For established businesses and employers investing in our region's future.",
    perks: ["Everything in Small Business", "Featured placement on homepage", "Logo on Chamber materials", "Priority event sponsorship", "Advocacy & economic development input"],
    accent: false,
  },
];

const benefits = [
  { t: "Visibility", d: "A searchable directory listing puts your business in front of residents and visitors looking for you." },
  { t: "Connection", d: "Mixers, ribbon cuttings, and events connect you with owners, leaders, and customers." },
  { t: "Advocacy", d: "We're a unified voice for local business with community and government partners." },
  { t: "Promotion", d: "We share your events and milestones across the Chamber's growing audience." },
];

export default function Membership() {
  const [open, setOpen] = useState(false);
  const [sent, setSent] = useState(false);
  const [tier, setTier] = useState("Small Business");

  function apply(selected) {
    if (selected) setTier(selected);
    setSent(false);
    setOpen(true);
  }

  // lock background scroll + close on Escape while modal is open
  useEffect(() => {
    if (!open) return;
    document.body.classList.add("no-scroll");
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.classList.remove("no-scroll");
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      {/* HERO */}
      <section className="relative flex min-h-[60vh] items-end overflow-hidden">
        <Image src={IMG.hero} alt="Huntsville business community" fill priority sizes="100vw" className="object-cover" />
        {/* layered scrim for legibility */}
        <div className="absolute inset-0 bg-gradient-to-t from-forest-950 via-forest-950/70 to-forest-950/25" />
        <div className="absolute inset-0 bg-gradient-to-r from-forest-950/80 via-forest-950/30 to-transparent" />
        <div className="relative mx-auto w-full max-w-site px-5 pb-16 pt-32 lg:px-8">
          <p className="eyebrow text-amber-400 text-shadow-strong"><span className="h-px w-8 bg-amber-400" /> Become a member</p>
          <h1 className="mt-4 max-w-3xl font-display text-5xl font-700 leading-[1.04] text-cream-100 text-shadow-strong lg:text-6xl text-balance">
            Join the Huntsville Area Chamber of Commerce.
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-cream-100/90 text-shadow-strong">
            Membership connects your business to the people, resources, and opportunities that help our
            community grow. Apply online in minutes — no phone tag, no waiting.
          </p>
          <div className="mt-8">
            <button onClick={() => apply()} className="btn-primary">Apply now</button>
          </div>
        </div>
      </section>

      {/* WHY JOIN */}
      <section className="topo bg-cream-100 py-24 lg:py-28">
        <div className="mx-auto max-w-site px-5 lg:px-8">
          <div className="reveal max-w-2xl">
            <p className="eyebrow"><span className="h-px w-8 bg-clay-500" /> Why join</p>
            <h2 className="mt-4 font-display text-4xl font-700 leading-tight text-forest-900 lg:text-5xl text-balance">
              Membership that works as hard as you do.
            </h2>
          </div>
          <div className="reveal mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {benefits.map((b) => (
              <div key={b.t} className="rounded-2xl border border-forest-900/10 bg-white p-6">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-forest-800 text-cream-100">
                  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 13l4 4L19 7"/></svg>
                </div>
                <h3 className="mt-4 font-display text-lg font-700 text-forest-800">{b.t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/65">{b.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TIERS */}
      <section className="bg-forest-900 py-24 text-cream-100 lg:py-28">
        <div className="mx-auto max-w-site px-5 lg:px-8">
          <div className="reveal mx-auto max-w-2xl text-center">
            <p className="eyebrow justify-center text-amber-400"><span className="h-px w-8 bg-amber-400" /> Membership levels</p>
            <h2 className="mt-4 font-display text-4xl font-700 leading-tight lg:text-5xl text-balance">Choose the level that fits.</h2>
            <p className="mt-4 text-cream-200/70">A proposed dues structure for the new Chamber — final levels confirmed by the board.</p>
          </div>

          <div className="reveal mt-14 grid gap-6 lg:grid-cols-3">
            {tiers.map((t) => (
              <div key={t.name} className={`flex flex-col rounded-3xl p-8 ${t.accent ? "bg-cream-100 text-ink ring-4 ring-amber-400" : "bg-forest-950/60 ring-1 ring-cream-100/10"}`}>
                {t.accent && <span className="mb-4 self-start rounded-full bg-amber-400 px-3 py-1 text-xs font-700 uppercase tracking-wide text-forest-900">Most popular</span>}
                <h3 className={`font-display text-xl font-700 ${t.accent ? "text-forest-900" : "text-cream-100"}`}>{t.name}</h3>
                <div className="mt-4 flex items-end gap-1">
                  <span className={`font-display text-5xl font-700 ${t.accent ? "text-forest-900" : "text-amber-400"}`}>{t.price}</span>
                  <span className={`pb-2 text-sm ${t.accent ? "text-ink/55" : "text-cream-200/60"}`}>{t.period}</span>
                </div>
                <p className={`mt-3 text-sm leading-relaxed ${t.accent ? "text-ink/70" : "text-cream-200/70"}`}>{t.blurb}</p>
                <ul className={`mt-6 flex-1 space-y-3 text-sm ${t.accent ? "text-ink/75" : "text-cream-200/80"}`}>
                  {t.perks.map((p) => (
                    <li key={p} className="flex gap-3">
                      <svg viewBox="0 0 24 24" className={`mt-0.5 h-4 w-4 shrink-0 ${t.accent ? "text-clay-500" : "text-amber-400"}`} fill="none" stroke="currentColor" strokeWidth="2.4"><path d="M5 13l4 4L19 7"/></svg>
                      {p}
                    </li>
                  ))}
                </ul>
                <button
                  onClick={() => apply(t.name)}
                  className={`mt-7 inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-semibold transition ${t.accent ? "bg-clay-500 text-cream-100 hover:bg-clay-600" : "border border-cream-100/30 text-cream-100 hover:bg-cream-100 hover:text-forest-900"}`}
                >
                  Select {t.name.split(" ")[0]}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CLOSING CTA */}
      <section className="topo bg-cream-200 py-24 lg:py-28">
        <div className="mx-auto max-w-3xl px-5 text-center lg:px-8">
          <div className="reveal">
            <h2 className="font-display text-4xl font-700 text-forest-900 lg:text-5xl text-balance">Finally — a real way to join online.</h2>
            <p className="mx-auto mt-4 max-w-xl text-lg text-ink/70">
              No more sending an email and waiting. Apply in a couple of minutes and a Chamber
              representative will follow up to welcome you.
            </p>
            <button onClick={() => apply()} className="btn-primary mt-8">Start your application</button>
          </div>
        </div>
      </section>

      {/* APPLY MODAL */}
      {open && (
        <div
          className="fixed inset-0 z-[100] flex items-start justify-center overflow-y-auto bg-forest-950/70 p-4 backdrop-blur-sm sm:items-center"
          onMouseDown={(e) => { if (e.target === e.currentTarget) setOpen(false); }}
        >
          <div className="relative my-8 w-full max-w-xl animate-fade-up rounded-3xl bg-white p-7 shadow-2xl sm:p-9">
            <button
              onClick={() => setOpen(false)}
              aria-label="Close"
              className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full bg-forest-900/5 text-forest-800 transition hover:bg-forest-900/10"
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 6l12 12M18 6L6 18"/></svg>
            </button>

            {sent ? (
              <div className="flex min-h-[300px] flex-col items-center justify-center text-center">
                <span className="flex h-16 w-16 items-center justify-center rounded-full bg-moss-300/40 text-forest-700">
                  <svg viewBox="0 0 24 24" className="h-8 w-8" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 13l4 4L19 7"/></svg>
                </span>
                <h3 className="mt-5 font-display text-3xl font-700 text-forest-900">Welcome aboard!</h3>
                <p className="mt-3 max-w-sm text-ink/65">
                  Thank you for applying to join the Huntsville Area Chamber of Commerce. A representative
                  will reach out to confirm your <strong>{tier}</strong> membership and next steps.
                </p>
                <button onClick={() => setOpen(false)} className="btn-ghost mt-7">Close</button>
              </div>
            ) : (
              <>
                <p className="eyebrow"><span className="h-px w-8 bg-clay-500" /> Membership application</p>
                <h2 className="mt-3 font-display text-2xl font-700 text-forest-900 sm:text-3xl">Join in minutes.</h2>
                <p className="mt-2 text-sm text-ink/65">Tell us a little about your business and we'll take care of the rest.</p>

                <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="mt-6 space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <F label="Business / Organization" name="biz" required />
                    <F label="Contact name" name="name" required />
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <F label="Email" name="email" type="email" required />
                    <F label="Phone" name="phone" type="tel" />
                  </div>
                  <F label="Business address" name="address" />
                  <div>
                    <label className="mb-1.5 block text-sm font-semibold text-forest-800">Membership level</label>
                    <select value={tier} onChange={(e) => setTier(e.target.value)} className="w-full rounded-xl border border-forest-900/15 bg-cream-100 px-4 py-3 text-ink focus:border-forest-600 focus:outline-none focus:ring-2 focus:ring-forest-600/30">
                      {tiers.map((t) => <option key={t.name}>{t.name}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="mb-1.5 block text-sm font-semibold text-forest-800">Tell us about your business <span className="font-normal text-ink/45">(optional)</span></label>
                    <textarea rows={3} className="w-full rounded-xl border border-forest-900/15 bg-cream-100 px-4 py-3 text-ink focus:border-forest-600 focus:outline-none focus:ring-2 focus:ring-forest-600/30" />
                  </div>
                  <button type="submit" className="btn-primary w-full">Submit application</button>
                  <p className="text-center text-xs text-ink/45">Demo form for the website preview — applications will route to the Chamber's inbox on launch.</p>
                </form>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
}

function F({ label, name, type = "text", required }) {
  return (
    <div>
      <label className="mb-1.5 block text-sm font-semibold text-forest-800">{label}{required && <span className="text-clay-500"> *</span>}</label>
      <input type={type} name={name} required={required} className="w-full rounded-xl border border-forest-900/15 bg-cream-100 px-4 py-3 text-ink focus:border-forest-600 focus:outline-none focus:ring-2 focus:ring-forest-600/30" />
    </div>
  );
}
