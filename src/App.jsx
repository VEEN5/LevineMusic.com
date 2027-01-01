import { useCallback, useEffect, useState } from "react";
import CoverTransition from "./components/CoverTransition";
import SiteFooter from "./components/SiteFooter";
import SiteHeader from "./components/SiteHeader";
import { artistContent } from "./data/artistContent";
import { navigate, usePath } from "./lib/router";
import LandingPage from "./pages/LandingPage";
import MusicPage from "./pages/MusicPage";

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
  const isMusicPath = path === "/music" || path.startsWith("/music/");

  useEffect(() => {
    if (path !== "/" && !isMusicPath) {
      navigate("/", { replace: true });
    }
  }, [path, isMusicPath]);

  let page = <LandingPage content={artistContent} onOpenCover={handleOpenCover} />;
  if (isMusicPath) {
    page = <MusicPage content={artistContent} path={path} onOpenCover={handleOpenCover} />;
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
