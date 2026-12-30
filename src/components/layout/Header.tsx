"use client";
import { useEffect, useState } from "react";
import { nav, site } from "@/lib/data";

export function Header() {
  const [active, setActive] = useState("#hero");
  useEffect(() => {
    const io = new IntersectionObserver(
      (es) =>
        es.forEach((e) => e.isIntersecting && setActive(`#${e.target.id}`)),
      { rootMargin: "-40% 0% -55% 0%" },
    );
    nav.forEach((n) => {
      const el = document.querySelector(n.href);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);
  return (
    <nav className="nav box row">
      {nav.map((n) => (
        <a
          key={n.href}
          href={n.href}
          aria-current={active === n.href || undefined}
        >
          {n.label}
        </a>
      ))}
      <a href={`mailto:${site.email}`} className="max-sm:hidden!">
        Connect with me
      </a>
    </nav>
  );
}
