"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { HERO_SLIDES, img } from "@/lib/site";

export default function HeroSlider() {
  const [cur, setCur] = useState(0);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  const start = useCallback(() => {
    if (timer.current) clearInterval(timer.current);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    timer.current = setInterval(() => setCur((c) => (c + 1) % HERO_SLIDES.length), 6000);
  }, []);

  useEffect(() => {
    start();
    return () => {
      if (timer.current) clearInterval(timer.current);
    };
  }, [start]);

  return (
    <section className="hero" id="home">
      <div className="hero__slides">
        {HERO_SLIDES.map((s, i) => (
          <div key={s.img} className={`hero__slide${i === cur ? " is-active" : ""}`}>
            <Image
              src={img(s.img)}
              alt={s.alt}
              fill
              priority={i === 0}
              sizes="100vw"
              style={{ objectFit: "cover", objectPosition: s.position }}
            />
          </div>
        ))}
      </div>
      <div className="hero__shade" />
      <div className="container hero__content">
        <p className="kicker kicker--light">Interior Design &amp; Execution · Pipariya</p>
        <h1>
          False Ceiling, TV Units &amp;
          <br />
          Complete Home Interiors
        </h1>
        <p className="hero__sub">
          We design, make and install everything inside your home: gypsum and POP ceilings, TV walls, modular kitchens,
          wardrobes, wall panelling and furnishings. One team handles it from start to finish.
        </p>
        <div className="hero__actions">
          <a href="#contact" className="btn btn--gold">Book a Free Site Visit</a>
          <a href="#projects" className="btn btn--outline">See Our Work</a>
        </div>
      </div>
      <div className="hero__dots">
        {HERO_SLIDES.map((s, i) => (
          <button
            key={s.img}
            type="button"
            aria-label={`Slide ${i + 1}`}
            className={i === cur ? "is-active" : undefined}
            onClick={() => {
              setCur(i);
              start();
            }}
          />
        ))}
      </div>
    </section>
  );
}
