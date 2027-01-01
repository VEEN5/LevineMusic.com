import { useEffect, useMemo, useRef, useState } from "react";
import CoverTile from "../components/CoverTile";
import AppLink from "../components/AppLink";
import { navigate, slugify } from "../lib/router";

function getCountdownParts(milliseconds) {
  const totalSeconds = Math.max(0, Math.floor(milliseconds / 1000));
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return [
    { label: "Days", value: String(days) },
    { label: "Hours", value: String(hours).padStart(2, "0") },
    { label: "Minutes", value: String(minutes).padStart(2, "0") },
    { label: "Seconds", value: String(seconds).padStart(2, "0") },
  ];
}

export default function MusicPage({ content, path, onOpenCover }) {
  const featuredRelease = content.featuredRelease;
  const upcoming = content.upcomingRelease;
  const releases = content.music?.releases || [];
  const releaseTime = featuredRelease?.releaseDate
    ? new Date(featuredRelease.releaseDate).getTime()
    : 0;
  const [timeUntilRelease, setTimeUntilRelease] = useState(() =>
    Math.max(0, releaseTime - Date.now()),
  );
  const isReleaseAvailable = timeUntilRelease === 0;
  const countdownParts = getCountdownParts(timeUntilRelease);
  const hasFeaturedTrackLinks = featuredRelease?.platformLinks?.length
    && featuredRelease.platformLinks.every((platform) => platform.href);
  const heroReleaseLinks = isReleaseAvailable && hasFeaturedTrackLinks
    ? featuredRelease.platformLinks
    : content.heroReleaseLinks;
  const heroTitle = featuredRelease?.title || "";
  const heroStatus = featuredRelease?.announcement || `${heroTitle} Out Now`;
  const primaryCta = featuredRelease?.primaryCta;

  const openedSlug = path.startsWith("/music/") ? path.slice("/music/".length) : "";
  const openedRelease = useMemo(() => {
    if (!openedSlug) return null;
    if (upcoming && slugify(upcoming.title) === openedSlug) {
      return { ...upcoming, comingSoon: true, coverArt: "", platformLinks: [] };
    }
    return releases.find((release) => slugify(release.title) === openedSlug) || null;
  }, [openedSlug, releases, upcoming]);
  const activeReleaseIndex = openedRelease && !openedRelease.comingSoon
    ? releases.findIndex((release) => release.title === openedRelease.title)
    : -1;

  const sectionRef = useRef(null);
  const videoRef = useRef(null);
  const [showVideo, setShowVideo] = useState(false);
  const currentBackgroundImage = openedRelease?.backgroundImage || openedRelease?.coverArt || "";
  const currentBackgroundVideo = openedRelease?.backgroundVideo || "";
  const currentPlatformLinks = openedRelease?.platformLinks || [];

  useEffect(() => {
    const updateCountdown = () => {
      setTimeUntilRelease(Math.max(0, releaseTime - Date.now()));
    };
    updateCountdown();
    const interval = window.setInterval(updateCountdown, 1000);
    return () => window.clearInterval(interval);
  }, [releaseTime]);

  useEffect(() => {
    const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    function updateVideoMode() {
      setShowVideo(Boolean(currentBackgroundVideo) && !reducedMotionQuery.matches);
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
  }, [currentBackgroundVideo]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !showVideo || !openedRelease || openedRelease.comingSoon) {
      if (video) {
        video.muted = true;
        video.pause();
        video.currentTime = 0;
      }
      return undefined;
    }

    let cancelled = false;
    const interactionEvents = ["pointerdown", "keydown", "touchstart"];
    const removeInteractionListeners = () => {
      interactionEvents.forEach((eventName) => {
        window.removeEventListener(eventName, startCurrentSong);
      });
    };

    function startCurrentSong() {
      if (cancelled) return;
      removeInteractionListeners();
      video.muted = false;
      video.currentTime = 0;
      video.play().then(() => {
        window.dispatchEvent(new CustomEvent("levine:sound-on", { detail: { source: "music" } }));
      }).catch(() => {
        video.muted = true;
        video.play().catch(() => {});
        interactionEvents.forEach((eventName) => {
          window.addEventListener(eventName, startCurrentSong, { once: true, passive: true });
        });
      });
    }

    startCurrentSong();

    return () => {
      cancelled = true;
      removeInteractionListeners();
      video.muted = true;
      video.pause();
      video.currentTime = 0;
    };
  }, [openedRelease, currentBackgroundVideo, showVideo]);

  useEffect(() => {
    function handleExternalSound(event) {
      if (event.detail?.source === "music") return;
      const video = videoRef.current;
      if (!video) return;
      video.muted = true;
      video.pause();
      video.currentTime = 0;
    }

    window.addEventListener("levine:sound-on", handleExternalSound);
    return () => window.removeEventListener("levine:sound-on", handleExternalSound);
  }, []);

  useEffect(() => {
    function onKey(event) {
      if (event.key === "Escape" && openedRelease) {
        navigate("/music");
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [openedRelease]);

  return (
    <section ref={sectionRef} className="page-stage relative min-h-[100svh] overflow-hidden">
      <div className="section-shell relative z-10 pb-16 pt-[calc(var(--header-offset)+1.5rem)]">
        <p className="section-kicker">Enivel Records · Music</p>
        <h1 className="section-title">The records</h1>
        <p className="section-copy text-stone-300">Open a cover to play the song, read the note, and find the links.</p>

        {heroTitle ? (
          <div className="mt-8 rounded-[1.6rem] border border-white/10 bg-black/30 p-5">
            <p className="text-xl font-black uppercase tracking-[0.16em] text-white">{heroTitle}</p>
            {heroStatus && isReleaseAvailable ? (
              <p className="mt-2 text-[0.78rem] font-bold uppercase tracking-[0.32em] text-[#d94a4a]">
                {heroStatus}
              </p>
            ) : null}
            {heroStatus && !isReleaseAvailable ? (
              <div className="mt-5 flex w-full max-w-xl flex-wrap items-stretch gap-2" role="timer" aria-label={`Time until ${heroTitle} releases`}>
                {countdownParts.map((part) => (
                  <div key={part.label} className="min-w-[4.8rem] flex-1 rounded-xl border border-white/10 bg-black/45 px-3 py-3 text-center">
                    <span className="block text-3xl font-black leading-none text-white">{part.value}</span>
                    <span className="mt-2 block text-[0.62rem] font-bold uppercase tracking-[0.12em] text-stone-300">{part.label}</span>
                  </div>
                ))}
              </div>
            ) : null}
            {primaryCta?.href ? (
              <a
                href={primaryCta.href}
                target="_blank"
                rel="noopener noreferrer external"
                className="button-primary mt-5 min-w-[15rem]"
              >
                {primaryCta.label || `Watch ${heroTitle}`}
              </a>
            ) : null}
            {heroReleaseLinks?.length ? (
              <div className="mt-5 flex flex-wrap gap-3">
                {heroReleaseLinks.map((platform) =>
                  platform.href ? (
                    <a
                      key={platform.label}
                      href={platform.href}
                      target="_blank"
                      rel="noopener noreferrer external"
                      className="chip-link"
                    >
                      {platform.label}
                    </a>
                  ) : null,
                )}
              </div>
            ) : null}
          </div>
        ) : null}

        <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3">
          {releases.map((release) => (
            <CoverTile
              key={release.title}
              href={`/music/${slugify(release.title)}`}
              image={release.coverArt}
              kicker={release.subtitle || "Music"}
              title={release.title}
              onOpen={(event, to) => onOpenCover(event, to, { image: release.coverArt, title: release.title })}
            />
          ))}
          {upcoming?.title ? (
            <CoverTile
              href={`/music/${slugify(upcoming.title)}`}
              kicker={upcoming.status}
              title={upcoming.title}
              subtitle={upcoming.releaseDateLabel}
              onOpen={(event, to) => onOpenCover(event, to, { image: "", title: upcoming.title })}
            />
          ) : null}
        </div>
      </div>

      {openedRelease ? (
        <div className="release-overlay fixed inset-0 z-50 overflow-y-auto bg-[#080706]/92 backdrop-blur-md">
          <div className="absolute inset-0">
            {currentBackgroundImage ? (
              <img src={currentBackgroundImage} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full object-cover opacity-30 blur-[1px]" />
            ) : null}
            {showVideo && currentBackgroundVideo ? (
              <video
                key={currentBackgroundVideo}
                ref={videoRef}
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                poster={currentBackgroundImage || undefined}
                className="absolute inset-0 h-full w-full object-cover opacity-72"
              >
                <source src={currentBackgroundVideo} type="video/mp4" />
              </video>
            ) : null}
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,7,6,0.45),rgba(8,7,6,0.78))]" />
          </div>

          <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-4xl flex-col px-5 pb-[calc(2rem+env(safe-area-inset-bottom))] pt-[calc(var(--header-offset)+1rem)]">
            <div className="mb-6 flex items-center justify-between gap-3">
              <AppLink href="/music" className="inline-flex min-h-11 items-center rounded-full border border-white/15 bg-black/35 px-4 text-[0.68rem] font-semibold uppercase tracking-[0.2em]">
                Back to covers
              </AppLink>
              <div className="flex gap-2">
                {activeReleaseIndex > 0 ? (
                  <button
                    type="button"
                    onClick={() => navigate(`/music/${slugify(releases[activeReleaseIndex - 1].title)}`)}
                    aria-label="Go to previous song"
                    className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/60 bg-white text-black"
                  >
                    <span className="text-xl leading-none">&#8592;</span>
                  </button>
                ) : null}
                {activeReleaseIndex >= 0 && activeReleaseIndex < releases.length - 1 ? (
                  <button
                    type="button"
                    onClick={() => navigate(`/music/${slugify(releases[activeReleaseIndex + 1].title)}`)}
                    aria-label="Go to next song"
                    className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/60 bg-white text-black"
                  >
                    <span className="text-xl leading-none">&#8594;</span>
                  </button>
                ) : null}
              </div>
            </div>

            <p className="section-kicker">{openedRelease.subtitle || openedRelease.status || "Music"}</p>
            <h2 className="section-title">{openedRelease.title}</h2>
            {openedRelease.releaseDateLabel ? (
              <p className="mt-3 text-sm text-stone-300">{openedRelease.releaseDateLabel}</p>
            ) : null}
            {openedRelease.description ? (
              <p className="section-copy text-soft-glow max-w-3xl">{openedRelease.description}</p>
            ) : null}
            {openedRelease.comingSoon ? (
              <p className="mt-5 text-sm leading-7 text-stone-300">Streaming links will appear here when the single is out.</p>
            ) : null}

            {currentPlatformLinks.length ? (
              <div className="mt-6 flex flex-wrap gap-3">
                {currentPlatformLinks.map((platform) =>
                  platform.href ? (
                    <a
                      key={platform.label}
                      href={platform.href}
                      target="_blank"
                      rel="noopener noreferrer external"
                      className="inline-flex min-h-11 items-center rounded-full border border-white/15 bg-black/30 px-4 py-2 text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-stone-100"
                    >
                      {platform.label}
                    </a>
                  ) : (
                    <button
                      key={platform.label}
                      type="button"
                      onClick={() => window.alert(platform.status || "Coming soon")}
                      className="inline-flex min-h-11 items-center rounded-full border border-white/15 bg-black/30 px-4 py-2 text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-stone-100"
                    >
                      {platform.label}
                    </button>
                  ),
                )}
              </div>
            ) : null}

            {openedRelease.coverArt ? (
              <div className="mt-8 max-w-[17rem]">
                <div className="overflow-hidden rounded-[1.5rem] border border-white/10 bg-black/45">
                  <img
                    src={openedRelease.coverArt}
                    alt={`${openedRelease.title} cover art`}
                    className="aspect-square w-full object-cover"
                  />
                </div>
              </div>
            ) : null}
          </div>
        </div>
      ) : null}
    </section>
  );
}
