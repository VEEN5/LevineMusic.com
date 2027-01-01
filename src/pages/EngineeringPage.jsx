import { useState } from "react";
import InteriorCover from "../components/InteriorCover";

export default function EngineeringPage({ content, bookingEmail }) {
  const [openService, setOpenService] = useState(null);
  if (!content) return null;

  return (
    <section className="page-stage relative min-h-[100svh] overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_12%_18%,rgba(198,163,106,0.1),transparent_28%),radial-gradient(circle_at_88%_80%,rgba(138,36,36,0.14),transparent_30%)]" />
      <div className="section-shell relative z-10 pb-16 pt-[calc(var(--header-offset)+1.5rem)]">
        <p className="section-kicker">{content.eyebrow}</p>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h1 className="section-title">{content.title}</h1>
            <p className="section-copy max-w-2xl text-stone-300">{content.intro}</p>
          </div>
          <p className="inline-flex min-h-11 items-center self-start rounded-full border border-gold/30 bg-gold/10 px-4 text-[0.68rem] font-semibold uppercase tracking-[0.24em] text-gold">
            {content.bookingStatus}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {content.services?.map((service) => {
            const isOpen = openService === service.name;
            return (
              <InteriorCover
                key={service.name}
                image={service.coverArt}
                kicker={service.note}
                title={service.name}
                detail={service.detail}
                isOpen={isOpen}
                onToggle={() => setOpenService(isOpen ? null : service.name)}
              />
            );
          })}
        </div>

        {content.tools?.length ? (
          <div className="mt-10 rounded-[1.6rem] border border-white/10 bg-white/[0.03] px-6 py-6">
            <p className="text-[0.62rem] font-semibold uppercase tracking-[0.3em] text-stone-400">In the room</p>
            <p className="mt-3 font-serif text-2xl text-ivory sm:text-3xl">{content.tools.join("  ·  ")}</p>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-stone-400">
              Studio One and Logic for the session. Waves plugins for the chain. Rates and session details will be posted when booking opens.
            </p>
          </div>
        ) : null}

        {bookingEmail ? (
          <a href={`mailto:${bookingEmail}`} className="button-primary mt-10 min-w-[15rem]">
            {content.inquiryLabel}
          </a>
        ) : null}
      </div>
    </section>
  );
}
