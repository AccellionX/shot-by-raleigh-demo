import Image from "next/image";
import { FadeIn } from "./FadeIn";
import { SoftLink } from "./SoftLink";
import { aboutCopy } from "@/lib/content";

export function About() {
  return (
    <section
      id="about"
      className="relative px-[var(--gutter)] py-[var(--section-y)]"
      aria-labelledby="about-heading"
    >
      <div className="mx-auto grid max-w-[var(--content)] items-center gap-12 lg:grid-cols-12 lg:gap-10">
        <FadeIn className="relative lg:col-span-5">
          <div className="photo-frame relative mx-auto w-[88%] max-w-md rotate-[-1.5deg] shadow-[0_24px_60px_rgba(44,49,53,0.1)] lg:mx-0 lg:w-full">
            <div className="relative aspect-[4/5]">
              <Image
                src="/images/portrait-detail.jpg"
                alt="Raleigh, Georgia wedding photographer, standing outdoors with a laptop"
                fill
                sizes="(max-width: 1024px) 80vw, 36vw"
                className="object-cover object-[50%_20%]"
              />
            </div>
          </div>
          <p className="font-script absolute -bottom-3 right-[4%] text-2xl text-dusty-deep md:right-[-0.5rem] md:text-3xl lg:-right-4">
            your girl in Georgia
          </p>
        </FadeIn>

        <div className="lg:col-span-6 lg:col-start-7">
          <FadeIn>
            <p className="font-ui text-[0.62rem] uppercase tracking-[0.28em] text-dusty-deep">
              {aboutCopy.eyebrow}
            </p>
            <h2
              id="about-heading"
              className="font-display mt-4 text-[clamp(2rem,4vw,3.1rem)] leading-[1.1] text-charcoal"
            >
              {aboutCopy.headline}
            </h2>
            <p className="font-script mt-3 text-2xl text-dusty-deep md:text-[1.75rem]">
              {aboutCopy.subhead}
            </p>
          </FadeIn>

          <div className="mt-8 space-y-5">
            {aboutCopy.paragraphs.map((p, i) => (
              <FadeIn key={p.slice(0, 24)} delay={0.08 * (i + 1)}>
                <p className="font-body text-[1.02rem] leading-[1.8] text-slate">
                  {p}
                </p>
              </FadeIn>
            ))}
          </div>

          <FadeIn delay={0.35} className="mt-10">
            <SoftLink href="#connect">Say hello</SoftLink>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
