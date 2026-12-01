import type { Metadata, Viewport } from "next";
import {
  Cormorant_Garamond,
  Pinyon_Script,
  Source_Serif_4,
  Jost,
} from "next/font/google";
import { GrainOverlay } from "@/components/GrainOverlay";
import "./globals.css";

const display = Cormorant_Garamond({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

const script = Pinyon_Script({
  variable: "--font-script",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

const body = Source_Serif_4({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  style: ["normal", "italic"],
  display: "swap",
});

const ui = Jost({
  variable: "--font-ui",
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://shotbyraleigh.com"),
  title: {
    default: "Shot By Raleigh | Georgia Wedding & Portrait Photographer",
    template: "%s | Shot By Raleigh",
  },
  description:
    "Georgia wedding and portrait photographer for quiet, once-in-a-lifetime moments. Soft, natural, joyful storytelling based in Milledgeville, GA.",
  keywords: [
    "Georgia wedding photographer",
    "Milledgeville photographer",
    "Shot By Raleigh",
    "portrait photographer Georgia",
    "engagement photographer",
  ],
  authors: [{ name: "Raleigh", url: "https://shotbyraleigh.com" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://shotbyraleigh.com",
    siteName: "Shot By Raleigh",
    title: "Shot By Raleigh | Georgia Wedding & Portrait Photographer",
    description:
      "For all the quiet, once-in-a-lifetime moments — photographed with softness, honesty, and Southern warmth.",
    images: [
      {
        url: "/images/hero-couple.jpg",
        width: 2500,
        height: 1667,
        alt: "Couple photographed by Shot By Raleigh",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Shot By Raleigh",
    description:
      "Georgia wedding & portrait photographer for soft, honest storytelling.",
    images: ["/images/hero-couple.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "/",
  },
};

export const viewport: Viewport = {
  themeColor: "#F6F1E8",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${display.variable} ${script.variable} ${body.variable} ${ui.variable} antialiased`}
      >
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:bg-ivory focus:px-4 focus:py-2 focus:text-charcoal"
        >
          Skip to content
        </a>
        <GrainOverlay />
        {children}
      </body>
    </html>
  );
}
