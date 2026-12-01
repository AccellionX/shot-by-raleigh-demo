import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Manifesto } from "@/components/Manifesto";
import { Experience } from "@/components/Experience";
import { GalleryCollage } from "@/components/GalleryCollage";
import { About } from "@/components/About";
import { QuietArchive } from "@/components/QuietArchive";
import { Testimonials } from "@/components/Testimonials";
import { Inquire } from "@/components/Inquire";
import { Footer } from "@/components/Footer";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Shot By Raleigh",
  description:
    "Georgia wedding and portrait photographer for quiet, once-in-a-lifetime moments.",
  url: "https://shotbyraleigh.com",
  email: "shotbyraleigh@gmail.com",
  image: "https://shotbyraleigh.com/images/hero-couple.jpg",
  areaServed: {
    "@type": "State",
    name: "Georgia",
  },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Milledgeville",
    addressRegion: "GA",
    addressCountry: "US",
  },
  sameAs: ["https://www.instagram.com/shotbyraleigh"],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Header />
      <main id="main" className="relative z-[2]">
        <Hero />
        <Manifesto />
        <Experience />
        <GalleryCollage />
        <About />
        <QuietArchive />
        <Testimonials />
        <Inquire />
      </main>
      <Footer />
    </>
  );
}
