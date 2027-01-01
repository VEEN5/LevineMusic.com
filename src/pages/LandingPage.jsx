import { useEffect, useRef, useState } from "react";
import CoverTile from "../components/CoverTile";
import AppLink from "../components/AppLink";

export default function LandingPage({ content, onOpenCover }) {
  const videoRef = useRef(null);
  const [isMuted, setIsMuted] = useState(true);
  const [showVideo, setShowVideo] = useState(false);
  const featuredRelease = content.featuredRelease;
  const heroVideo = featuredRelease?.heroVideo || featuredRelease?.backgroundVideo || "";
  const heroImage = featuredRelease?.heroImage || featuredRelease?.backgroundImage || "";
  const releases = content.music?.releases || [];
  const musicCover = releases[releases.length - 1]?.coverArt || heroImage;

  useEffect(() => {
    const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    function updateVideoMode() {
      setShowVideo(Boolean(heroVideo) && !reducedMotionQuery.matches);
    }

    updateVideoMode();

    if (reducedMotionQuery.addEventListener) {
      reducedMotionQuery.addEventListener("change", updateVideoMode);
    } else {
      reducedMotionQuery.addListener(updateVideoMode);
    }

    return () => {
      if (reducedMotionQuery.removeEventListener) {
        reducedMotionQuery.removeEventListener("change", updateVideoMode);
      } else {
        reducedMotionQuery.removeListener(updateVideoMode);
      }
    };
  }, [heroVideo]);

  useEffect(() => {
    function handleExternalSound(event) {
      if (event.detail?.source === "hero") return;
      const video = videoRef.current;
      if (!video) return;
      video.muted = true;
      video.pause();
      video.currentTime = 0;
      setIsMuted(true);
    }

    window.addEventListener("levine:sound-on", handleExternalSound);
    return () => window.removeEventListener("levine:sound-on", handleExternalSound);
  }, []);

  function handleToggleSound() {
    const video = videoRef.current;
    if (!video) return;

    const nextMuted = !video.muted;
    video.muted = nextMuted;
    setIsMuted(nextMuted);

    if (!nextMuted) {
      window.dispatchEvent(new CustomEvent("levine:sound-on", { detail: { source: "hero" } }));
      video.currentTime = 0;
      video.play().catch(() => {
        video.muted = true;
        setIsMuted(true);
      });
    } else {
      video.pause();
      video.currentTime = 0;
      video.play().catch(() => {});
    }
  }

  const musicTile = {
    href: "/music",
    image: musicCover,
    kicker: "01",
    title: "Music",
    subtitle: "Levine's Music",
  };

  return (
    <section className="landing-stage relative overflow-hidden">
      <div className="absolute inset-0">
        {heroImage ? (
          <img
            src={heroImage}
            alt="Dark cinematic background"
            fetchPriority="high"
            className="absolute inset-0 h-full w-full object-cover opacity-35 blur-[1px]"
          />
        ) : null}
        {showVideo ? (
          <video
            ref={videoRef}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster={heroImage || undefined}
            className="absolute inset-0 h-full w-full object-cover opacity-30"
          >
            <source src={heroVideo} type="video/mp4" />
          </video>
        ) : null}
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,7,6,0.55),rgba(8,7,6,0.88))]" />
        <div className="grain-layer absolute inset-0" />
      </div>

      <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-6xl flex-col items-center justify-center px-5 pb-10 pt-[calc(var(--header-offset)+1.25rem)] sm:px-8">
        <div className="mb-8 flex w-full max-w-[28rem] flex-col items-center gap-4 text-center">
          <div>
            <p className="text-[0.68rem] font-semibold uppercase tracking-[0.42em] text-gold">
              {content.labelName}
            </p>
            <h1 className="mt-3 font-serif text-5xl font-bold uppercase tracking-[0.1em] text-white sm:text-7xl">
              {content.artistName}
            </h1>
          </div>
          {showVideo ? (
            <button
              type="button"
              onClick={handleToggleSound}
              className="inline-flex min-h-11 items-center rounded-full border border-white/15 bg-black/25 px-4 py-2 text-[0.68rem] font-semibold uppercase tracking-[0.28em] text-stone-200"
            >
              {isMuted ? "Tap for Sound" : "Sound On"}
            </button>
          ) : null}
        </div>

        <div className="w-full max-w-[22rem] sm:max-w-[26rem] md:max-w-[28rem]">
          <CoverTile
            {...musicTile}
            onOpen={(event, to) => onOpenCover(event, to, musicTile)}
          />
        </div>

        <AppLink
          href="/music"
          onNavigate={(event, to) => onOpenCover(event, to, musicTile)}
          className="button-secondary mt-8"
        >
          {content.heroMusicLabel}
        </AppLink>
      </div>
    </section>
  );
}
