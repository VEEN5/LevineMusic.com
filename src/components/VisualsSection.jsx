export default function VisualsSection({ content, bookingEmail }) {
  if (!content) return null;

  return (
    <section id="visuals" className="relative overflow-hidden scroll-mt-28 bg-[#090807] py-16 sm:scroll-mt-32 sm:py-24">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_10%,rgba(198,163,106,0.1),transparent_30%),radial-gradient(circle_at_10%_80%,rgba(138,36,36,0.12),transparent_28%)]" />
      <div className="grain-layer pointer-events-none absolute inset-0 opacity-10" />
      <div className="section-shell relative z-10">
        <p className="section-kicker">{content.eyebrow}</p>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2 className="section-title">{content.title}</h2>
            <p className="section-copy max-w-2xl text-stone-300">{content.intro}</p>
          </div>
          {content.camera ? (
            <p className="inline-flex min-h-11 items-center self-start rounded-full border border-gold/30 bg-gold/10 px-4 text-[0.68rem] font-semibold uppercase tracking-[0.24em] text-gold">
              Shot on {content.camera}
            </p>
          ) : null}
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {content.areas?.map((area) => (
            <article
              key={area.name}
              className="rounded-[1.6rem] border border-white/10 bg-black/30 p-6 shadow-[0_18px_50px_rgba(0,0,0,0.28)]"
            >
              <p className="text-[0.62rem] font-semibold uppercase tracking-[0.28em] text-gold">
                {area.note}
              </p>
              <h3 className="mt-4 font-serif text-3xl font-semibold text-white">{area.name}</h3>
              <p className="mt-4 text-sm leading-7 text-stone-300">{area.detail}</p>
            </article>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap gap-3">
          {content.youtube?.href ? (
            <a
              href={content.youtube.href}
              target="_blank"
              rel="noopener noreferrer external"
              className="button-secondary min-w-[12rem]"
            >
              {content.youtube.label}
            </a>
          ) : null}
          {bookingEmail ? (
            <a href={`mailto:${bookingEmail}`} className="button-primary min-w-[12rem]">
              Ask about creative work
            </a>
          ) : null}
        </div>
      </div>
    </section>
  );
}
