import EngineeringSection from "./components/EngineeringSection";
import Hero from "./components/Hero";
import JournalSection from "./components/JournalSection";
import LabelIntro from "./components/LabelIntro";
import MusicSection from "./components/MusicSection";
import SiteFooter from "./components/SiteFooter";
import SiteHeader from "./components/SiteHeader";
import UpcomingRelease from "./components/UpcomingRelease";
import VisualsSection from "./components/VisualsSection";
import { artistContent } from "./data/artistContent";

export default function App() {
  return (
    <div className="relative overflow-hidden bg-ink text-stone-100">
      <div className="pointer-events-none fixed inset-0 opacity-40">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(198,163,106,0.08),transparent_35%),radial-gradient(circle_at_80%_20%,rgba(138,36,36,0.1),transparent_26%),linear-gradient(180deg,rgba(255,255,255,0.02),transparent_18%,transparent_82%,rgba(255,255,255,0.02))]" />
        <div className="grain-layer absolute inset-0" />
      </div>

      <SiteHeader content={artistContent} />

      <main className="relative z-10">
        <Hero content={artistContent} />
        <LabelIntro content={artistContent} />
        <MusicSection content={artistContent.music} />
        <UpcomingRelease release={artistContent.upcomingRelease} />
        <EngineeringSection
          content={artistContent.engineering}
          bookingEmail={artistContent.contact.bookingEmail}
        />
        <VisualsSection
          content={artistContent.visuals}
          bookingEmail={artistContent.contact.bookingEmail}
        />
        <JournalSection content={artistContent.journal} />
      </main>

      <SiteFooter content={artistContent} />
    </div>
  );
}
