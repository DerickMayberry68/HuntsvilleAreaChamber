import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-forest-950 text-cream-200">
      <div className="mx-auto max-w-site px-5 py-16 lg:px-8">
        <div className="grid gap-12 md:grid-cols-4">
          <div className="md:col-span-2">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-forest-800 text-cream-100">
                <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6">
                  <path d="M12 3l4 6h-3l4 6h-4l3 6H8l3-6H7l4-6H8z" strokeLinejoin="round" />
                </svg>
              </span>
              <span className="font-display text-lg font-700 text-cream-100">Huntsville Area Chamber of Commerce</span>
            </div>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-cream-200/70">
              A volunteer organization of individuals and businesses working together to grow the
              business community of Madison County, in the heart of the Arkansas Ozarks.
            </p>
            <div className="mt-6 flex gap-3">
              <a href="https://www.facebook.com/HuntsvilleARChamber/" target="_blank" rel="noreferrer" className="flex h-10 w-10 items-center justify-center rounded-full border border-cream-200/20 transition hover:bg-cream-100 hover:text-forest-900">
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor"><path d="M13 22v-8h3l.5-4H13V8c0-1.1.3-1.9 2-1.9h1.6V2.6C16.2 2.5 15 2.4 13.7 2.4 11 2.4 9.2 4 9.2 7v3H6v4h3.2v8H13z"/></svg>
              </a>
              <a href="https://www.instagram.com/huntsville.arkansas/" target="_blank" rel="noreferrer" className="flex h-10 w-10 items-center justify-center rounded-full border border-cream-200/20 transition hover:bg-cream-100 hover:text-forest-900">
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-display text-sm font-700 uppercase tracking-[0.18em] text-cream-100">Explore</h4>
            <ul className="mt-4 space-y-2.5 text-sm text-cream-200/70">
              <li><Link href="/about" className="hover:text-cream-100">About Us</Link></li>
              <li><Link href="/membership" className="hover:text-cream-100">Join the Chamber</Link></li>
              <li><Link href="/members" className="hover:text-cream-100">Member Directory</Link></li>
              <li><Link href="/discover" className="hover:text-cream-100">Discover Huntsville</Link></li>
              <li><Link href="/events" className="hover:text-cream-100">Community Events</Link></li>
              <li><Link href="/contact" className="hover:text-cream-100">Contact &amp; Join</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display text-sm font-700 uppercase tracking-[0.18em] text-cream-100">Reach Out</h4>
            <ul className="mt-4 space-y-2.5 text-sm text-cream-200/70">
              <li><a href="mailto:huntsvillearchamber@gmail.com" className="hover:text-cream-100">huntsvillearchamber@gmail.com</a></li>
              <li>Huntsville, AR 72740</li>
              <li>Madison County, Arkansas</li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-cream-200/10 pt-6 text-xs text-cream-200/50 sm:flex-row">
          <p>© {new Date().getFullYear()} Huntsville Area Chamber of Commerce. All rights reserved.</p>
          <p>Made for the heart of the Ozarks.</p>
        </div>
      </div>
    </footer>
  );
}
