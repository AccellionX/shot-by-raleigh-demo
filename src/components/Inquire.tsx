import Image from "next/image";
import { FadeIn } from "./FadeIn";
import { SoftLink } from "./SoftLink";
import { brand } from "@/lib/tokens";

export function Inquire() {
  return (
    <section
      id="connect"
      className="relative overflow-hidden bg-ivory-deep px-[var(--gutter)] py-[var(--section-y)]"
      aria-labelledby="connect-heading"
    >
      <div className="mx-auto grid max-w-[var(--content)] items-center gap-12 lg:grid-cols-12">
        <FadeIn className="lg:col-span-6">
          <p className="font-ui text-[0.62rem] uppercase tracking-[0.28em] text-dusty-deep">
            Soft next step
          </p>
          <h2
            id="connect-heading"
            className="font-display mt-4 text-[clamp(2.2rem,5vw,3.6rem)] leading-[1.05] text-charcoal"
          >
            If your day feels a little like{" "}
            <span className="font-script text-[1.08em] text-dusty-deep">
              this
            </span>
            {" — "}
            I’d love to hear about it.
          </h2>
          <p className="mt-6 max-w-md font-body text-[1.05rem] leading-relaxed text-slate">
            Tell me about your people, your place, and the feeling you want to
            keep. No pressure, no hard sell — just a kind conversation about
            your wedding or portrait session.
          </p>

          <div className="mt-10 flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-10">
            <SoftLink href={`mailto:${brand.email}`}>Write to Raleigh</SoftLink>
            <SoftLink href={brand.instagram} external>
              Follow along
            </SoftLink>
          </div>

          <p className="mt-8 font-ui text-[0.62rem] uppercase tracking-[0.2em] text-slate">
            {brand.email}
          </p>
        </FadeIn>

        <FadeIn delay={0.12} className="relative lg:col-span-5 lg:col-start-8">
          <div className="relative mx-auto max-w-md">
            <div className="photo-frame rotate-[2deg] shadow-[0_24px_60px_rgba(44,49,53,0.12)]">
              <div className="relative aspect-[3/4]">
                <Image
                  src="/images/gallery-02.jpg"
                  alt="Joyful wedding party surrounding the couple"
                  fill
                  sizes="(max-width: 1024px) 90vw, 34vw"
                  className="object-cover"
                />
              </div>
            </div>
            <p className="font-script mt-5 text-xl text-dusty-deep md:text-[1.35rem]">
              currently booking Georgia weddings
            </p>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
