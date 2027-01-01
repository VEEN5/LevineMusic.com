import { useState } from "react";
import InteriorCover from "../components/InteriorCover";

export default function JournalPage({ content }) {
  const [openEntry, setOpenEntry] = useState(null);
  if (!content) return null;

  return (
    <section className="page-stage relative min-h-[100svh] overflow-hidden">
      <div className="section-shell relative z-10 pb-16 pt-[calc(var(--header-offset)+1.5rem)]">
        <p className="section-kicker">{content.eyebrow}</p>
        <h1 className="section-title max-w-4xl">{content.title}</h1>
        <p className="section-copy max-w-2xl text-stone-300">{content.intro}</p>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {content.entries?.map((entry, index) => {
            const isOpen = openEntry === entry.title;
            return (
              <InteriorCover
                key={entry.title}
                image={entry.coverArt}
                kicker={`${entry.kicker} · ${entry.note}`}
                title={entry.title}
                detail={entry.detail}
                indexLabel={String(index + 1).padStart(2, "0")}
                isOpen={isOpen}
                onToggle={() => setOpenEntry(isOpen ? null : entry.title)}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
