import AppLink from "./AppLink";

export default function CoverTile({
  href,
  image,
  kicker,
  title,
  subtitle,
  accent = false,
  onOpen,
}) {
  return (
    <AppLink
      href={href}
      onNavigate={(event, to) => onOpen?.(event, to)}
      className="cover-tile group relative block aspect-square overflow-hidden rounded-[1.35rem] border border-white/10 bg-black/40 shadow-[0_24px_70px_rgba(0,0,0,0.38)]"
    >
      {image ? (
        <img
          src={image}
          alt=""
          className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-[1.05] group-focus-visible:scale-[1.05]"
        />
      ) : (
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(198,163,106,0.22),transparent_36%),linear-gradient(160deg,#1a1410,#070605)]" />
      )}
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.08),rgba(0,0,0,0.72))]" />
      <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
        {kicker ? (
          <p className="text-[0.62rem] font-semibold uppercase tracking-[0.28em] text-gold">
            {kicker}
          </p>
        ) : null}
        <h2 className={`mt-2 font-serif text-3xl font-semibold leading-none text-white sm:text-4xl ${accent ? "tracking-[0.08em]" : ""}`}>
          {title}
        </h2>
        {subtitle ? (
          <p className="mt-2 text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-stone-300">
            {subtitle}
          </p>
        ) : null}
        <p className="cover-open-hint mt-3 text-[0.62rem] font-semibold uppercase tracking-[0.22em] text-ivory">
          Open
        </p>
      </div>
    </AppLink>
  );
}
