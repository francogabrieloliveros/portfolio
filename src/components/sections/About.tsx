import { capabilities } from "@/lib/data";

const delay = (i: number) => ({ "--d": `${i * 0.08}s` }) as React.CSSProperties;

export function About() {
  return (
    <section id="about" className="wrap">
      <h2 className="mb-7 text-[clamp(38px,6vw,67px)] leading-none" data-reveal>
        About
      </h2>
      <blockquote
        className="font-display bg-teal text-mist p-8 sm:p-14 text-4xl sm:text-6xl mb-10"
        data-reveal
      >
        &#34; If it runs, don&apos;t touch it. If it doesn&apos;t, it&apos;s
        probably because you touched it. &#34;
      </blockquote>
      <p className="mb-5" data-reveal>
        I&#39;m a Software and AI engineer with full-stack experience in
        TypeScript, Next.js, and Express, building AI-powered workflows and
        agents using RAG, vector databases, AI SDKs, and MCP tools. Experienced
        in developing and deploying AI/ML solutions and evaluating model
        performance across autonomous API agents and vector-embedding pipelines.
      </p>
      <div className="cols gap-5">
        {capabilities.map((c, i) => (
          <div
            key={c.title}
            data-reveal
            style={delay(i)}
            className="border-2 p-5"
          >
            <h3 className="text-3xl mb-2">{c.title}</h3>
            <p>{c.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
