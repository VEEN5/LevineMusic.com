export default function JournalSection({ content }) {
  if (!content) return null;

  return (
    <section id="journal" className="relative overflow-hidden scroll-mt-28 bg-[#0b0908] py-16 sm:scroll-mt-32 sm:py-24">
      <div className="absolute inset-0 bg-[linear-gradient(180deg,#0b0908,rgba(8,7,6,0.96))]" />
      <div className="grain-layer pointer-events-none absolute inset-0 opacity-10" />
      <div className="section-shell relative z-10">
        <p className="section-kicker">{content.eyebrow}</p>
        <h2 className="section-title max-w-4xl">{content.title}</h2>
        <p className="section-copy max-w-2xl text-stone-300">{content.intro}</p>

        <div className="mt-10 space-y-4">
          {content.entries?.map((entry, index) => (
            <article
              key={entry.title}
              className="grid gap-4 rounded-[1.6rem] border border-white/10 bg-black/25 p-6 md:grid-cols-[7rem_1fr] md:items-start"
            >
              <p className="font-serif text-3xl text-gold/80">{String(index + 1).padStart(2, "0")}</p>
              <div>
                <p className="text-[0.62rem] font-semibold uppercase tracking-[0.28em] text-gold">
                  {entry.kicker} · {entry.note}
                </p>
                <h3 className="mt-3 font-serif text-3xl font-semibold text-white">{entry.title}</h3>
                <p className="mt-3 max-w-2xl text-sm leading-7 text-stone-300">{entry.detail}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
