"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { HERO_SLIDES, SITE } from "@/content/site";

export default function Hero() {
  const [index, setIndex] = useState(0);

  // Restarts whenever the slide changes, so picking a dot isn't immediately overridden by the timer.
  useEffect(() => {
    const t = setTimeout(() => setIndex((i) => (i + 1) % HERO_SLIDES.length), 6000);
    return () => clearTimeout(t);
  }, [index]);

  return (
    <section className="relative overflow-hidden bg-teal-deep text-cream">
      {HERO_SLIDES.map((s, i) => (
        <div
          key={s.image}
          className="absolute inset-0 bg-cover bg-center transition-opacity duration-1000"
          style={{
            backgroundImage: `url(${s.image})`,
            opacity: i === index ? 1 : 0,
          }}
          aria-hidden
        />
      ))}
      <div className="relative mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-14">
        {/* All slides share one grid cell, so the hero is always as tall as the tallest slide
            and the background photos never resize when the slide changes. */}
        <div className="grid">
          {HERO_SLIDES.map((s, i) => (
            <div
              key={s.title}
              className={`col-start-1 row-start-1 transition-[opacity,visibility] duration-700 [text-shadow:0_1px_2px_rgba(0,0,0,0.85),0_0_14px_rgba(0,0,0,0.7),0_2px_26px_rgba(0,0,0,0.5)] ${
                i === index ? "visible opacity-100" : "invisible opacity-0"
              }`}
              aria-hidden={i !== index}
            >
              <p className="text-sm font-semibold tracking-[0.2em] text-gold uppercase">
                {s.eyebrow}
              </p>
              <h1 className="font-display mt-4 max-w-3xl text-4xl leading-tight font-semibold sm:text-6xl">
                {s.title}
              </h1>
              <p className="mt-5 max-w-2xl text-lg font-medium text-cream">{s.text}</p>
            </div>
          ))}
        </div>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/about"
            className="rounded-full bg-gold px-6 py-3 text-sm font-semibold text-ink transition-transform hover:scale-105"
          >
            Meet Dr. Bakhru
          </Link>
          <Link
            href="/contact"
            className="rounded-full border border-cream/60 bg-black/25 px-6 py-3 text-sm font-semibold text-cream hover:bg-black/40"
          >
            Contact the Office
          </Link>
        </div>
        <div className="mt-7 flex gap-2">
          {HERO_SLIDES.map((s, i) => (
            <button
              key={s.title}
              onClick={() => setIndex(i)}
              aria-label={`Go to slide ${i + 1}`}
              className={`h-2 rounded-full transition-all ${
                i === index ? "w-8 bg-gold" : "w-2 bg-cream/40 hover:bg-cream/70"
              }`}
            />
          ))}
        </div>
      </div>
      <div className="relative border-t border-cream/15 bg-teal-deep/60">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-8 gap-y-2 px-4 py-4 text-sm text-cream/80 sm:px-6">
          <span className="font-semibold text-cream">{SITE.doctor}</span>
          <span>{SITE.city}</span>
          <a href={SITE.phoneHref} className="font-semibold text-gold hover:text-cream">
            {SITE.phone}
          </a>
        </div>
      </div>
    </section>
  );
}
