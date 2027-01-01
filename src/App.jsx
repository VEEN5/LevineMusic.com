import { useCallback, useState } from "react";
import CoverTransition from "./components/CoverTransition";
import SiteFooter from "./components/SiteFooter";
import SiteHeader from "./components/SiteHeader";
import { artistContent } from "./data/artistContent";
import { usePath } from "./lib/router";
import EngineeringPage from "./pages/EngineeringPage";
import JournalPage from "./pages/JournalPage";
import LandingPage from "./pages/LandingPage";
import MusicPage from "./pages/MusicPage";
import VisualsPage from "./pages/VisualsPage";

export default function App() {
  const path = usePath();
  const [transition, setTransition] = useState(null);

  const handleOpenCover = useCallback((event, to, tile) => {
    const rect = event.currentTarget.getBoundingClientRect();
    setTransition({
      to,
      image: tile?.image || "",
      title: tile?.title || "",
      rect: {
        top: rect.top,
        left: rect.left,
        width: rect.width,
        height: rect.height,
      },
    });
  }, []);

  const clearTransition = useCallback(() => setTransition(null), []);

  let page = <LandingPage content={artistContent} onOpenCover={handleOpenCover} />;
  if (path === "/music" || path.startsWith("/music/")) {
    page = <MusicPage content={artistContent} path={path} onOpenCover={handleOpenCover} />;
  } else if (path === "/engineering") {
    page = (
      <EngineeringPage
        content={artistContent.engineering}
        bookingEmail={artistContent.contact.bookingEmail}
      />
    );
  } else if (path === "/visuals") {
    page = (
      <VisualsPage
        content={artistContent.visuals}
        bookingEmail={artistContent.contact.bookingEmail}
      />
    );
  } else if (path === "/journal") {
    page = <JournalPage content={artistContent.journal} />;
  }

  return (
    <div className="relative overflow-hidden bg-ink text-stone-100">
      <div className="pointer-events-none fixed inset-0 opacity-40">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(198,163,106,0.08),transparent_35%),radial-gradient(circle_at_80%_20%,rgba(138,36,36,0.1),transparent_26%),linear-gradient(180deg,rgba(255,255,255,0.02),transparent_18%,transparent_82%,rgba(255,255,255,0.02))]" />
        <div className="grain-layer absolute inset-0" />
      </div>

      <SiteHeader content={artistContent} />
      <main className="relative z-10">{page}</main>
      {path !== "/" ? <SiteFooter content={artistContent} /> : null}
      <CoverTransition transition={transition} onDone={clearTransition} />
    </div>
  );
}
