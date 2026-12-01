import Image from "next/image";
import { FadeIn } from "./FadeIn";
import { SoftLink } from "./SoftLink";
import { gallery } from "@/lib/content";

export function GalleryCollage() {
  return (
    <section
      id="work"
      className="relative bg-ivory-deep/50 px-[var(--gutter)] py-[var(--section-y)]"
      aria-labelledby="work-heading"
    >
      <div className="mx-auto max-w-[var(--content)]">
        <FadeIn className="mb-12 flex flex-col gap-6 md:mb-16 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-ui text-[0.62rem] uppercase tracking-[0.28em] text-dusty-deep">
              Selected frames
            </p>
            <h2
              id="work-heading"
              className="font-display mt-3 text-[clamp(2.1rem,4.5vw,3.4rem)] leading-tight text-charcoal"
            >
              Recent stories
            </h2>
          </div>
          <p className="max-w-sm font-body text-[0.98rem] leading-relaxed text-slate">
            A curated look at weddings and portraits across Georgia — layered
            the way a magazine spread might hold them.
          </p>
        </FadeIn>

        {/* Asymmetric editorial collage */}
        <div className="grid grid-cols-12 gap-3 md:gap-5 lg:gap-6">
          <FadeIn className="col-span-12 md:col-span-7">
            <figure className="photo-frame group">
              <div className="relative aspect-[4/3] md:aspect-[5/4]">
                <Image
                  src={gallery[5].src}
                  alt={gallery[5].alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 58vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="font-script absolute bottom-4 left-4 text-xl text-soft-white drop-shadow md:bottom-6 md:left-6 md:text-2xl">
                {gallery[5].caption}
              </figcaption>
            </figure>
          </FadeIn>

          <FadeIn delay={0.1} className="col-span-6 md:col-span-5">
            <figure className="photo-frame h-full">
              <div className="relative aspect-[3/4] h-full min-h-[16rem]">
                <Image
                  src={gallery[0].src}
                  alt={gallery[0].alt}
                  fill
                  sizes="(max-width: 768px) 50vw, 40vw"
                  className="object-cover"
                />
              </div>
            </figure>
          </FadeIn>

          <FadeIn delay={0.05} className="col-span-6 md:col-span-5">
            <figure className="photo-frame">
              <div className="relative aspect-[3/4]">
                <Image
                  src={gallery[1].src}
                  alt={gallery[1].alt}
                  fill
                  sizes="(max-width: 768px) 50vw, 40vw"
                  className="object-cover"
                />
              </div>
            </figure>
          </FadeIn>

          <FadeIn delay={0.12} className="col-span-12 md:col-span-7">
            <figure className="photo-frame">
              <div className="relative aspect-[16/9] md:aspect-[5/3]">
                <Image
                  src={gallery[4].src}
                  alt={gallery[4].alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 58vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="mt-3 flex items-baseline justify-between gap-4">
                <span className="font-script text-xl text-dusty-deep md:text-2xl">
                  {gallery[4].caption}
                </span>
                <span className="font-ui text-[0.58rem] uppercase tracking-[0.2em] text-slate">
                  Reception evening
                </span>
              </figcaption>
            </figure>
          </FadeIn>

          <FadeIn delay={0.08} className="col-span-7 md:col-span-5">
            <figure className="photo-frame">
              <div className="relative aspect-[4/5]">
                <Image
                  src={gallery[3].src}
                  alt={gallery[3].alt}
                  fill
                  sizes="(max-width: 768px) 58vw, 40vw"
                  className="object-cover"
                />
              </div>
            </figure>
          </FadeIn>

          <FadeIn delay={0.14} className="col-span-5 md:col-span-7 md:pt-16">
            <figure className="photo-frame">
              <div className="relative aspect-[5/4]">
                <Image
                  src={gallery[2].src}
                  alt={gallery[2].alt}
                  fill
                  sizes="(max-width: 768px) 42vw, 55vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="mt-3 font-body text-sm italic text-slate">
                Southern details, held gently.
              </figcaption>
            </figure>
          </FadeIn>
        </div>

        <FadeIn delay={0.1} className="mt-12 md:mt-16">
          <SoftLink href="#connect">Save a date with me</SoftLink>
        </FadeIn>
      </div>
    </section>
  );
}
