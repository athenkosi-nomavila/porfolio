import { useState } from "react";
import { profile } from "../data/profile";

const initials = profile.name
  .split(" ")
  .map((part) => part[0])
  .join("");

const links = [
  { label: "Work", href: "#work" },
  { label: "Projects", href: "#projects" },
  { label: "GitHub", href: profile.github, external: true },
  { label: "LinkedIn", href: profile.linkedin, external: true },
];

function NavLink({ link, onClick }) {
  return (
    <a
      href={link.href}
      onClick={onClick}
      className="hover:text-warm transition-colors"
      {...(link.external ? { target: "_blank", rel: "noreferrer" } : {})}
    >
      {link.label}
    </a>
  );
}

export default function Nav() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <nav className="flex items-center justify-between gap-4">
      <a
        href="#top"
        aria-label={`${profile.name}, back to top`}
        className="flex h-11 w-11 items-center justify-center rounded-full border border-forest-line font-serif text-lg font-bold transition-colors hover:border-warm hover:text-warm"
      >
        {initials}
      </a>

      <div className="hidden md:flex items-center gap-6">
        {links.map((link) => (
          <NavLink key={link.label} link={link} />
        ))}
        {profile.cv ? (
          <a href={profile.cv} className="rounded-full bg-warm px-5 py-2.5 font-semibold text-[#1C0F08]">
            My CV
          </a>
        ) : null}
      </div>

      <button
        type="button"
        className="md:hidden flex h-11 w-11 items-center justify-center rounded-full border border-forest-line"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen(!open)}
      >
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          {open ? (
            <path d="M4 4l12 12M16 4L4 16" />
          ) : (
            <path d="M3 6h14M3 10h14M3 14h14" />
          )}
        </svg>
      </button>

      {open ? (
        <div
          id="mobile-menu"
          className="md:hidden absolute left-0 right-0 top-20 z-10 mx-5 flex flex-col gap-4 rounded-2xl bg-forest-card p-6 text-lg shadow-xl"
        >
          {links.map((link) => (
            <NavLink key={link.label} link={link} onClick={close} />
          ))}
          {profile.cv ? (
            <a href={profile.cv} onClick={close} className="self-start rounded-full bg-warm px-5 py-2.5 font-semibold text-[#1C0F08]">
              My CV
            </a>
          ) : null}
        </div>
      ) : null}
    </nav>
  );
}
