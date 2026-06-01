"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/members", label: "Members" },
  { href: "/membership", label: "Join" },
  { href: "/discover", label: "Discover" },
  { href: "/events", label: "Events" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || open
          ? "bg-cream-100/20 backdrop-blur-md backdrop-saturate-150 border-b border-white/20 shadow-[0_8px_30px_rgba(8,20,12,0.12)]"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-site items-center justify-between px-5 py-4 lg:px-8">
        <Link href="/" className="group flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-forest-800 text-cream-100 ring-1 ring-forest-700/40">
            <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6">
              <path d="M12 3l4 6h-3l4 6h-4l3 6H8l3-6H7l4-6H8z" strokeLinejoin="round" />
            </svg>
          </span>
          <span className={`leading-tight ${scrolled || open ? "text-forest-900" : "text-cream-100"}`}>
            <span className="block font-display text-base font-700 tracking-tight">Huntsville Area</span>
            <span className="block text-[11px] font-semibold uppercase tracking-[0.22em] opacity-80">Chamber of Commerce</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {links.map((l) => {
            const active = l.href === "/" ? pathname === "/" : pathname.startsWith(l.href);
            return (
              <Link
                key={l.href}
                href={l.href}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                  scrolled || open ? "text-forest-800" : "text-cream-100"
                } ${active ? "bg-forest-800/10" : "hover:bg-forest-800/10"}`}
              >
                {l.label}
              </Link>
            );
          })}
          <Link href="/membership" className="ml-2 rounded-full bg-clay-500 px-5 py-2 text-sm font-semibold text-cream-100 transition hover:bg-clay-600">
            Join the Chamber
          </Link>
        </nav>

        <button
          onClick={() => setOpen((v) => !v)}
          className={`lg:hidden ${scrolled || open ? "text-forest-900" : "text-cream-100"}`}
          aria-label="Toggle menu"
        >
          <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.8">
            {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </div>

      {open && (
        <div className="border-t border-forest-800/10 bg-cream-100 px-5 pb-6 pt-2 lg:hidden">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="block rounded-xl px-4 py-3 text-base font-semibold text-forest-900 hover:bg-forest-800/5">
              {l.label}
            </Link>
          ))}
          <Link href="/membership" className="mt-2 block rounded-full bg-clay-500 px-4 py-3 text-center text-base font-semibold text-cream-100">
            Join the Chamber
          </Link>
        </div>
      )}
    </header>
  );
}
