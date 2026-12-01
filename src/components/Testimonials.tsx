"use client";

import Image from "next/image";
import { useState } from "react";
import { testimonials } from "@/lib/content";
import { FadeIn } from "./FadeIn";

export function Testimonials() {
  const [active, setActive] = useState(0);
  const item = testimonials[active];

  return (
    <section
      id="love-notes"
      className="relative px-[var(--gutter)] py-[var(--section-y)]"
      aria-labelledby="notes-heading"
    >
      <div className="mx-auto max-w-[var(--content)]">
        <FadeIn className="mb-12 md:mb-16">
          <p className="font-ui text-[0.62rem] uppercase tracking-[0.28em] text-dusty-deep">
            From the couples
          </p>
          <h2
            id="notes-heading"
            className="font-display mt-3 text-[clamp(2.1rem,4.5vw,3.4rem)] text-charcoal"
          >
            Love notes
          </h2>
        </FadeIn>

        <div className="grid items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
          <FadeIn className="relative lg:col-span-5">
            <div className="photo-frame h-full min-h-[22rem] overflow-hidden">
              <div
                key={item.image}
                className="note-swap relative aspect-[4/5] h-full min-h-[22rem] lg:aspect-auto"
              >
                <Image
                  src={item.image}
                  alt={`Photo from ${item.name}`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
            </div>
          </FadeIn>

          <div className="flex flex-col justify-between lg:col-span-7">
            <FadeIn delay={0.08}>
              <blockquote key={item.quote} className="note-swap max-w-2xl">
                <p className="font-display text-[clamp(1.45rem,3vw,2.15rem)] leading-[1.35] text-charcoal">
                  “{item.quote}”
                </p>
                <footer className="mt-8">
                  <cite className="not-italic">
                    <span className="font-ui text-[0.65rem] uppercase tracking-[0.22em] text-dusty-deep">
                      {item.name}
                    </span>
                    <span className="mt-1 block font-script text-xl text-slate">
                      {item.detail}
                    </span>
                  </cite>
                </footer>
              </blockquote>
            </FadeIn>

            <FadeIn delay={0.15} className="mt-10">
              <div
                className="flex flex-wrap gap-2"
                role="tablist"
                aria-label="Choose a love note"
              >
                {testimonials.map((t, i) => (
                  <button
                    key={t.name}
                    type="button"
                    role="tab"
                    aria-selected={i === active}
                    className={`font-ui border px-4 py-2 text-[0.6rem] uppercase tracking-[0.18em] transition-colors ${
                      i === active
                        ? "border-dusty-deep bg-dusty-deep text-soft-white"
                        : "border-linen bg-transparent text-slate hover:border-dusty"
                    }`}
                    onClick={() => setActive(i)}
                  >
                    {String(i + 1).padStart(2, "0")} ·{" "}
                    {t.name.match(/^\d{4}/)
                      ? "Client"
                      : t.name.replace(/^The\s+/i, "").split(/[\s,]/)[0]}
                  </button>
                ))}
              </div>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
}
