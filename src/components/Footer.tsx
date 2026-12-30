import Link from "next/link";
import { GithubIcon, LinkedinIcon, MailIcon } from "@/components/icons";
import { nav, site } from "@/lib/data";
import { FlyrankBadge } from "./FlyrankBadge";

export function Footer() {
  return (
    <footer className="bg-ink text-mist border-t-8 border-teal">
      <div className="mx-auto max-w-[1080px] px-5 py-14">
        <div className="grid gap-10 sm:grid-cols-[1.3fr_1fr_1fr]">
          <div>
            <FlyrankBadge />
            <p className="font-display text-5xl">Franco Gabriel P. Oliveros</p>
            <p className="mt-3 max-w-sm text-sm font-light text-mist/70">
              {site.claim}
            </p>
          </div>

          <div>
            <p className="font-display text-2xl">
              Navigate
            </p>
            <ul className="mt-4 space-y-2 text-sm">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-mist/80 hover:underline underline-offset-4"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-display text-2xl">
              Elsewhere
            </p>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a
                  href={site.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 text-mist/80 hover:underline underline-offset-4"
                >
                  <LinkedinIcon className="h-4 w-4" /> LinkedIn
                </a>
              </li>
              <li>
                <a
                  href={site.github}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 text-mist/80 hover:underline underline-offset-4"
                >
                  <GithubIcon className="h-4 w-4" /> GitHub
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${site.email}`}
                  className="flex items-center gap-2 text-mist/80 hover:underline underline-offset-4"
                >
                  <MailIcon className="h-4 w-4" /> Email
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-mist/15 pt-6 text-xs text-mist/70 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} Franco Gabriel Oliveros. All rights
            reserved.
          </p>
          <p>{site.location}</p>
        </div>
      </div>
    </footer>
  );
}
