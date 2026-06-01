import Link from "next/link";

const IMG = {
  hero: "https://huntsvillearchamber.org/wp-content/uploads/2024/11/dsc_9459.jpg",
  withrow: "https://huntsvillearchamber.org/wp-content/uploads/2024/11/withrowspringsstatepark-ar-2-768x461-1-1.jpg",
  trail: "https://huntsvillearchamber.org/wp-content/uploads/2024/07/img_8577-2.jpg",
  square: "https://huntsvillearchamber.org/wp-content/uploads/2024/11/dsc_0710.jpg",
  town: "https://huntsvillearchamber.org/wp-content/uploads/2024/11/dsc_0725.jpg",
  community: "https://huntsvillearchamber.org/wp-content/uploads/2023/09/367708122_617437257178232_8162732058875370739_n.jpg",
};

export const metadata = {
  title: "Discover Huntsville | Arkansas Ozarks",
  description: "Outdoor recreation, history, and small-town charm in Huntsville and Madison County, Arkansas.",
};

const highlights = [
  { img: "withrow", t: "Withrow Springs State Park", tag: "Outdoors", d: "Just north of town on the War Eagle River — hiking trails, canoeing, fishing, swimming, and campsites tucked into the bluffs." },
  { img: "trail", t: "Ozark National Forest", tag: "Adventure", d: "Miles of trails, float streams, and scenic drives through some of the most beautiful country in Arkansas." },
  { img: "community", t: "War Eagle & Local History", tag: "Heritage", d: "Historic mills, county fairs, and a Main Street that still beats at the heart of Madison County life." },
];

const facts = [
  { k: "County seat", v: "Madison County" },
  { k: "Region", v: "Arkansas Ozarks" },
  { k: "Nearby", v: "Withrow Springs State Park" },
  { k: "Known for", v: "Outdoor recreation & community" },
];

export default function Discover() {
  return (
    <>
      <section className="relative flex min-h-[70vh] items-end overflow-hidden">
        <img src={IMG.hero} alt="The Ozarks around Huntsville" referrerPolicy="no-referrer" className="absolute inset-0 h-full w-full animate-slow-zoom object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-forest-950/90 via-forest-950/40 to-forest-950/30" />
        <div className="relative mx-auto w-full max-w-site px-5 pb-16 pt-32 lg:px-8">
          <p className="eyebrow text-amber-400"><span className="h-px w-8 bg-amber-400" /> Discover Huntsville</p>
          <h1 className="mt-4 max-w-3xl font-display text-5xl font-700 leading-[1.04] text-cream-100 lg:text-7xl text-balance">
            An abundance of the outdoors, a welcoming community.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-cream-200/85">
            Huntsville is a wonderful place to call home — and a great destination to visit. With outdoor
            recreation, locally owned businesses, and genuine Ozark hospitality, there's something here
            for everyone.
          </p>
        </div>
      </section>

      <section className="border-b border-forest-900/10 bg-forest-900 text-cream-100">
        <div className="mx-auto grid max-w-site grid-cols-2 gap-px px-5 lg:grid-cols-4 lg:px-8">
          {facts.map((f) => (
            <div key={f.k} className="py-8 pr-6">
              <div className="text-xs uppercase tracking-[0.18em] text-amber-400">{f.k}</div>
              <div className="mt-2 font-display text-lg font-700 text-cream-100">{f.v}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="topo bg-cream-100 py-24 lg:py-28">
        <div className="mx-auto max-w-site px-5 lg:px-8">
          <div className="reveal max-w-2xl">
            <p className="eyebrow"><span className="h-px w-8 bg-clay-500" /> Things to do</p>
            <h2 className="mt-4 font-display text-4xl font-700 leading-tight text-forest-900 lg:text-5xl text-balance">
              Where the Ozarks meet Main Street.
            </h2>
          </div>

          <div className="reveal mt-14 space-y-16">
            {highlights.map((h, i) => (
              <div key={h.t} className={`grid items-center gap-10 lg:grid-cols-2 ${i % 2 ? "lg:[&>div:first-child]:order-2" : ""}`}>
                <div className="overflow-hidden rounded-[2rem] shadow-xl">
                  <img src={IMG[h.img]} alt={h.t} referrerPolicy="no-referrer" className="aspect-[16/11] w-full object-cover transition duration-700 hover:scale-105" />
                </div>
                <div>
                  <span className="eyebrow text-clay-600">{h.tag}</span>
                  <h3 className="mt-3 font-display text-3xl font-700 text-forest-900 lg:text-4xl">{h.t}</h3>
                  <p className="mt-4 text-lg leading-relaxed text-ink/70">{h.d}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden">
        <img src={IMG.square} alt="Downtown Huntsville" referrerPolicy="no-referrer" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-forest-950/85" />
        <div className="relative mx-auto max-w-3xl px-5 py-24 text-center lg:px-8 lg:py-28">
          <div className="reveal">
            <h2 className="font-display text-4xl font-700 text-cream-100 lg:text-5xl text-balance">
              Plan your visit to Huntsville.
            </h2>
            <p className="mt-5 text-lg text-cream-200/80">
              Whether you're staying a weekend or a lifetime, our local businesses are ready to welcome you.
            </p>
            <div className="mt-9 flex flex-wrap justify-center gap-4">
              <Link href="/members" className="btn-primary">Browse local businesses</Link>
              <Link href="/events" className="inline-flex items-center justify-center gap-2 rounded-full border border-cream-100/40 px-7 py-3 text-sm font-semibold text-cream-100 transition hover:bg-cream-100 hover:text-forest-900">
                See upcoming events
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
