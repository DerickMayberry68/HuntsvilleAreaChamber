import Link from "next/link";
import Image from "next/image";
import { members } from "@/data/members";

const IMG = {
  hero: "https://huntsvillearchamber.org/wp-content/uploads/2024/11/dsc_9547.jpg",
  town: "https://huntsvillearchamber.org/wp-content/uploads/2024/11/dsc_0725.jpg",
  withrow: "https://huntsvillearchamber.org/wp-content/uploads/2024/11/withrowspringsstatepark-ar-2-768x461-1-1.jpg",
  trail: "https://huntsvillearchamber.org/wp-content/uploads/2024/07/img_8577-2.jpg",
  community: "https://huntsvillearchamber.org/wp-content/uploads/2024/11/dsc_9459.jpg",
  square: "https://huntsvillearchamber.org/wp-content/uploads/2024/11/dsc_0710.jpg",
  mission: "https://huntsvillearchamber.org/wp-content/uploads/2024/11/dsc_9468-enhanced-nr.jpg",
};

const stats = [
  { value: "1893", label: "Year Huntsville was founded" },
  { value: "17+", label: "Chamber member businesses" },
  { value: "72740", label: "Heart of Madison County" },
  { value: "100%", label: "Volunteer-powered" },
];

export default function Home() {
  const featured = members.slice(0, 6);
  return (
    <>
      {/* HERO */}
      <section className="relative flex min-h-[100svh] items-center overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src={IMG.hero}
            alt="The Ozark hills around Huntsville, Arkansas"
            fill
            priority
            sizes="100vw"
            className="animate-slow-zoom object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-forest-950/70 via-forest-950/45 to-forest-950/90" />
          <div className="absolute inset-0 bg-gradient-to-r from-forest-950/70 to-transparent" />
        </div>

        <div className="relative mx-auto w-full max-w-site px-5 pt-28 lg:px-8">
          <div className="max-w-2xl">
            <p className="eyebrow animate-fade-up text-amber-400" style={{ animationDelay: "0.05s" }}>
              <span className="h-px w-8 bg-amber-400" /> Madison County · Arkansas Ozarks
            </p>
            <h1 className="mt-5 animate-fade-up font-display text-5xl font-700 leading-[1.02] tracking-tight text-cream-100 sm:text-6xl lg:text-7xl" style={{ animationDelay: "0.15s" }}>
              Where small-town charm
              <span className="block text-amber-400">meets big opportunity.</span>
            </h1>
            <p className="mt-6 max-w-xl animate-fade-up text-lg leading-relaxed text-cream-200/85" style={{ animationDelay: "0.28s" }}>
              The Huntsville Area Chamber of Commerce brings together businesses, entrepreneurs, and
              neighbors to grow our community in the heart of the Ozarks — and to welcome everyone who
              visits.
            </p>
            <div className="mt-9 flex animate-fade-up flex-wrap gap-4" style={{ animationDelay: "0.4s" }}>
              <Link href="/membership" className="btn-primary">Join the Chamber</Link>
              <Link href="/discover" className="inline-flex items-center justify-center gap-2 rounded-full border border-cream-100/40 px-7 py-3 text-sm font-semibold tracking-wide text-cream-100 transition hover:bg-cream-100 hover:text-forest-900">
                Discover Huntsville
              </Link>
            </div>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 animate-fade-up flex-col items-center gap-2 text-cream-100/70 lg:flex" style={{ animationDelay: "0.7s" }}>
          <span className="text-[11px] uppercase tracking-[0.25em]">Scroll</span>
          <span className="h-10 w-px bg-cream-100/40" />
        </div>
      </section>

      {/* STAT STRIP */}
      <section className="border-b border-forest-900/10 bg-forest-900 text-cream-100">
        <div className="mx-auto grid max-w-site grid-cols-2 gap-px px-5 lg:grid-cols-4 lg:px-8">
          {stats.map((s) => (
            <div key={s.label} className="py-9 pr-6 lg:py-12">
              <div className="font-display text-4xl font-700 text-amber-400 lg:text-5xl">{s.value}</div>
              <div className="mt-2 text-sm text-cream-200/70">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* INTRO / MISSION */}
      <section className="topo bg-cream-100 py-24 lg:py-32">
        <div className="mx-auto grid max-w-site items-center gap-16 px-5 lg:grid-cols-2 lg:px-8">
          <div className="reveal">
            <p className="eyebrow"><span className="h-px w-8 bg-clay-500" /> Who we are</p>
            <h2 className="mt-4 font-display text-4xl font-700 leading-tight text-forest-900 lg:text-5xl text-balance">
              A volunteer organization with deep Ozark roots.
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-ink/75">
              We're individuals and businesses working together to grow the business community of
              Madison County. Whether you're a local owner, a visitor, or someone looking to connect,
              we're here to help you navigate all that our charming town has to offer.
            </p>
            <div className="mt-8 grid gap-5 sm:grid-cols-3">
              {[
                { t: "Networking", d: "Connect with owners, entrepreneurs, and local leaders." },
                { t: "Community Events", d: "Festivals and gatherings that bring us together." },
                { t: "Resources", d: "Tools and support to launch or grow your business." },
              ].map((c) => (
                <div key={c.t} className="rounded-2xl border border-forest-900/10 bg-white/60 p-5">
                  <div className="font-display text-lg font-700 text-forest-800">{c.t}</div>
                  <p className="mt-2 text-sm leading-relaxed text-ink/65">{c.d}</p>
                </div>
              ))}
            </div>
            <Link href="/about" className="mt-8 inline-flex items-center gap-2 font-semibold text-clay-600 hover:gap-3 transition-all">
              Learn more about the Chamber
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M13 6l6 6-6 6"/></svg>
            </Link>
          </div>

          <div className="reveal relative">
            <div className="overflow-hidden rounded-[2rem] shadow-2xl">
              <Image src={IMG.mission} alt="Downtown Huntsville community" width={600} height={750} className="aspect-[4/5] w-full object-cover" />
            </div>
            <div className="absolute -bottom-6 -left-6 hidden w-52 rounded-2xl bg-clay-500 p-6 text-cream-100 shadow-xl sm:block">
              <div className="font-display text-3xl font-700">Est. 1893</div>
              <p className="mt-1 text-sm text-cream-100/80">Proudly serving the heart of the Ozarks.</p>
            </div>
          </div>
        </div>
      </section>

      {/* DISCOVER TEASER */}
      <section className="relative overflow-hidden bg-forest-950 py-24 text-cream-100 lg:py-32">
        <div className="mx-auto max-w-site px-5 lg:px-8">
          <div className="reveal max-w-2xl">
            <p className="eyebrow text-amber-400"><span className="h-px w-8 bg-amber-400" /> Discover Huntsville</p>
            <h2 className="mt-4 font-display text-4xl font-700 leading-tight lg:text-5xl text-balance">
              Outdoor adventure, small-town soul.
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-cream-200/75">
              From the trails of Withrow Springs State Park to the historic War Eagle Mill, Huntsville is
              a destination as much as a hometown. Come for the scenery, stay for the people.
            </p>
          </div>

          <div className="reveal mt-12 grid gap-5 md:grid-cols-3">
            {[
              { img: IMG.withrow, t: "Withrow Springs State Park", d: "Hiking, paddling, and camping on the War Eagle River." },
              { img: IMG.trail, t: "Ozark Outdoors", d: "Forests, float streams, and scenic byways in every direction." },
              { img: IMG.community, t: "Local Culture", d: "Festivals, the Madison County Fair, and a thriving Main Street." },
            ].map((c) => (
              <article key={c.t} className="group overflow-hidden rounded-2xl bg-forest-900/60 ring-1 ring-cream-100/10">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image src={c.img} alt={c.t} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover transition duration-700 group-hover:scale-105" />
                </div>
                <div className="p-6">
                  <h3 className="font-display text-xl font-700 text-cream-100">{c.t}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-cream-200/70">{c.d}</p>
                </div>
              </article>
            ))}
          </div>

          <div className="reveal mt-10">
            <Link href="/discover" className="btn-primary">Explore things to do</Link>
          </div>
        </div>
      </section>

      {/* FEATURED MEMBERS */}
      <section className="topo bg-cream-200 py-24 lg:py-32">
        <div className="mx-auto max-w-site px-5 lg:px-8">
          <div className="reveal flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
            <div className="max-w-xl">
              <p className="eyebrow"><span className="h-px w-8 bg-clay-500" /> Our members</p>
              <h2 className="mt-4 font-display text-4xl font-700 leading-tight text-forest-900 lg:text-5xl text-balance">
                The businesses that make Huntsville thrive.
              </h2>
            </div>
            <Link href="/members" className="btn-ghost shrink-0">View full directory</Link>
          </div>

          <div className="reveal mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((m) => (
              <article key={m.name} className="flex flex-col rounded-2xl border border-forest-900/10 bg-white p-6 transition hover:-translate-y-1 hover:shadow-lg">
                <span className="self-start rounded-full bg-moss-300/40 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-forest-700">{m.category}</span>
                <h3 className="mt-4 font-display text-xl font-700 text-forest-900">{m.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/60">{m.address}</p>
                <a href={`tel:${m.phone.replace(/[^0-9]/g, "")}`} className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-clay-600">
                  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 4h4l2 5-3 2a12 12 0 005 5l2-3 5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z"/></svg>
                  {m.phone}
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden">
        <Image src={IMG.town} alt="Huntsville, Arkansas" fill sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-forest-950/85" />
        <div className="relative mx-auto max-w-site px-5 py-24 text-center lg:px-8 lg:py-32">
          <div className="reveal mx-auto max-w-2xl">
            <h2 className="font-display text-4xl font-700 leading-tight text-cream-100 lg:text-5xl text-balance">
              Ready to be part of Huntsville's future?
            </h2>
            <p className="mt-5 text-lg text-cream-200/80">
              Join a network that works together to create lasting, positive change for our community.
            </p>
            <div className="mt-9 flex flex-wrap justify-center gap-4">
              <Link href="/membership" className="btn-primary">Become a member</Link>
              <a href="mailto:huntsvillearchamber@gmail.com" className="inline-flex items-center justify-center gap-2 rounded-full border border-cream-100/40 px-7 py-3 text-sm font-semibold text-cream-100 transition hover:bg-cream-100 hover:text-forest-900">
                Email the Chamber
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
