import { useEffect, useState } from "react";
import { navigate } from "../lib/router";

function getTransitionKey(transition) {
  if (!transition) return "";
  const rect = transition.rect;
  return `${transition.to}:${Math.round(rect.top)}:${Math.round(rect.left)}:${Math.round(rect.width)}:${Math.round(rect.height)}`;
}

export default function CoverTransition({ transition, onDone }) {
  const transitionKey = getTransitionKey(transition);
  const [phase, setPhase] = useState("from");
  const [activeKey, setActiveKey] = useState("");

  if (transitionKey !== activeKey) {
    setActiveKey(transitionKey);
    setPhase("from");
  }

  const visiblePhase = transitionKey !== activeKey ? "from" : phase;

  useEffect(() => {
    if (!transition) return undefined;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    navigate(transition.to);

    if (reduceMotion) {
      onDone();
      return undefined;
    }

    let frameTwo = 0;
    const frameOne = window.requestAnimationFrame(() => {
      frameTwo = window.requestAnimationFrame(() => setPhase("expand"));
    });
    const fadeTimer = window.setTimeout(() => setPhase("fade"), 560);
    const doneTimer = window.setTimeout(() => onDone(), 860);

    return () => {
      window.cancelAnimationFrame(frameOne);
      window.cancelAnimationFrame(frameTwo);
      window.clearTimeout(fadeTimer);
      window.clearTimeout(doneTimer);
    };
  }, [transition, onDone]);

  if (!transition) return null;

  const rect = transition.rect;
  const viewportWidth = window.innerWidth;
  const viewportHeight = window.innerHeight;
  const scale = Math.max(
    viewportWidth / Math.max(rect.width, 1),
    viewportHeight / Math.max(rect.height, 1),
  );
  const dx = viewportWidth / 2 - (rect.left + rect.width / 2);
  const dy = viewportHeight / 2 - (rect.top + rect.height / 2);
  const expanded = visiblePhase === "expand" || visiblePhase === "fade";

  return (
    <div className="cover-transition fixed inset-0 z-[80]" aria-hidden="true">
      <div
        className="cover-transition-scrim absolute inset-0 bg-[#080706]"
        style={{ opacity: expanded ? 0.72 : 0 }}
      />
      <div
        key={transitionKey}
        className="cover-transition-card absolute overflow-hidden bg-black shadow-[0_30px_90px_rgba(0,0,0,0.55)]"
        style={{
          top: rect.top,
          left: rect.left,
          width: rect.width,
          height: rect.height,
          borderRadius: expanded ? 0 : "1.35rem",
          opacity: visiblePhase === "fade" ? 0 : 1,
          transform: expanded
            ? `translate3d(${dx}px, ${dy}px, 0) scale(${scale})`
            : "translate3d(0, 0, 0) scale(1)",
          transition: visiblePhase === "from" ? "none" : undefined,
        }}
      >
        {transition.image ? (
          <img src={transition.image} alt="" className="h-full w-full object-cover" />
        ) : (
          <div className="h-full w-full bg-[radial-gradient(circle_at_30%_20%,rgba(198,163,106,0.22),transparent_36%),linear-gradient(160deg,#1a1410,#070605)]" />
        )}
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.12),rgba(0,0,0,0.55))]" />
        {transition.title ? (
          <p className="absolute inset-x-0 bottom-0 p-5 font-serif text-3xl font-semibold text-white sm:text-5xl">
            {transition.title}
          </p>
        ) : null}
      </div>
    </div>
  );
}
