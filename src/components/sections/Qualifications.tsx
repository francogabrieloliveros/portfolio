import { qualification } from "@/lib/data";

export function Qualifications() {
  return (
    <section id="qualifications" className="wrap">
      <h2 className="h mt-20" data-reveal>
        Qualifications
      </h2>
      {qualification.map((e) => (
        <div
          key={e.organization}
          className="row justify-between border-t-2 border-ink py-5"
          data-reveal
        >
          <div>
            <h3 className="text-3xl">{e.organization}</h3>
            <p>{e.detail}</p>
          </div>
          <p>{e.period}</p>
        </div>
      ))}
    </section>
  );
}
