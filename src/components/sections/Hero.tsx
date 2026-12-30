import { Portrait } from "./Portrait";
import { site } from "@/lib/data";

const links = [
  ["Resume", site.resumeHref],
  ["Email", `mailto:${site.email}`],
  ["GitHub", site.github],
  ["LinkedIn", site.linkedin],
];

export function Hero() {
  return (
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
  );
}
