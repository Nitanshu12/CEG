"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { LuArrowRight, LuPause, LuPlay } from "react-icons/lu";

// The homepage hero: one full-height photograph per research area, with the
// headline over them and the name of the area at the foot. One area shows at
// a time. The progress line under it is the clock: when the line has filled
// (--hold in styles/pages.css), its animationend event brings in the next
// area, so the photo, the name and the line can never drift apart.
//
// slides: [{ src, position, footroom, title, href }], built in app/page.js.
// The photos are decorative, so they carry no captions or alt text. All the
// movement is in styles/pages.css, and none of it runs for visitors who ask
// their device for less motion; they can still step through the lines.
export default function HeroMotion({ children, slides }) {
  const [{ active, previous }, setShown] = useState({ active: 0, previous: null });
  const [paused, setPaused] = useState(false);
  // The opening waits for the loading screen, which only covers the first
  // page of a visit. Arriving from another page, it starts at once.
  const [arrival] = useState(() => (typeof window !== "undefined" && performance.now() > 3000 ? "inside" : "first"));

  const show = (index) => setShown((shown) => (shown.active === index ? shown : { active: index, previous: shown.active }));
  const stateOf = (index) => (index === active ? "active" : index === previous ? "previous" : "idle");

  return (
    <section className="hero" data-paused={paused} data-arrival={arrival} suppressHydrationWarning>
      <div className="hero__slides" data-moving={previous !== null} aria-hidden="true">
        {slides.map((slide, index) => (
          <div className="hero__slide" data-state={stateOf(index)} key={slide.src}>
            <div className="hero__photo" style={{ "--footroom": `${slide.footroom ?? 0}px` }}>
              <Image src={slide.src} alt="" fill sizes="100vw" preload={index === 0} style={{ objectFit: "cover", objectPosition: slide.position ?? "50% 50%" }} />
            </div>
          </div>
        ))}
      </div>
      <div className="hero__scrim" aria-hidden="true" />

      {children}

      <nav className="container hero__areas" aria-label="Research areas">
        <ul className="hero__steps">
          {slides.map((slide, index) => (
            <li data-state={stateOf(index)} key={slide.href}>
              <Link className="hero__area" href={slide.href} inert={index !== active}>
                {slide.title} <LuArrowRight aria-hidden="true" />
              </Link>
              <button className="hero__step" type="button" aria-label={`Show ${slide.title}`} aria-pressed={index === active} onClick={() => show(index)}>
                <span className="hero__line">
                  <span className="hero__fill" onAnimationEnd={() => show((index + 1) % slides.length)} />
                </span>
              </button>
            </li>
          ))}
        </ul>
        <button className="hero__pause" type="button" aria-label={paused ? "Play the slideshow" : "Pause the slideshow"} onClick={() => setPaused(!paused)}>
          {paused ? <LuPlay aria-hidden="true" /> : <LuPause aria-hidden="true" />}
        </button>
      </nav>
    </section>
  );
}
