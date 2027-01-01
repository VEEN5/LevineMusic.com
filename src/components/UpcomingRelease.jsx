export default function UpcomingRelease({ release }) {
  if (!release?.title) return null;

  return (
    <section id="tethered" className="relative overflow-hidden bg-[#090807] py-16 sm:py-20">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(198,163,106,0.12),transparent_42%),linear-gradient(180deg,#090807,#070605)]" />
      <div className="section-shell relative z-10 text-center">
        <p className="section-kicker justify-center">Next from Levine</p>
        <h2 className="mx-auto font-serif text-5xl font-semibold uppercase tracking-[0.18em] text-white sm:text-7xl">
          {release.title}
        </h2>
        <p className="mt-5 text-[0.78rem] font-semibold uppercase tracking-[0.38em] text-gold">
          {release.status}
        </p>
        {release.releaseDateLabel ? (
          <p className="mt-4 text-sm font-medium tracking-[0.08em] text-stone-300">
            {release.releaseDateLabel}
          </p>
        ) : null}
        <p className="mx-auto mt-6 max-w-xl text-sm leading-7 text-stone-400">
          Streaming links will appear here when the single is out.
        </p>
      </div>
    </section>
  );
}
