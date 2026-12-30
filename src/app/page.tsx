import { Portrait } from "@/components/sections/Portrait";
import { Projects } from "@/components/sections/Projects";
import { capabilities, education, site, skillGroups } from "@/lib/data";

const delay = (i: number) => ({ "--d": `${i * 0.08}s` }) as React.CSSProperties;

export default function Portfolio() {
  const links = [
    ["Resume", site.resumeHref],
    ["Email", `mailto:${site.email}`],
    ["GitHub", site.github],
    ["LinkedIn", site.linkedin],
  ];
  return (
    <>
      <section id="hero" className="wrap hero">
        <h1 className="name">
          Franco
          <br />
          Oliveros
        </h1>
        <p className="intro">{site.claim}</p>
        <div className="row intro">
          {links.map(([label, href]) => (
            <a
              key={label}
              className="btn text-base"
              href={href}
              target="_blank"
              rel="noreferrer"
            >
              {label}
            </a>
          ))}
        </div>
        <Portrait />
      </section>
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
      <section id="proof-of-work" className="wrap">
        <h2 className="h" data-reveal>
          Projects
        </h2>
        <Projects />
      </section>
      <section id="about" className="wrap">
        <blockquote
          className="font-display bg-ink text-mist p-8 sm:p-14 text-4xl sm:text-6xl"
          data-reveal
        >
          Concurrency is the part most people skip until it breaks. I don&apos;t
          skip it.
        </blockquote>
        <p className="max-w-2xl my-10" data-reveal>
          I&apos;m a Computer Science student at the University of the
          Philippines Los Baños who cares more about what happens when 50 people
          hit a system at once than what happens in the demo with one. That
          habit — building for the real load, not the happy path — is what
          I&apos;m carrying from real-time backend work into AI engineering:
          pipelines and LLM integrations that stay correct and responsive once
          actual users show up.
        </p>
        <div className="cols">
          {capabilities.map((c, i) => (
            <div key={c.title} data-reveal style={delay(i)}>
              <h3 className="text-3xl mb-2">{c.title}</h3>
              <p>{c.desc}</p>
            </div>
          ))}
        </div>
        <h2 className="h mt-20" data-reveal>
          Education
        </h2>
        {education.map((e) => (
          <div
            key={e.school}
            className="row justify-between border-t-2 border-ink py-5"
            data-reveal
          >
            <div>
              <h3 className="text-3xl">{e.school}</h3>
              <p>{e.detail}</p>
            </div>
            <p>{e.period}</p>
          </div>
        ))}
      </section>
    </>
  );
}
