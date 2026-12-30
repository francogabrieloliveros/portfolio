"use client";
import { useEffect, useState, useRef } from "react";
import { nav, site } from "@/lib/data";

export function Header() {
  const [active, setActive] = useState("#hero");
  const [hidden, setHidden] = useState(false);
  const lastY = useRef(0);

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

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      if (y > lastY.current && y > 40) setHidden(true);
      else if (y < lastY.current) setHidden(false);
      lastY.current = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className="nav box row"
      style={{ translate: hidden ? "-50% -180%" : "-50%" }}
    >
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
