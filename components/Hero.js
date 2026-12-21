import Image from "next/image";
import portrait from "../public/portrait.jpg";
import { profile } from "../data/profile";
import Nav from "./Nav";

export default function Hero() {
  return (
    <header id="top" className="relative mx-auto max-w-6xl px-5 pb-20 pt-8 sm:px-8">
      <Nav />

      <div className="mt-16 flex flex-col items-center gap-10 md:flex-row md:items-center md:gap-14">
        <div className="relative h-[300px] w-[240px] shrink-0 overflow-hidden rounded-t-[150px] rounded-b-3xl bg-warm">
          <Image
            src={portrait}
            alt={profile.name}
            fill
            sizes="240px"
            className="object-cover object-top"
            priority
          />
        </div>

        <div className="min-w-0 flex-1">
          <p className="mb-4 font-semibold text-warm">{profile.label}</p>
          <h1 className="font-serif text-[clamp(2.125rem,5vw,3.375rem)] font-medium leading-[1.08] tracking-tight">
            {profile.headline}
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">{profile.intro}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href="#work" className="rounded-full bg-ink px-6 py-3.5 font-semibold text-forest">
              See my work
            </a>
            <a
              href={`mailto:${profile.email}`}
              className="rounded-full border border-forest-line px-6 py-3.5 font-semibold"
            >
              Get in touch
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
