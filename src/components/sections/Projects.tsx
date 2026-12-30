"use client";
import Image from "next/image";
import { Dither } from "../ui/Dither";
import { useRef, useState } from "react";
import { leadProject, secondaryProjects, type Project } from "@/lib/data";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa6";

const all = [leadProject, ...secondaryProjects];

function Card({ p, slide }: { p: Project; slide?: boolean }) {
  return (
    <article
      className={
        slide
          ? "box slide transition-all! hover:shadow-[18px_18px_0_#000]!"
          : "box transition-all! hover:-translate-1 hover:shadow-[18px_18px_0_#000]!"
      }
    >
      <div className="thumb" tabIndex={0}>
        <Dither src={`/dither${p.image}`} />
        <Image
          src={p.image!}
          alt={`${p.title} cover`}
          fill
          sizes="(max-width:720px) 90vw, 480px"
          draggable={false}
        />
      </div>
      <div className="p-6 flex flex-col gap-4">
        <h3 className="text-4xl">{p.title}</h3>
        <p>{slide ? p.desc : p.blurb}</p>
        {slide && p.metrics && (
          <dl className="row gap-6!">
            {p.metrics.map((m) => (
              <div key={m.label}>
                <dd className="font-display text-4xl">{m.value}</dd>
                <dt className="text-sm">{m.label}</dt>
              </div>
            ))}
          </dl>
        )}
        <p className="text-xs font-mono">{p.tags.join(" · ")}</p>
        {slide && p.note && <p className="text-sm">{p.note}</p>}
        <div className="row mt-auto">
          <a className="btn" href={p.github} target="_blank" rel="noreferrer">
            GitHub
          </a>
          {p.website && (
            <a
              className="btn"
              href={p.website}
              target="_blank"
              rel="noreferrer"
            >
              Live site
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export function Projects() {
  const track = useRef<HTMLDivElement>(null);
  const drag = useRef<number | null>(null);
  const [grid, setGrid] = useState(false);
  const [tag, setTag] = useState("All");
  const step = (d: number) =>
    track.current?.scrollBy({
      left: d * track.current.clientWidth * 0.88,
      behavior: "smooth",
    });
  const tags = [
    "All",
    "JavaScript",
    "TypeScript",
    "React",
    "Dart",
    "Java",
    "C",
  ];
  const release = () => {
    drag.current = null;
    if (track.current) track.current.style.scrollSnapType = "";
  };
  return (
    <>
      {grid ? (
        <div className="grid">
          {all
            .filter((p) => tag === "All" || p.tags.includes(tag))
            .map((p) => (
              <Card key={p.slug} p={p} />
            ))}
        </div>
      ) : (
        <div
          ref={track}
          className="track"
          tabIndex={0}
          aria-label="Project slides"
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") step(1);
            if (e.key === "ArrowLeft") step(-1);
          }}
          onPointerDown={(e) => {
            if (
              e.pointerType === "mouse" &&
              !(e.target as Element).closest("a")
            ) {
              drag.current = e.clientX;
              e.currentTarget.style.scrollSnapType = "none";
            }
          }}
          onPointerMove={(e) => {
            if (drag.current !== null) {
              e.currentTarget.scrollLeft -= e.clientX - drag.current;
              drag.current = e.clientX;
            }
          }}
          onPointerUp={release}
          onPointerLeave={release}
        >
          {all.map((p) => (
            <div key={p.slug} className="slide-frame">
              <Card p={p} slide />
            </div>
          ))}
        </div>
      )}
      <div className="row mt-6">
        {!grid && (
          <>
            <button className="btn" onClick={() => step(-1)}>
              <FaArrowLeft size={24} />
            </button>
            <button className="btn" onClick={() => step(1)}>
              <FaArrowRight size={24} />
            </button>
          </>
        )}
        <button className="btn" onClick={() => setGrid(!grid)}>
          {grid ? "Back to slides" : "See all"}
        </button>
        {grid &&
          tags.map((t) => (
            <button
              key={t}
              className="btn"
              aria-pressed={t === tag}
              onClick={() => setTag(t)}
            >
              {t}
            </button>
          ))}
      </div>
    </>
  );
}
