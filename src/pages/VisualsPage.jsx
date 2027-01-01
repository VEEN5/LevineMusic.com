import { useState } from "react";
import InteriorCover from "../components/InteriorCover";

export default function VisualsPage({ content, bookingEmail }) {
  const [openArea, setOpenArea] = useState(null);
  if (!content) return null;

  return (
    <section className="page-stage relative min-h-[100svh] overflow-hidden">
      <div className="section-shell relative z-10 pb-16 pt-[calc(var(--header-offset)+1.5rem)]">
        <p className="section-kicker">{content.eyebrow}</p>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h1 className="section-title">{content.title}</h1>
            <p className="section-copy max-w-2xl text-stone-300">{content.intro}</p>
          </div>
          {content.camera ? (
            <p className="inline-flex min-h-11 items-center self-start rounded-full border border-gold/30 bg-gold/10 px-4 text-[0.68rem] font-semibold uppercase tracking-[0.24em] text-gold">
              Shot on {content.camera}
            </p>
          ) : null}
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {content.areas?.map((area) => {
            const isOpen = openArea === area.name;
            return (
              <InteriorCover
                key={area.name}
                image={area.coverArt}
                kicker={area.note}
                title={area.name}
                detail={area.detail}
                isOpen={isOpen}
                onToggle={() => setOpenArea(isOpen ? null : area.name)}
              />
            );
          })}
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
