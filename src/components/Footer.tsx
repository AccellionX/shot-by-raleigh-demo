import Image from "next/image";
import { navLinks } from "@/lib/content";
import { brand } from "@/lib/tokens";

export function Footer() {
  return (
    <footer className="border-t border-linen bg-ivory px-[var(--gutter)] pb-10 pt-14">
      <div className="mx-auto flex max-w-[var(--content)] flex-col gap-10 md:flex-row md:items-start md:justify-between">
        <div className="max-w-sm">
          <div className="flex items-center gap-3">
            <Image
              src="/images/logo-sage.png"
              alt=""
              width={48}
              height={48}
              className="h-12 w-12 object-contain"
            />
            <div>
              <p className="font-display text-xl text-charcoal">{brand.name}</p>
              <p className="font-script text-lg text-dusty-deep">
                {brand.location}
              </p>
            </div>
          </div>
          <p className="mt-5 font-body text-sm leading-relaxed text-slate">
            Wedding & portrait photographer for soft-hearted couples who want
            their story told gently.
          </p>
        </div>

        <nav
          className="flex flex-wrap gap-x-8 gap-y-3"
          aria-label="Footer"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-ui text-[0.62rem] uppercase tracking-[0.22em] text-slate transition-colors hover:text-dusty-deep"
            >
              {link.label}
            </a>
          ))}
          <a
            href={brand.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="font-ui text-[0.62rem] uppercase tracking-[0.22em] text-slate transition-colors hover:text-dusty-deep"
          >
            Instagram
          </a>
        </nav>
      </div>

      <div className="mx-auto mt-12 flex max-w-[var(--content)] flex-col gap-2 border-t border-linen pt-6 md:flex-row md:items-center md:justify-between">
        <p className="font-ui text-[0.58rem] uppercase tracking-[0.18em] text-slate/80">
          © {new Date().getFullYear()} {brand.name}. All photos belong to
          Raleigh.
        </p>
        <p className="font-script text-lg text-dusty-deep">
          for the quiet moments
        </p>
      </div>
    </footer>
  );
}
