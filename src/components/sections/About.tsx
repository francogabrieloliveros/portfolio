import { capabilities } from "@/lib/data";

const delay = (i: number) => ({ "--d": `${i * 0.08}s` }) as React.CSSProperties;

export function About() {
  return (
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
    </section>
  );
}
