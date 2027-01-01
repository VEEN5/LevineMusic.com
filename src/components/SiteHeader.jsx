import { useEffect, useState } from "react";
import { navigate } from "../lib/router";
import AppLink from "./AppLink";

export default function SiteHeader({ content }) {
  const [isSocialsOpen, setIsSocialsOpen] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle("socials-open", isSocialsOpen);
    return () => document.documentElement.classList.remove("socials-open");
  }, [isSocialsOpen]);
  const links = [
    { href: "/music", label: "Music" },
    { href: "/engineering", label: "Engineering" },
    { href: "/visuals", label: "Visuals" },
    { href: "/journal", label: "Journal" },
  ];

  function openSection(event, to) {
    if (window.location.pathname === to || window.location.pathname.startsWith(`${to}/`)) {
      return;
    }
    navigate(to);
  }

  return (
    <header className="site-header fixed inset-x-0 top-0 z-40 border-b border-white/10 bg-[#080706]/78 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl flex-col gap-2 py-3 md:min-h-[4.75rem] md:flex-row md:items-center md:justify-between md:gap-4">
        <div className="flex items-start justify-between gap-3">
          <AppLink href="/" className="min-w-0">
            <p className="text-[0.62rem] font-semibold uppercase tracking-[0.38em] text-gold">
              {content.previewNote}
            </p>
            <p className="whitespace-nowrap font-serif text-lg font-semibold uppercase tracking-[0.12em] text-ivory sm:text-2xl sm:tracking-[0.16em]">
              {content.labelName}
            </p>
          </AppLink>
          <div className="flex items-center gap-2 md:hidden">
            {content.contact.bookingEmail ? (
              <a
                href={`mailto:${content.contact.bookingEmail}`}
                className="inline-flex min-h-11 items-center whitespace-nowrap rounded-full border border-white/15 bg-black/35 px-3 text-[0.62rem] font-bold uppercase tracking-[0.16em] text-stone-100"
              >
                Contact Levine
              </a>
            ) : null}
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-2 md:justify-end">
          <nav aria-label="Enivel Records" className="flex flex-wrap items-center gap-x-1 gap-y-0 md:gap-2">
            {links.map((link) => (
              <AppLink
                key={link.href}
                href={link.href}
                onNavigate={(event, to) => openSection(event, to)}
                className="inline-flex min-h-11 items-center rounded-full px-2.5 text-[0.64rem] font-semibold uppercase tracking-[0.16em] text-stone-200 transition hover:text-white sm:px-3 sm:text-[0.68rem] sm:tracking-[0.2em]"
              >
                {link.label}
              </AppLink>
            ))}
          </nav>
          <div className="hidden items-center gap-2 md:flex">
            {content.contact.bookingEmail ? (
              <a
                href={`mailto:${content.contact.bookingEmail}`}
                className="inline-flex min-h-11 items-center rounded-full border border-white/15 bg-black/35 px-4 text-[0.68rem] font-bold uppercase tracking-[0.22em] text-stone-100"
              >
                Contact Levine
              </a>
            ) : null}
            {content.contact.socialLinks?.length ? (
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setIsSocialsOpen((isOpen) => !isOpen)}
                  aria-expanded={isSocialsOpen}
                  className="inline-flex min-h-11 items-center rounded-full border border-white/15 bg-black/35 px-4 text-[0.68rem] font-bold uppercase tracking-[0.22em] text-stone-100"
                >
                  Levine Socials
                </button>
                {isSocialsOpen ? (
                  <div className="absolute right-0 mt-3 min-w-40 overflow-hidden rounded-2xl border border-white/10 bg-black/80 p-2 text-right shadow-[0_18px_45px_rgba(0,0,0,0.35)] backdrop-blur-md">
                    {content.contact.socialLinks.map((social) => (
                      <a
                        key={social.label}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer external"
                        className="block min-h-11 rounded-xl px-4 py-3 text-[0.72rem] font-bold uppercase tracking-[0.22em] text-stone-100 transition hover:bg-white/10 hover:text-white"
                      >
                        {social.label}
                      </a>
                    ))}
                  </div>
                ) : null}
              </div>
            ) : null}
          </div>
        </div>
        <div className="md:hidden">
          {content.contact.socialLinks?.length ? (
            <div>
              <button
                type="button"
                onClick={() => setIsSocialsOpen((isOpen) => !isOpen)}
                aria-expanded={isSocialsOpen}
                className="inline-flex min-h-11 items-center rounded-full border border-white/15 bg-black/35 px-3 text-[0.62rem] font-bold uppercase tracking-[0.16em] text-stone-100"
              >
                Levine Socials
              </button>
              {isSocialsOpen ? (
                <div className="mt-2 flex flex-wrap gap-2">
                  {content.contact.socialLinks.map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer external"
                      className="inline-flex min-h-11 items-center rounded-full border border-white/15 bg-black/50 px-4 text-[0.68rem] font-bold uppercase tracking-[0.18em] text-stone-100"
                    >
                      {social.label}
                    </a>
                  ))}
                </div>
              ) : null}
            </div>
          ) : null}
        </div>
      </div>
    </header>
  );
}
