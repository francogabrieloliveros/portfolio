"use client";
import { useEffect, useRef } from "react";

// Draws a 1-bit image coarse to fine the first time it scrolls into view.
export function Dither({ src }: { src: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current!,
      x = c.getContext("2d")!,
      img = new Image();
    let timer = 0;
    const draw = (n: number) => {
      c.width = c.height = 400 / n;
      x.drawImage(img, 0, 0, c.width, c.height);
    };
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const steps = matchMedia("(prefers-reduced-motion: reduce)").matches
        ? [1]
        : [25, 16, 8, 4, 2, 1];
      const next = () => {
        draw(steps.shift()!);
        if (steps.length) timer = window.setTimeout(next, 110);
      };
      next();
    });
    img.onload = () => io.observe(c);
    img.src = src;
    return () => {
      img.onload = null;
      io.disconnect();
      clearTimeout(timer);
    };
  }, [src]);
  return <canvas ref={ref} aria-hidden />;
}
