"use client";

import { useEffect, useRef, useState } from "react";

export default function HeroMotion({ children, slider }) {
  const video = useRef(null);
  const [paused, setPaused] = useState(true);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncPreference = () => setPaused(motion.matches);
    syncPreference();
    motion.addEventListener("change", syncPreference);
    return () => motion.removeEventListener("change", syncPreference);
  }, []);

  useEffect(() => {
    const player = video.current;
    if (paused) player.pause();
    else player.play().catch(() => {
      // If autoplay is blocked, the poster still illustrates the energy sector.
    });
  }, [paused]);

  return (
    <section className="hero" data-paused={paused}>
      <video ref={video} className="hero__bg" aria-hidden="true" muted loop playsInline
        preload="none" poster="/video/sectors.jpg" src="/video/sectors.mp4" />
      <div className="hero__scrim" aria-hidden="true" />
      {children}
      <div className="sector-slider">
        <div className="container">
          {slider}
        </div>
      </div>
    </section>
  );
}
