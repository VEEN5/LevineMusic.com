export default function LabelIntro({ content }) {
  const rooms = [
    {
      href: "#music",
      kicker: "01  ·  Music",
      title: "Music",
      copy: "Levine's catalog, videos, and the next single, held in the same dark room as the records.",
      cta: "Enter the music",
    },
    {
      href: "#engineering",
      kicker: "02  ·  Studio",
      title: "Engineering & Mixing",
      copy: "Mixing, vocal mixing, and mastering for other artists. Booking opens soon.",
      cta: "View the studio",
    },
    {
      href: "#visuals",
      kicker: "03  ·  Creative",
      title: "Visuals",
      copy: "Short films, video edits, portraits, and websites. The pictures around the music.",
      cta: "See the visuals",
    },
    {
      href: "#journal",
      kicker: "04  ·  Life",
      title: "Journal",
      copy: "Behind the scenes, session notes, and the days around the work. Pages opening soon.",
      cta: "Open the journal",
    },
  ];

  return (
    <section className="relative overflow-hidden border-y border-white/10 bg-[#0b0908] py-16 sm:py-20">
      <div className="grain-layer pointer-events-none absolute inset-0 opacity-10" />
      <div className="section-shell relative z-10">
        <p className="section-kicker">{content.labelName}</p>
        <h2 className="section-title max-w-4xl">A world around the work.</h2>
        <p className="section-copy max-w-2xl text-stone-300">
          {content.about?.bio} Music, mixing, pictures, and the life around them live here together.
        </p>
        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {rooms.map((room) => (
            <a
              key={room.href}
              href={room.href}
              className="group rounded-[1.75rem] border border-white/10 bg-white/[0.03] p-6 transition hover:border-gold/35 hover:bg-white/[0.05] sm:p-8"
            >
              <p className="text-[0.65rem] font-semibold uppercase tracking-[0.32em] text-gold">
                {room.kicker}
              </p>
              <h3 className="mt-4 font-serif text-4xl font-semibold text-white">{room.title}</h3>
              <p className="mt-4 max-w-md text-sm leading-7 text-stone-300">{room.copy}</p>
              <span className="mt-6 inline-flex min-h-11 items-center text-[0.68rem] font-semibold uppercase tracking-[0.24em] text-ivory">
                {room.cta}
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
