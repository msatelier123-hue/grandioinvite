"use client";

import { useLayoutEffect, useState } from "react";
import { LogoMark } from "./Logo";

const SESSION_KEY = "grandio-intro-seen";

type Phase = "hidden" | "entering" | "leaving";

// A brief, once-per-session overture: the mark appears inside a cloud of
// dispersing smoke, then the whole thing dissolves to reveal the page.
// Server-rendered output is always `null` (phase starts "hidden"), so
// no-JS visitors and crawlers see the real page immediately — the overlay
// only ever appears client-side, via useLayoutEffect, before first paint.
export function IntroLoader() {
  const [phase, setPhase] = useState<Phase>("hidden");

  useLayoutEffect(() => {
    if (window.sessionStorage.getItem(SESSION_KEY) === "1") return;
    window.sessionStorage.setItem(SESSION_KEY, "1");

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) return;

    // Kicks off the one-time entrance animation on mount; there is no prior
    // render this could be computed in, so it's exempt from the "no
    // setState in effect" guideline.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setPhase("entering");
    const leaveTimer = window.setTimeout(() => setPhase("leaving"), 1500);
    const hideTimer = window.setTimeout(() => setPhase("hidden"), 2300);
    return () => {
      window.clearTimeout(leaveTimer);
      window.clearTimeout(hideTimer);
    };
  }, []);

  if (phase === "hidden") return null;

  return (
    <div className={`intro-loader${phase === "leaving" ? " is-leaving" : ""}`} role="presentation" aria-hidden="true">
      <div className="intro-smoke intro-smoke-a" />
      <div className="intro-smoke intro-smoke-b" />
      <div className="intro-smoke intro-smoke-c" />
      <div className="intro-smoke intro-smoke-d" />
      <div className="intro-smoke intro-smoke-e" />
      <div className="intro-logo">
        <LogoMark size={68} tone="#c7a259" />
        <span>GrandioInvite</span>
      </div>
    </div>
  );
}
