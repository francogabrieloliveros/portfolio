import { skillGroups } from "@/lib/data";

const delay = (i: number) => ({ "--d": `${i * 0.08}s` }) as React.CSSProperties;

const layout: Record<string, { card: string; label: string }> = {
  Backend: {
    card: "md:col-start-1 md:row-start-1 md:row-span-2 [--shade:#000]",
    label: "order-1",
  },
  Frontend: {
    card: "md:col-start-2 md:row-start-1 [--shade:#1f2fe0]",
    label: "",
  },
  AI: {
    card: "md:col-start-2 md:row-start-2 md:row-span-2 [--shade:#000]",
    label: "self-end",
  },
  Tools: {
    card: "md:col-start-1 md:row-start-3 [--shade:#1f2fe0]",
    label: "order-1 self-end",
  },
};

export function Skills() {
  return (
    <section id="skills" className="wrap">
      <h2 className="mb-7 text-[clamp(38px,6vw,67px)] leading-none" data-reveal>
        Skills
      </h2>
      <div className="grid grid-cols-1! gap-x-8 gap-y-6 pb-3 pr-3 md:grid-cols-2! md:grid-rows-[minmax(190px,auto)_minmax(160px,auto)_minmax(300px,auto)]">
        {skillGroups.map((g, i) => (
          <div
            key={g.label}
            className={`flex flex-col justify-between gap-6 border-2 border-black bg-white p-4 shadow-[12px_12px_0_-2px_var(--shade),12px_12px_0_0_#000] hover:-translate-1! hover:shadow-[18px_18px_0_-2px_var(--shade),18px_18px_0_0_#000] transition-all! ${layout[g.label]?.card}`}
            data-reveal
            style={delay(i)}
          >
            <h3
              className={`font-bold! text-[clamp(28px,4vw,44px)] uppercase leading-none text-teal ${layout[g.label]?.label}`}
            >
              {g.label}
            </h3>
            <ul className="flex flex-wrap content-start gap-2 text-lg">
              {g.items.map((s) => (
                <li key={s} className="border border-black px-2.5 py-1">
                  {s}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
