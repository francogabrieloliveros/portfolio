import { Portrait } from "./Portrait";
import { site } from "@/lib/data";
import { MdEmail } from "react-icons/md";
import { RiFilePaperFill } from "react-icons/ri";
import { GrLinkedin } from "react-icons/gr";
import { BsGithub } from "react-icons/bs";

const links = [
  {
    label: "Email",
    icon: <MdEmail size={24} />,
    href: `mailto:${site.email}`,
  },
  { label: "GitHub", icon: <BsGithub size={24} />, href: site.github },
  {
    label: "LinkedIn",
    icon: <GrLinkedin size={24} />,
    href: site.linkedin,
  },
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
        <a
          className="btn text-base inline-flex! items-center gap-1 bg-teal! text-white! hover:bg-white! hover:text-black! active:bg-teal! active:text-white!"
          href={site.resumeHref}
          target="_blank"
          rel="noreferrer"
        >
          <span>
            <RiFilePaperFill />
          </span>
          <span>Resume</span>
        </a>
        {links.map(({ label, icon, href }) => (
          <a
            key={label}
            className="btn text-base inline-flex! items-center gap-1"
            href={href}
            target="_blank"
            rel="noreferrer"
          >
            <span>{icon}</span>
          </a>
        ))}
      </div>
      <Portrait />
    </section>
  );
}
