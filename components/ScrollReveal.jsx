"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";

export default function ScrollReveal() {
  const pathname = usePathname();

  useEffect(() => {
    // Re-query on every route change, since the layout (and this effect's
    // observer) persists across client-side navigations.
    const els = Array.from(document.querySelectorAll(".reveal"));
    if (els.length === 0) return;

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    els.forEach((el) => {
      if (el.classList.contains("in")) return;
      const rect = el.getBoundingClientRect();
      // Anything already on/above the screen on load or nav: reveal immediately.
      if (rect.top < window.innerHeight * 0.9) {
        el.classList.add("in");
      } else {
        io.observe(el);
      }
    });

    return () => io.disconnect();
  }, [pathname]);

  return null;
}
