import Image from "next/image";
import { SoftLink } from "./SoftLink";

export function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden pt-24 md:pt-28"
      aria-labelledby="hero-heading"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_18%_0%,color-mix(in_srgb,var(--mist)_75%,transparent),transparent_52%),radial-gradient(ellipse_at_92%_70%,color-mix(in_srgb,var(--blush)_50%,transparent),transparent_48%)]"
      />

      <div className="relative mx-auto grid min-h-[calc(100svh-5.5rem)] max-w-[var(--content)] grid-cols-1 items-center gap-8 px-[var(--gutter)] pb-14 pt-4 md:grid-cols-12 md:gap-6 md:pb-16 lg:gap-8">
        <div className="relative col-span-1 h-[min(78vw,26rem)] sm:h-[min(58vw,32rem)] md:col-span-7 md:h-[min(68vh,34rem)] lg:h-[min(72vh,38rem)]">
          <div className="hero-enter absolute left-[1%] top-[4%] z-10 w-[48%] md:left-[2%] md:w-[44%]">
            <div className="photo-frame -rotate-[3.5deg] shadow-[0_18px_50px_rgba(44,49,53,0.12)]">
              <div className="relative aspect-[3/4]">
                <Image
                  src="/images/gallery-01.jpg"
                  alt="Bride among bridesmaids with calla lilies"
                  fill
                  sizes="(max-width: 768px) 48vw, 30vw"
                  className="object-cover"
                  priority
                />
              </div>
            </div>
          </div>

          <div className="hero-enter hero-enter-delay-1 absolute bottom-[2%] left-[26%] z-20 w-[60%] md:left-[28%] md:w-[54%]">
            <div className="photo-frame rotate-[1.75deg] shadow-[0_22px_60px_rgba(44,49,53,0.14)]">
              <div className="relative aspect-[4/3]">
                <Image
                  src="/images/hero-couple.jpg"
                  alt="Couple sitting together on a soft green lawn"
                  fill
                  sizes="(max-width: 768px) 60vw, 36vw"
                  className="object-cover object-[50%_35%]"
                  priority
                />
              </div>
            </div>
          </div>

          <div className="hero-enter hero-enter-delay-2 absolute right-[0%] top-[-2%] z-[5] w-[36%] md:right-[1%] md:w-[31%]">
            <div className="photo-frame rotate-[4deg] shadow-[0_14px_40px_rgba(44,49,53,0.1)]">
              <div className="relative aspect-[3/4]">
                <Image
                  src="/images/gallery-04.jpg"
                  alt="Bride and groom walking toward their reception"
                  fill
                  sizes="(max-width: 768px) 36vw, 22vw"
                  className="object-cover"
                  priority
                />
              </div>
            </div>
          </div>

          <p className="font-script hero-enter hero-enter-delay-3 absolute bottom-[-0.75rem] left-[8%] z-30 hidden text-2xl text-dusty-deep md:bottom-0 md:left-[10%] md:block md:text-[1.7rem] lg:text-[1.85rem]">
            soft light & real moments
          </p>
        </div>

        <div className="relative col-span-1 md:col-span-5 md:pl-1 lg:pl-2 xl:pl-6">
          <div className="hero-enter hero-enter-delay-1 mb-5 flex items-center gap-4">
            <Image
              src="/images/logo-sage.png"
              alt="Shot By Raleigh watercolor crest"
              width={88}
              height={88}
              className="h-14 w-14 object-contain md:h-[4.5rem] md:w-[4.5rem]"
              priority
            />
            <div>
              <p className="font-ui text-[0.62rem] uppercase tracking-[0.28em] text-slate">
                Georgia · Weddings & Portraits
              </p>
              <p className="font-script text-xl text-dusty-deep md:text-2xl">
                established with heart
              </p>
            </div>
          </div>

          <h1
            id="hero-heading"
            className="font-display hero-enter hero-enter-delay-2 text-[clamp(2.85rem,6.8vw,4.75rem)] leading-[0.92] tracking-[-0.02em] text-charcoal"
          >
            Shot By
            <span className="mt-1 block">Raleigh</span>
          </h1>

          <p className="hero-enter hero-enter-delay-3 mt-5 max-w-[22rem] font-body text-[1.05rem] leading-relaxed text-slate md:text-[1.125rem]">
            For all the quiet, once-in-a-lifetime moments — photographed with
            softness, honesty, and a little Southern warmth.
          </p>

          <div className="hero-enter hero-enter-delay-4 mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
            <SoftLink href="#connect">Begin your inquiry</SoftLink>
            <SoftLink href="#work">View recent work</SoftLink>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-[var(--content)] px-[var(--gutter)]">
        <div className="editorial-rule" />
      </div>
    </section>
  );
}
