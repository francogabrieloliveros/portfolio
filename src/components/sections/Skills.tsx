import { skillGroups } from "@/lib/data";

const delay = (i: number) => ({ "--d": `${i * 0.08}s` }) as React.CSSProperties;

export function Skills() {
  return (
    <section id="skills" className="wrap">
      <h2 className="h" data-reveal>
        Skills
      </h2>
      <div className="cols">
        {skillGroups.map((g, i) => (
          <div key={g.label} data-reveal style={delay(i)}>
            <h3 className="text-4xl mb-1">{g.label}</h3>
            {g.note && <p className="text-sm mb-3">{g.note}</p>}
            <ul>
              {g.items.map((s) => (
                <li key={s} className="text-xl">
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
