import Image from "next/image";
import { FadeIn } from "./FadeIn";
import { SoftLink } from "./SoftLink";

const items = [
  {
    no: "01",
    title: "Weddings",
    copy: "Full-day storytelling with room for the quiet in-betweens — vows, laughter, and the glow after dinner.",
    image: "/images/gallery-02.jpg",
    alt: "Bride and groom kissing with their wedding party",
  },
  {
    no: "02",
    title: "Portraits & Engagements",
    copy: "Soft, unhurried sessions so you feel like yourselves — the photos you’ll want on the wall forever.",
    image: "/images/hero-couple.jpg",
    alt: "Couple sitting together on a lawn",
  },
  {
    no: "03",
    title: "The day as it feels",
    copy: "Gentle direction when you need it, space when you don’t — so the day stays yours.",
    image: "/images/gallery-05.jpg",
    alt: "Evening reception under string lights",
  },
];

export function Experience() {
  return (
    <section
      className="relative bg-mist/40 px-[var(--gutter)] py-[var(--section-y)]"
      aria-labelledby="experience-heading"
    >
      <div className="mx-auto max-w-[var(--content)]">
        <FadeIn className="mb-12 max-w-xl md:mb-16">
          <p className="font-ui text-[0.62rem] uppercase tracking-[0.28em] text-dusty-deep">
            Let’s ease in
          </p>
          <h2
            id="experience-heading"
            className="font-display mt-3 text-[clamp(2.1rem,4.5vw,3.4rem)] leading-tight text-charcoal"
          >
            Explore the{" "}
            <span className="font-script text-[1.08em] text-sage-deep">
              experience
            </span>
          </h2>
        </FadeIn>

        <div className="grid gap-12 md:grid-cols-3 md:gap-10">
          {items.map((item, i) => (
            <FadeIn key={item.no} delay={0.08 * i}>
              <article>
                <p className="font-ui mb-4 text-[0.58rem] uppercase tracking-[0.28em] text-slate">
                  No. {item.no}
                </p>
                <div className="photo-frame">
                  <div className="relative aspect-[4/5]">
                    <Image
                      src={item.image}
                      alt={item.alt}
                      fill
                      sizes="(max-width: 768px) 90vw, 28vw"
                      className="object-cover"
                    />
                  </div>
                </div>
                <h3 className="font-display mt-5 text-2xl text-charcoal">
                  {item.title}
                </h3>
                <p className="mt-3 max-w-sm font-body text-[0.98rem] leading-relaxed text-slate">
                  {item.copy}
                </p>
              </article>
            </FadeIn>
          ))}
        </div>

        <FadeIn delay={0.2} className="mt-12 md:mt-14">
          <SoftLink href="#connect">Inquire gently</SoftLink>
        </FadeIn>
      </div>
    </section>
  );
}
