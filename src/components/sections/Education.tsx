import { education } from "@/lib/data";

export function Education() {
  return (
    <section id="education" className="wrap">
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
  );
}
