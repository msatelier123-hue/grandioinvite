"use client";

import { useEffect, useRef, useState } from "react";

// A tasteful, fully original ambient pad — synthesized in the browser with
// the Web Audio API rather than a licensed recording, so there is no music
// contract or rights clearance to worry about. Off by default (autoplay
// with sound is blocked by browsers anyway, and silence-on-load is simply
// better manners); a visitor who wants it turns it on explicitly.
export function MusicToggle() {
  const [on, setOn] = useState(false);
  const ctxRef = useRef<AudioContext | null>(null);
  const oscillatorsRef = useRef<OscillatorNode[]>([]);

  const stop = () => {
    const ctx = ctxRef.current;
    oscillatorsRef.current.forEach((osc) => {
      try {
        osc.stop();
      } catch {
        // already stopped
      }
    });
    oscillatorsRef.current = [];
    if (ctx) {
      void ctx.close();
      ctxRef.current = null;
    }
  };

  const start = () => {
    const AudioContextCtor = window.AudioContext ?? (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    const ctx = new AudioContextCtor();
    ctxRef.current = ctx;

    const master = ctx.createGain();
    master.gain.value = 0;
    master.gain.linearRampToValueAtTime(0.05, ctx.currentTime + 2.5);
    master.connect(ctx.destination);

    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = 850;
    filter.connect(master);

    // Soft, slowly detuned major chord (C3 E3 G3 B3) — an unobtrusive pad
    // rather than a melody, so it can loop indefinitely without repeating.
    const voices = [
      { freq: 130.81, detune: -5 },
      { freq: 164.81, detune: 4 },
      { freq: 196.0, detune: -3 },
      { freq: 246.94, detune: 5 },
    ];

    voices.forEach(({ freq, detune }) => {
      const osc = ctx.createOscillator();
      osc.type = "sine";
      osc.frequency.value = freq;
      osc.detune.value = detune;

      const lfo = ctx.createOscillator();
      lfo.frequency.value = 0.06 + Math.random() * 0.05;
      const lfoGain = ctx.createGain();
      lfoGain.gain.value = 3;
      lfo.connect(lfoGain);
      lfoGain.connect(osc.detune);
      lfo.start();

      const voiceGain = ctx.createGain();
      voiceGain.gain.value = 0.2;
      osc.connect(voiceGain);
      voiceGain.connect(filter);
      osc.start();

      oscillatorsRef.current.push(osc, lfo);
    });
  };

  const toggle = () => {
    if (on) {
      stop();
      setOn(false);
    } else {
      start();
      setOn(true);
    }
  };

  useEffect(() => stop, []);

  return (
    <button
      type="button"
      className={`music-toggle${on ? " is-on" : ""}`}
      onClick={toggle}
      aria-pressed={on}
      aria-label={on ? "Oprește muzica de fundal" : "Pornește muzica de fundal"}
      title={on ? "Oprește muzica" : "Pornește muzica"}
    >
      <span className="music-toggle-bars" aria-hidden="true">
        <i />
        <i />
        <i />
      </span>
    </button>
  );
}
