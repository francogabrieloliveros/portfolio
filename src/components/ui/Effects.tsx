"use client";
import Lenis from "lenis";
import { useEffect, useRef } from "react";

export function Effects() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const c = ref.current!,
      x = c.getContext("2d")!;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const lenis = still ? null : new Lenis({ autoRaf: true, anchors: true });
    let mx = -999,
      my = -999,
      px = -999,
      py = -999,
      s = 0,
      frame = 0,
      idle = 0;
    const draw = () => {
      px += (mx - px) * 0.15;
      py += (my - py) * 0.15;
      s += ((mx < 0 ? 0 : 1) - s) * 0.1;
      x.clearRect(0, 0, innerWidth, innerHeight);
      x.strokeStyle = "rgba(0,0,0,.16)";
      const point = (a: number, b: number) => {
        const d = Math.hypot(a - px, b - py),
          R = 200;
        const k = d < R ? 1 + 0.55 * s * (1 - d / R) ** 2 : 1;
        return [px + (a - px) * k, py + (b - py) * k] as const;
      };
      const line = (
        len: number,
        at: (t: number) => readonly [number, number],
      ) => {
        x.beginPath();
        for (let t = 0; t <= len + 8; t += 8) x.lineTo(...at(t));
        x.stroke();
      };
      for (let a = 0; a < innerWidth; a += 128)
        line(innerHeight, (t) => point(a, t));
      for (let b = 0; b < innerHeight; b += 128)
        line(innerWidth, (t) => point(t, b));
      frame =
        Math.abs(mx - px) + Math.abs(my - py) > 0.5 || (s > 0.01 && s < 0.99)
          ? requestAnimationFrame(draw)
          : 0;
    };
    const wake = () => {
      if (!frame) frame = requestAnimationFrame(draw);
    };
    const size = () => {
      c.width = innerWidth * devicePixelRatio;
      c.height = innerHeight * devicePixelRatio;
      x.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);
      wake();
    };
    const move = (e: PointerEvent) => {
      if (still || e.pointerType !== "mouse") return;
      if (mx < 0) {
        px = e.clientX;
        py = e.clientY;
      }
      mx = e.clientX;
      my = e.clientY;
      wake();
    };
    const scroll = () => {
      document.body.classList.add("moving");
      clearTimeout(idle);
      idle = window.setTimeout(
        () => document.body.classList.remove("moving"),
        180,
      );
    };
    const io = new IntersectionObserver((es) =>
      es.forEach((e) => e.isIntersecting && e.target.classList.add("in")),
    );
    document.querySelectorAll("[data-reveal]").forEach((el) => io.observe(el));
    addEventListener("resize", size);
    addEventListener("pointermove", move);
    addEventListener("scroll", scroll);
    size();
    return () => {
      lenis?.destroy();
      io.disconnect();
      cancelAnimationFrame(frame);
      clearTimeout(idle);
      removeEventListener("resize", size);
      removeEventListener("pointermove", move);
      removeEventListener("scroll", scroll);
    };
  }, []);

  return (
    <>
      <canvas ref={ref} className="grid-fx" aria-hidden />
      <i className="corner tl" />
      <i className="corner br" />
    </>
  );
}
