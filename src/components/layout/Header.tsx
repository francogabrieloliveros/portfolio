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
      <a
        href={site.linkedin}
        target="_blank"
        className="max-sm:hidden! bg-teal text-white transition-all hover:-translate-x-0.5 hover:-translate-y-0.5 active:bg-[#232ead]"
      >
        Connect with me
      </a>
    </nav>
  );
}
