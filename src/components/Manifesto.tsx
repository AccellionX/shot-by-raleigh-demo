import { FadeIn } from "./FadeIn";

export function Manifesto() {
  return (
    <section
      className="relative px-[var(--gutter)] py-[var(--section-y)]"
      aria-labelledby="manifesto-heading"
    >
      <div className="mx-auto grid max-w-[var(--content)] gap-10 lg:grid-cols-12 lg:items-end lg:gap-8">
        <FadeIn className="lg:col-span-4">
          <p className="font-ui text-[0.62rem] uppercase tracking-[0.28em] text-dusty-deep">
            A soft kind of storytelling
          </p>
          <h2
            id="manifesto-heading"
            className="font-display mt-4 text-[clamp(2rem,4.4vw,3.25rem)] leading-[1.08] text-charcoal"
          >
            Let’s document the day{" "}
            <span className="font-script text-[1.15em] text-dusty-deep">
              exactly as it feels
            </span>
          </h2>
        </FadeIn>

        <FadeIn delay={0.12} className="lg:col-span-7 lg:col-start-6">
          <p className="max-w-2xl font-body text-[1.08rem] leading-[1.75] text-slate md:text-[1.2rem]">
            Not every moment asks to be directed. Some arrive quietly — in a
            glance across the aisle, a nervous laugh before walking down, the
            hush right before forever. I photograph weddings and portraits for
            young couples who want their day to feel like{" "}
            <em className="text-charcoal">them</em>: natural, joyful, and kept
            with care.
          </p>
        </FadeIn>
      </div>
    </section>
  );
}
