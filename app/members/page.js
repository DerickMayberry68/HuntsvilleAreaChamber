"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import { members, categories } from "@/data/members";

export default function Members() {
  const [query, setQuery] = useState("");
  const [active, setActive] = useState("All");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return members
      .filter((m) => (active === "All" ? true : m.category === active))
      .filter((m) =>
        q === ""
          ? true
          : (m.name + m.category + m.address).toLowerCase().includes(q)
      )
      .sort((a, b) => a.name.localeCompare(b.name));
  }, [query, active]);

  return (
    <>
      <section className="relative overflow-hidden bg-forest-900 pb-16 pt-36 text-cream-100 lg:pt-40">
        <div className="topo absolute inset-0 opacity-30" />
        <div className="relative mx-auto max-w-site px-5 lg:px-8">
          <p className="eyebrow text-amber-400"><span className="h-px w-8 bg-amber-400" /> Member directory</p>
          <h1 className="mt-4 max-w-3xl font-display text-5xl font-700 leading-[1.05] lg:text-6xl text-balance">
            The heart and soul of Huntsville.
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-cream-200/75">
            Entrepreneurs, small businesses, nonprofits, and community leaders dedicated to making our
            town a better place to live, work, and visit. Search or filter to find a member.
          </p>

          <div className="mt-9 max-w-xl">
            <div className="relative">
              <svg viewBox="0 0 24 24" className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-forest-900/40" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4-4"/></svg>
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search businesses, services, streets…"
                className="w-full rounded-full border border-cream-100/20 bg-cream-100 py-4 pl-12 pr-5 text-forest-900 placeholder:text-forest-900/40 focus:outline-none focus:ring-2 focus:ring-amber-400"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="sticky top-[68px] z-30 border-b border-forest-900/10 bg-cream-100/95 backdrop-blur">
        <div className="mx-auto max-w-site px-5 lg:px-8">
          <div className="flex gap-2 overflow-x-auto py-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => setActive(c)}
                className={`whitespace-nowrap rounded-full px-4 py-2 text-sm font-semibold transition ${
                  active === c
                    ? "bg-forest-800 text-cream-100"
                    : "bg-forest-800/5 text-forest-800 hover:bg-forest-800/10"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="topo min-h-[50vh] bg-cream-200 py-16 lg:py-20">
        <div className="mx-auto max-w-site px-5 lg:px-8">
          <p className="mb-8 text-sm font-semibold uppercase tracking-wide text-forest-700">
            {filtered.length} {filtered.length === 1 ? "member" : "members"}
            {active !== "All" && <span className="text-ink/50"> · {active}</span>}
          </p>

          {filtered.length === 0 ? (
            <div className="rounded-3xl border border-dashed border-forest-900/20 bg-white/50 p-16 text-center">
              <p className="font-display text-2xl font-700 text-forest-900">No members found</p>
              <p className="mt-2 text-ink/60">Try a different search or category.</p>
            </div>
          ) : (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((m) => (
                <article key={m.name} className="flex flex-col rounded-2xl border border-forest-900/10 bg-white p-6 transition hover:-translate-y-1 hover:shadow-lg">
                  <span className="self-start rounded-full bg-moss-300/40 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-forest-700">{m.category}</span>
                  <h3 className="mt-4 font-display text-xl font-700 leading-snug text-forest-900">{m.name}</h3>

                  <dl className="mt-4 space-y-3 text-sm text-ink/70">
                    <div className="flex gap-3">
                      <svg viewBox="0 0 24 24" className="mt-0.5 h-4 w-4 shrink-0 text-clay-500" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 21s-7-5.5-7-11a7 7 0 1114 0c0 5.5-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/></svg>
                      <dd>{m.address}</dd>
                    </div>
                    <div className="flex gap-3">
                      <svg viewBox="0 0 24 24" className="mt-0.5 h-4 w-4 shrink-0 text-clay-500" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>
                      <dd>{m.hours}</dd>
                    </div>
                  </dl>

                  <div className="mt-5 flex flex-wrap gap-2 border-t border-forest-900/10 pt-4">
                    <a href={`tel:${m.phone.replace(/[^0-9]/g, "")}`} className="inline-flex items-center gap-2 rounded-full bg-forest-800 px-4 py-2 text-xs font-semibold text-cream-100 transition hover:bg-forest-700">
                      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 4h4l2 5-3 2a12 12 0 005 5l2-3 5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z"/></svg>
                      {m.phone}
                    </a>
                    <a href={`https://www.google.com/maps/search/${encodeURIComponent(m.name + " Huntsville AR")}`} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-forest-900/15 px-4 py-2 text-xs font-semibold text-forest-800 transition hover:bg-forest-800/5">
                      Directions
                    </a>
                  </div>
                  {m.extra && <p className="mt-3 text-xs text-ink/45">{m.extra}</p>}
                </article>
              ))}
            </div>
          )}

          <div className="mt-16 rounded-3xl bg-forest-900 p-10 text-center text-cream-100 lg:p-14">
            <h2 className="font-display text-3xl font-700 lg:text-4xl text-balance">Not listed yet?</h2>
            <p className="mx-auto mt-3 max-w-xl text-cream-200/75">
              Chamber membership connects your business to the people and resources that help Huntsville grow.
            </p>
            <Link href="/membership" className="btn-primary mt-7">Join the directory</Link>
          </div>
        </div>
      </section>
    </>
  );
}
