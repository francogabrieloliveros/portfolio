import { qualification } from "@/lib/data";

const icon = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  className: "h-4 w-4 shrink-0",
  "aria-hidden": true,
};

export function Qualifications() {
  return (
    <section
      id="qualifications"
      className="mx-auto w-[min(100%-40px,1080px)] scroll-mt-10 py-20"
    >
      <h2
        className="mb-10 text-[clamp(38px,6vw,67px)] leading-none"
        data-reveal
      >
        Qualifications
      </h2>
      <div className="flex flex-col gap-14">
        {qualification.map((q) => (
          <article key={q.organization} data-reveal>
            <div className="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
              <h3 className="text-3xl">{q.organization}</h3>
              <p className="flex shrink-0 items-center gap-2 text-sm text-black/60">
                <svg {...icon}>
                  <path d="M4 5h16v16H4zM4 10h16M8 2v5M16 2v5" />
                </svg>
                {q.period}
              </p>
            </div>

            <p className="mt-1 flex flex-wrap items-center gap-x-2 text-black/60">
              {q.detail}
              {q.detail && q.location && <span aria-hidden>·</span>}
              {q.location && (
                <span className="flex items-center gap-1">
                  <svg {...icon}>
                    <path d="M12 22s7-6.5 7-12a7 7 0 0 0-14 0c0 5.5 7 12 7 12z" />
                    <circle cx="12" cy="10" r="2.5" />
                  </svg>
                  {q.location}
                </span>
              )}
            </p>

            {q.tags && (
              <ul className="mt-2 flex flex-wrap gap-2">
                {q.tags.map((tag) => (
                  <li
                    key={tag}
                    className="border border-black/20 px-2.5 py-1 font-mono text-xs uppercase"
                  >
                    {tag}
                  </li>
                ))}
              </ul>
            )}

            {q.points && (
              <ul className="mt-4 list-disc space-y-2 pl-5">
                {q.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}
