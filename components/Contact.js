import { profile } from "../data/profile";

export default function Contact() {
  return (
    <section id="contact" className="bg-warm px-5 py-[72px] text-[#1C0F08] sm:px-8">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-6">
        <div>
          <h2 className="font-serif text-[clamp(2.125rem,5vw,3.25rem)] font-bold leading-none">
            Let&apos;s work together.
          </h2>
          <p className="mt-2.5 text-lg">Open to full-stack roles and freelance projects.</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <a
            href={`mailto:${profile.email}`}
            className="break-all rounded-full bg-forest px-6 py-4 text-lg font-semibold text-ink"
          >
            {profile.email}
          </a>
          {profile.cv ? (
            <a
              href={profile.cv}
              className="rounded-full border-2 border-forest px-6 py-4 text-lg font-semibold"
            >
              Download my CV
            </a>
          ) : null}
        </div>
      </div>
    </section>
  );
}
