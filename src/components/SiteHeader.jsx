export default function SiteHeader({ content }) {
  const links = [
    { href: "#music", label: "Music" },
    { href: "#engineering", label: "Engineering" },
    { href: "#visuals", label: "Visuals" },
    { href: "#journal", label: "Journal" },
  ];

  return (
    <header className="site-header fixed inset-x-0 top-0 z-40 border-b border-white/10 bg-[#080706]/78 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl flex-col gap-2 py-3 md:min-h-[4.75rem] md:flex-row md:items-center md:justify-between md:gap-4">
        <a href="#top" className="min-w-0">
          <p className="text-[0.62rem] font-semibold uppercase tracking-[0.38em] text-gold">
            {content.previewNote}
          </p>
          <p className="font-serif text-xl font-semibold uppercase tracking-[0.16em] text-ivory sm:text-2xl">
            {content.labelName}
          </p>
        </a>
        <nav
          aria-label="Enivel Records"
          className="flex flex-wrap items-center gap-x-1 gap-y-0 md:gap-2"
        >
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="inline-flex min-h-11 items-center rounded-full px-2.5 text-[0.64rem] font-semibold uppercase tracking-[0.16em] text-stone-200 transition hover:text-white sm:px-3 sm:text-[0.68rem] sm:tracking-[0.2em]"
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
