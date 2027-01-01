export default function InteriorCover({
  image,
  kicker,
  title,
  detail,
  indexLabel,
  isOpen,
  onToggle,
}) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-expanded={isOpen}
      className={`interior-cover cover-tile group relative aspect-square overflow-hidden rounded-[1.35rem] border text-left shadow-[0_24px_70px_rgba(0,0,0,0.38)] ${
        isOpen ? "border-gold/45" : "border-white/10"
      }`}
    >
      <span className={`interior-cover-inner ${isOpen ? "is-open" : ""}`}>
        <span className="interior-cover-face interior-cover-front">
          {image ? (
            <img
              src={image}
              alt=""
              className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-[1.04]"
            />
          ) : (
            <span className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(198,163,106,0.22),transparent_36%),linear-gradient(160deg,#1a1410,#070605)]" />
          )}
          <span className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.08),rgba(0,0,0,0.78))]" />
          <span className="absolute inset-x-0 bottom-0 p-5">
            {indexLabel ? (
              <span className="block font-serif text-3xl text-gold/80">{indexLabel}</span>
            ) : null}
            {kicker ? (
              <span className="mt-2 block text-[0.62rem] font-semibold uppercase tracking-[0.28em] text-gold">
                {kicker}
              </span>
            ) : null}
            <span className="mt-2 block font-serif text-3xl font-semibold leading-none text-white">
              {title}
            </span>
            <span className="mt-3 block text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-stone-300">
              Tap to open
            </span>
          </span>
        </span>
        <span className="interior-cover-face interior-cover-back">
          <span className="flex h-full flex-col justify-end p-5">
            {kicker ? (
              <span className="text-[0.62rem] font-semibold uppercase tracking-[0.28em] text-gold">
                {kicker}
              </span>
            ) : null}
            <span className="mt-3 font-serif text-3xl font-semibold leading-none text-white">
              {title}
            </span>
            <span className="mt-4 text-sm leading-7 text-stone-200">{detail}</span>
            <span className="mt-4 text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-stone-400">
              Tap to close
            </span>
          </span>
        </span>
      </span>
    </button>
  );
}
