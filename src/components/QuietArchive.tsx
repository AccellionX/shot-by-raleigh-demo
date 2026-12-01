"use client";

import Image from "next/image";
import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { quietMoments } from "@/lib/content";
import { FadeIn } from "./FadeIn";

/**
 * Signature section — The Quiet Archive
 * An emotionally memorable, editorial "album margin notes" experience.
 */
export function QuietArchive() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const drift = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [40, -40]);

  return (
    <section
      ref={ref}
      id="quiet-archive"
      className="relative overflow-hidden bg-dusty-deep text-soft-white"
      aria-labelledby="archive-heading"
    >
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -left-10 top-20 opacity-[0.12]"
        style={{ y: drift }}
      >
        <Image
          src="/images/logo-white.png"
          alt=""
          width={420}
          height={420}
        />
      </motion.div>

      <div className="relative mx-auto max-w-[var(--content)] px-[var(--gutter)] py-[var(--section-y)]">
        <FadeIn className="mb-14 max-w-2xl md:mb-20">
          <p className="font-ui text-[0.62rem] uppercase tracking-[0.28em] text-mist">
            A signature keep
          </p>
          <h2
            id="archive-heading"
            className="font-display mt-4 text-[clamp(2.4rem,5.5vw,4.2rem)] leading-[1.02] tracking-[-0.02em]"
          >
            The Quiet{" "}
            <span className="font-script text-[1.05em] text-mist">Archive</span>
          </h2>
          <p className="mt-5 max-w-lg font-body text-[1.05rem] leading-relaxed text-mist/90">
            The frames you come back to years later aren’t always the posed
            ones. They’re the soft in-betweens — written here the way they feel
            in the moment.
          </p>
        </FadeIn>

        <ol className="space-y-16 md:space-y-24">
          {quietMoments.map((moment, index) => {
            const reverse = index % 2 === 1;
            return (
              <li key={moment.title}>
                <FadeIn className="grid items-center gap-8 md:grid-cols-12 md:gap-10">
                  <div
                    className={`md:col-span-5 ${
                      reverse ? "md:col-start-8 md:row-start-1" : ""
                    }`}
                  >
                    <div className="photo-frame rotate-[0.8deg] shadow-[0_20px_50px_rgba(20,24,28,0.28)]">
                      <div className="relative aspect-[4/5] md:aspect-[5/6]">
                        <Image
                          src={moment.image}
                          alt={moment.title}
                          fill
                          sizes="(max-width: 768px) 90vw, 38vw"
                          className="object-cover"
                        />
                      </div>
                    </div>
                  </div>

                  <div
                    className={`md:col-span-6 ${
                      reverse
                        ? "md:col-start-1 md:row-start-1 md:text-right"
                        : "md:col-start-7"
                    }`}
                  >
                    <p className="font-ui text-[0.6rem] uppercase tracking-[0.3em] text-mist/70">
                      Note {String(index + 1).padStart(2, "0")}
                    </p>
                    <h3 className="font-script mt-3 text-[clamp(2rem,4vw,3rem)] leading-none text-mist">
                      {moment.title}
                    </h3>
                    <p
                      className={`mt-5 max-w-md font-body text-[1.05rem] leading-[1.75] text-soft-white/88 ${
                        reverse ? "md:ml-auto" : ""
                      }`}
                    >
                      {moment.line}
                    </p>
                    <div
                      className={`mt-6 h-px w-16 bg-mist/40 ${
                        reverse ? "md:ml-auto" : ""
                      }`}
                    />
                  </div>
                </FadeIn>
              </li>
            );
          })}
        </ol>

        <FadeIn className="mt-20 border-t border-mist/20 pt-10 md:mt-28">
          <p className="font-display max-w-3xl text-[clamp(1.5rem,3.2vw,2.35rem)] leading-snug text-soft-white">
            “Those are the moments that stick with us long after the day is
            over.”
          </p>
          <p className="font-script mt-4 text-2xl text-mist">— Raleigh</p>
        </FadeIn>
      </div>
    </section>
  );
}
