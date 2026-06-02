import Link from "next/link";
import Image from "next/image";

const IMG = {
  hero: "https://huntsvillearchamber.org/wp-content/uploads/2023/09/367708122_617437257178232_8162732058875370739_n.jpg",
};

export const metadata = {
  title: "Community Events | Huntsville Area Chamber of Commerce",
  description: "Festivals, markets, and gatherings happening around Huntsville and Madison County, Arkansas.",
};

// Recurring annual community happenings. Exact dates are confirmed by the Chamber each season.
const events = [
  { season: "Spring", month: "May", t: "War Eagle Spring Fair", loc: "War Eagle Mill area", d: "One of Arkansas's most beloved craft fairs, just down the road from Huntsville.", accent: "moss" },
  { season: "Summer", month: "Jun–Aug", t: "Huntsville Farmers Market", loc: "Downtown Square", d: "Saturday mornings of local produce, makers, and music through the growing season.", accent: "amber" },
  { season: "Summer", month: "August", t: "Madison County Fair", loc: "Madison County Fairgrounds", d: "A county tradition — livestock, rides, pageants, and community pride.", accent: "clay" },
  { season: "Fall", month: "October", t: "War Eagle Fall Craft Fair", loc: "War Eagle Mill area", d: "The famous fall fair draws visitors from across the region to the Ozarks.", accent: "river" },
  { season: "Fall", month: "Fall", t: "Huntsville Festival", loc: "Downtown Huntsville", d: "The Chamber's signature celebration of local business and community.", accent: "moss" },
  { season: "Winter", month: "December", t: "Christmas on the Square", loc: "Downtown Square", d: "Lights, local shopping, and holiday cheer in the heart of town.", accent: "clay" },
];

const accentMap = {
  moss: "bg-moss-300/40 text-forest-700",
  amber: "bg-amber-400/30 text-amber-500",
  clay: "bg-clay-400/25 text-clay-600",
  river: "bg-river-500/20 text-river-600",
};

export default function Events() {
  return (
    <>
      <section className="relative flex min-h-[55vh] items-end overflow-hidden">
        <Image src={IMG.hero} alt="Community gathering in Huntsville" fill priority sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-forest-950/90 via-forest-950/50 to-forest-950/40" />
        <div className="relative mx-auto w-full max-w-site px-5 pb-16 pt-32 lg:px-8">
          <p className="eyebrow text-amber-400"><span className="h-px w-8 bg-amber-400" /> Community events</p>
          <h1 className="mt-4 max-w-3xl font-display text-5xl font-700 leading-[1.05] text-cream-100 lg:text-6xl text-balance">
            The gatherings that bring Huntsville together.
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-cream-200/85">
            From craft fairs to the county fair, here's what happens around Huntsville and Madison County
            through the year.
          </p>
        </div>
      </section>

      <section className="topo bg-cream-100 py-24 lg:py-28">
        <div className="mx-auto max-w-site px-5 lg:px-8">
          <div className="reveal mb-12 flex items-center gap-3 rounded-2xl border border-amber-400/40 bg-amber-400/10 px-6 py-4 text-sm text-ink/70">
            <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0 text-amber-500" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg>
            <p>These are Huntsville's recurring annual happenings. Exact {new Date().getFullYear()} dates are confirmed by the Chamber each season — <Link href="/contact" className="font-semibold text-clay-600 underline">contact us</Link> for the latest schedule.</p>
          </div>

          <div className="reveal grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {events.map((e) => (
              <article key={e.t} className="group flex flex-col overflow-hidden rounded-2xl border border-forest-900/10 bg-white transition hover:-translate-y-1 hover:shadow-lg">
                <div className="flex items-center justify-between border-b border-forest-900/10 bg-cream-200/60 px-6 py-4">
                  <span className={`rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wide ${accentMap[e.accent]}`}>{e.season}</span>
                  <span className="font-display text-lg font-700 text-forest-800">{e.month}</span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-display text-xl font-700 text-forest-900">{e.t}</h3>
                  <p className="mt-1 inline-flex items-center gap-1.5 text-sm text-clay-600">
                    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 21s-7-5.5-7-11a7 7 0 1114 0c0 5.5-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/></svg>
                    {e.loc}
                  </p>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-ink/65">{e.d}</p>
                </div>
              </article>
            ))}
          </div>

          <div className="reveal mt-16 grid items-center gap-8 rounded-3xl bg-forest-900 p-10 text-cream-100 lg:grid-cols-[1.4fr_1fr] lg:p-14">
            <div>
              <h2 className="font-display text-3xl font-700 lg:text-4xl text-balance">Hosting something in Huntsville?</h2>
              <p className="mt-3 max-w-xl text-cream-200/75">
                Chamber members can have their events featured here. Let us help spread the word across the community.
              </p>
            </div>
            <div className="flex gap-4 lg:justify-end">
              <Link href="/contact" className="btn-primary">Submit an event</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
