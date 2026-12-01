"use client";

import Image from "next/image";
import { useEffect, useId, useState } from "react";
import { navLinks } from "@/lib/content";
import { brand } from "@/lib/tokens";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const menuId = useId();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 transition-all duration-500 ${
          open ? "z-[70]" : "z-50"
        } ${
          open
            ? "border-b border-linen/70 bg-ivory"
            : scrolled
              ? "border-b border-linen/70 bg-ivory/95 backdrop-blur-md"
              : "border-b border-transparent bg-transparent"
        }`}
      >
        <div className="relative mx-auto flex max-w-[var(--content)] items-center justify-between px-[var(--gutter)] py-4 md:py-5">
          <nav
            className="hidden w-[38%] items-center gap-7 md:flex"
            aria-label="Primary"
          >
            {navLinks.slice(0, 2).map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="font-ui text-[0.65rem] uppercase tracking-[0.22em] text-charcoal/80 transition-colors hover:text-sage-deep"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <a
            href="#top"
            className="absolute left-1/2 top-1/2 z-10 flex -translate-x-1/2 -translate-y-1/2 items-center gap-3"
            aria-label={`${brand.name} home`}
            onClick={() => setOpen(false)}
          >
            <Image
              src="/images/logo-sage.png"
              alt=""
              width={56}
              height={56}
              className="h-11 w-11 object-contain md:h-12 md:w-12"
              priority
            />
            <span className="font-display hidden text-[1.2rem] tracking-[0.03em] text-charcoal md:inline">
              Shot By Raleigh
            </span>
          </a>

          <nav
            className="ml-auto hidden w-[38%] items-center justify-end gap-7 md:flex"
            aria-label="Secondary"
          >
            {navLinks.slice(2).map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="font-ui text-[0.65rem] uppercase tracking-[0.22em] text-charcoal/80 transition-colors hover:text-sage-deep"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <button
            type="button"
            id={menuId}
            className="font-ui relative z-[70] ml-auto min-h-11 min-w-11 text-[0.65rem] uppercase tracking-[0.22em] text-charcoal md:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </header>

      {/* Outside header so backdrop-filter never traps position:fixed */}
      {open ? (
        <div
          id="mobile-menu"
          className="fixed inset-0 z-[60] flex flex-col bg-ivory px-[var(--gutter)] pb-10 pt-24 md:hidden"
        >
          <nav className="flex flex-col gap-7" aria-label="Mobile">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="font-display text-4xl text-charcoal"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </a>
            ))}
          </nav>
          <p className="font-script mt-auto text-2xl text-dusty-deep">
            Georgia wedding photographer
          </p>
        </div>
      ) : null}
    </>
  );
}
