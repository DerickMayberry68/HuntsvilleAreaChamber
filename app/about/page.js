import Link from "next/link";
import Image from "next/image";

const IMG = {
  hero: "https://huntsvillearchamber.org/wp-content/uploads/2024/11/dsc_9578.jpg",
  side: "https://huntsvillearchamber.org/wp-content/uploads/2024/07/6e6258ab-b404-4a4c-bee1-80bd1cf74f2e-2.jpg",
};

export const metadata = {
  title: "About | Huntsville Area Chamber of Commerce",
  description: "Our mission, what we do, and why Huntsville is a great place to do business and call home.",
};

const pillars = [
  { t: "Business Networking & Development", d: "Networking events, workshops, and educational resources to help businesses grow and succeed." },
  { t: "Advocacy & Representation", d: "As a voice for the business community, we advocate for policies that support Huntsville's economic vitality." },
  { t: "Community Engagement", d: "From the annual Huntsville Festival to local partnerships, we bring people together to celebrate our town." },
  { t: "Tourism & Promotion", d: "We promote Huntsville as a destination — highlighting the natural beauty and rich history of the Ozarks." },
];

const mission = [
  "Support local businesses and entrepreneurs through networking, resources, and advocacy",
  "Encourage economic development and job creation",
  "Promote Huntsville as a welcoming destination for residents and visitors",
  "Enhance quality of life by fostering community engagement and collaboration",
];

export default function About() {
  return (
    <>
      <section className="relative flex min-h-[60vh] items-end overflow-hidden">
        <Image src={IMG.hero} alt="Huntsville, Arkansas" fill priority sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-forest-950/90 via-forest-950/50 to-forest-950/40" />
        <div className="relative mx-auto w-full max-w-site px-5 pb-16 pt-32 lg:px-8">
          <p className="eyebrow text-amber-400"><span className="h-px w-8 bg-amber-400" /> About the Chamber</p>
          <h1 className="mt-4 max-w-3xl font-display text-5xl font-700 leading-[1.05] text-cream-100 lg:text-6xl text-balance">
            Fostering economic growth and the unique spirit of Huntsville.
          </h1>
        </div>
      </section>

      <section className="topo bg-cream-100 py-24 lg:py-28">
        <div className="mx-auto grid max-w-site gap-16 px-5 lg:grid-cols-[1.3fr_1fr] lg:px-8">
          <div className="reveal">
            <h2 className="font-display text-3xl font-700 text-forest-900 lg:text-4xl">Welcome to the Huntsville Chamber of Commerce</h2>
            <p className="mt-6 text-lg leading-relaxed text-ink/75">
              We are a vibrant community of businesses, organizations, and individuals dedicated to
              fostering economic growth, enhancing local partnerships, and celebrating the unique spirit
              of Huntsville, Arkansas. Whether you're a local business owner, a resident, or a visitor,
              the Chamber serves as a resource, advocate, and hub for everything that makes Huntsville
              special.
            </p>
            <p className="mt-5 text-lg leading-relaxed text-ink/75">
              Nestled in the picturesque Ozark Mountains, Huntsville is known for its friendly
              atmosphere, stunning landscapes, and strong community values. Our small-town charm,
              combined with a progressive business environment, makes this a great place to do business
              and call home.
            </p>
          </div>
          <div className="reveal">
            <div className="overflow-hidden rounded-[2rem] shadow-xl">
              <Image src={IMG.side} alt="Huntsville community life" width={600} height={750} className="aspect-[4/5] w-full object-cover" />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-forest-900 py-24 text-cream-100 lg:py-28">
        <div className="mx-auto max-w-site px-5 lg:px-8">
          <div className="reveal grid gap-12 lg:grid-cols-[1fr_1.2fr]">
            <div>
              <p className="eyebrow text-amber-400"><span className="h-px w-8 bg-amber-400" /> Our mission</p>
              <h2 className="mt-4 font-display text-4xl font-700 leading-tight lg:text-5xl text-balance">
                Promote a thriving business climate while preserving our heritage.
              </h2>
            </div>
            <ul className="space-y-5">
              {mission.map((m, i) => (
                <li key={i} className="flex gap-4 border-b border-cream-100/10 pb-5">
                  <span className="font-display text-2xl font-700 text-amber-400">{String(i + 1).padStart(2, "0")}</span>
                  <span className="text-lg leading-relaxed text-cream-200/85">{m}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="topo bg-cream-200 py-24 lg:py-28">
        <div className="mx-auto max-w-site px-5 lg:px-8">
          <div className="reveal max-w-2xl">
            <p className="eyebrow"><span className="h-px w-8 bg-clay-500" /> What we do</p>
            <h2 className="mt-4 font-display text-4xl font-700 leading-tight text-forest-900 lg:text-5xl text-balance">
              Committed to our businesses and the betterment of our community.
            </h2>
          </div>
          <div className="reveal mt-12 grid gap-5 md:grid-cols-2">
            {pillars.map((p) => (
              <div key={p.t} className="rounded-2xl border border-forest-900/10 bg-white p-8 transition hover:-translate-y-1 hover:shadow-lg">
                <h3 className="font-display text-xl font-700 text-forest-800">{p.t}</h3>
                <p className="mt-3 leading-relaxed text-ink/70">{p.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-cream-100 py-24 lg:py-28">
        <div className="mx-auto max-w-3xl px-5 text-center lg:px-8">
          <div className="reveal">
            <h2 className="font-display text-4xl font-700 text-forest-900 lg:text-5xl text-balance">Join us</h2>
            <p className="mt-5 text-lg leading-relaxed text-ink/75">
              If you're a business owner, entrepreneur, or someone passionate about the future of
              Huntsville, we invite you to become a member. Together, we can continue to build a thriving,
              vibrant Huntsville — where businesses grow, people connect, and our community flourishes.
            </p>
            <div className="mt-9 flex justify-center gap-4">
              <Link href="/membership" className="btn-primary">Become a member</Link>
              <Link href="/members" className="btn-ghost">Meet our members</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
