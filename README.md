# Shot By Raleigh — Homepage Concept

A private, production-quality homepage concept for **Shot By Raleigh**, a Georgia wedding & portrait photographer. Built as a bespoke editorial experience (not a template) with her publicly available photography and watercolor crest.

## Stack

- Next.js 15 (App Router) + TypeScript
- Tailwind CSS v4
- Motion (Framer Motion)
- Google Fonts: Cormorant Garamond, Pinyon Script, Source Serif 4, Jost

## Run locally

Requires **Node 20.9+** (22 recommended). This repo includes an `.nvmrc`.

```bash
nvm use
npm install
npm run dev
```

Open [http://127.0.0.1:3000](http://127.0.0.1:3000).

## Design system

Reusable tokens for Showit handoff live in:

- `src/lib/tokens.ts`
- `design-tokens.json`

## Creative notes

- Palette: dusty light blue, warm ivory, soft linen, muted slate, charcoal
- Signature section: **The Quiet Archive**
- Real client testimonials from shotbyraleigh.com
- Crest recolored to dusty blue for the brand refresh (original green kept at `public/images/logo-original.png`)
