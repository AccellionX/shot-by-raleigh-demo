/**
 * Shot By Raleigh — Design Tokens
 * Reusable system for Showit / future page builds.
 */
export const colors = {
  ivory: "#F6F1E8",
  ivoryDeep: "#EFE8DC",
  linen: "#E8DFD2",
  mist: "#D7E0E6",
  dustyBlue: "#9BB0BF",
  dustyBlueDeep: "#7E94A4",
  /** From Raleigh's watercolor crest */
  sage: "#A2AE4C",
  sageDeep: "#8A9540",
  slate: "#5E6A72",
  charcoal: "#2C3135",
  ink: "#1C2023",
  softWhite: "#FBF8F3",
  blushWash: "#E9DFD8",
} as const;

export const logos = {
  sage: "/images/logo-sage.png",
  black: "/images/logo-black.png",
  white: "/images/logo-white.png",
  primary: "/images/logo.png",
} as const;

export const typography = {
  display: "var(--font-display)",
  script: "var(--font-script)",
  body: "var(--font-body)",
  ui: "var(--font-ui)",
} as const;

export const spacing = {
  sectionY: "clamp(4.5rem, 10vw, 9rem)",
  gutter: "clamp(1.25rem, 4vw, 3.5rem)",
  content: "74rem",
} as const;

export const motion = {
  easeOut: [0.22, 1, 0.36, 1] as const,
  duration: 0.9,
  stagger: 0.12,
} as const;

export const brand = {
  name: "Shot By Raleigh",
  shortName: "SBR",
  location: "Milledgeville, Georgia",
  email: "shotbyraleigh@gmail.com",
  instagram: "https://www.instagram.com/shotbyraleigh",
  tagline: "For all the quiet, once-in-a-lifetime moments",
} as const;
