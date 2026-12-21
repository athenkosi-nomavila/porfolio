import { selectedWork } from "../data/profile";

function SmallCard({ item }) {
  return (
    <article className="rounded-3xl bg-cream p-8">
      <span className="text-sm font-semibold text-rust">{item.label}</span>
      <h3 className="mt-2 font-serif text-[1.75rem] font-bold leading-tight">{item.title}</h3>
      <p className="mt-3 leading-relaxed text-[#5A4436]">{item.description}</p>
      {item.stack ? <p className="mt-4 text-sm text-[#7A5A45]">{item.stack}</p> : null}
      {item.link ? (
        <a
          href={item.link.href}
          target="_blank"
          rel="noreferrer"
          className="mt-4 inline-block font-semibold underline underline-offset-4"
        >
          {item.link.label} ↗
        </a>
      ) : null}
    </article>
  );
}

export default function SelectedWork() {
  const { featured, others } = selectedWork;

  return (
    <section id="work" className="bg-sand py-20 text-[#2A1B12]">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <h2 className="mb-8 font-serif text-[clamp(2rem,4vw,2.75rem)] font-bold">Selected work</h2>

        <div className="grid gap-4 md:grid-cols-2">
          <article className="flex flex-col gap-8 rounded-3xl bg-forest p-6 text-ink sm:p-10 md:col-span-2 lg:flex-row">
            <div className="min-w-0 lg:flex-[3]">
              <span className="text-sm font-semibold text-warm">{featured.label}</span>
              <h3 className="mt-3 font-serif text-[clamp(1.625rem,3.2vw,2.25rem)] font-bold leading-tight">
                {featured.title}
              </h3>
              <p className="mt-4 text-[1.0625rem] leading-relaxed text-[#E5D8C8]">{featured.description}</p>
            </div>
            <dl className="flex min-w-0 flex-col justify-end gap-2.5 text-[0.9375rem] text-muted lg:flex-[2]">
              {featured.facts.map((fact) => (
                <div key={fact.term}>
                  <dt className="inline font-semibold text-ink">{fact.term}</dt>
                  <dd className="inline"> · {fact.detail}</dd>
                </div>
              ))}
            </dl>
          </article>

          {others.map((item) => (
            <SmallCard key={item.title} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}
