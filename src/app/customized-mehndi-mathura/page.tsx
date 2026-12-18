import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Check, ChevronRight, MapPin, Phone, Sparkles } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import BridalShowcaseGrid, {
  type BridalPhotoItem,
} from "@/components/BridalShowcaseGrid";
import {
  BUSINESS_INFO,
  TEL_LINK,
  getWhatsAppLink,
} from "@/data/business";
import {
  buildBreadcrumbJsonLd,
  buildPageMetadata,
  buildServiceJsonLd,
} from "@/data/seo";

const PAGE_PATH = "/customized-mehndi-mathura";

export const metadata: Metadata = buildPageMetadata({
  title: "Customized & Couple Portrait Mehndi in Mathura",
  description:
    "Explore customized and couple portrait mehndi designs in Mathura by Ankit Mehandi Artist. View personalized mehndi work and enquire on WhatsApp.",
  canonicalPath: PAGE_PATH,
  ogImageAlt: `Couple portrait palm mehndi design by ${BUSINESS_INFO.name} in ${BUSINESS_INFO.address.city}`,
});

const customizedPhotos: BridalPhotoItem[] = [
  {
    id: "couple-portrait-palm",
    src: "/img/WhatsApp Image 2026-12-13 at 5.53.57 PM.jpeg",
    alt: "Couple portrait palm mehndi design with floral finger work by Ankit Mehandi Artist in Mathura",
    caption: "Couple Portrait Palm Mehndi Design",
    category: "Couple Portrait",
    imgClassName: "object-center",
  },
  {
    id: "dulha-dulhan-forearm",
    src: "/img/WhatsApp Image 2026-12-13 at 5.50.31 PM.jpeg",
    alt: "Bride and groom portrait bridal mehndi with swans, Ganesha, and palace domes by Ankit Mehandi Artist in Mathura",
    caption: "Bride & Groom Portrait & Heritage Motifs",
    category: "Customized Bridal",
    imgClassName: "object-center",
  },
  {
    id: "custom-name-monogram",
    src: "/img/WhatsApp Image 2026-12-13 at 5.50.32 PM.jpeg",
    alt: "Personalized Hindi name calligraphy and couple monogram initials bridal mehndi design in Mathura",
    caption: "Personalized Name & Monogram Mehndi",
    category: "Names & Initials",
    imgClassName: "object-center",
  },
];

const portraitHighlights = [
  {
    title: "Couple Portrait Palm Designs",
    description:
      "Romantic bride and groom portrait compositions placed cleanly on the palm, paired with floral finger tips and wrist cuffs.",
  },
  {
    title: "Dulha-Dulhan & Symbolic Motifs",
    description:
      "Full-hand and forearm layouts combining bride and groom figures with swans, lotus motifs, Ganesha, and palace dome borders.",
  },
  {
    title: "Names, Initials & Monograms",
    description:
      "Custom Hindi calligraphy phrases, partner names, or intertwined couple initials framed cleanly on the palms.",
  },
];

const customizedPackageInclusions = [
  "Detailed bridal hand and forearm coverage",
  "Custom couple portraits, names, or initials",
  "Personalized theme and motif planning",
];

const customizedFaqs = [
  {
    question: "What is customized mehndi?",
    answer:
      "Customized mehndi incorporates personal elements into traditional henna artwork—such as couple portraits, bride and groom figures, partner names, monograms, or specific motifs chosen for your ceremony.",
  },
  {
    question: "Can I share a couple photograph as a design reference?",
    answer:
      "Yes. You can share couple portrait references or inspiration ideas on WhatsApp so Ankit Mehandi Artist can discuss suitable placement and layout options with you.",
  },
  {
    question: "Can names or personal details be included?",
    answer:
      "Yes. As shown in our portfolio, customized designs can include couple initials, monograms, Hindi calligraphy names, and traditional wedding blessings alongside floral or elephant borders.",
  },
  {
    question: "How can I enquire about a customized design?",
    answer: `You can call ${BUSINESS_INFO.phoneFormatted} or message ${BUSINESS_INFO.name} on WhatsApp with your event date, occasion, and design references to discuss your ideas and check availability.`,
  },
  {
    question: "How can I check pricing?",
    answer: `Pricing depends on design intricacy, coverage area, and event requirements. Contact ${BUSINESS_INFO.name} directly on WhatsApp or by phone at ${BUSINESS_INFO.phoneFormatted} for a quote.`,
  },
];

export default function CustomizedMehndiMathuraPage() {
  const heroWhatsappHref = getWhatsAppLink(
    `Hi ${BUSINESS_INFO.name}, I would like to enquire about Customized & Couple Portrait Mehndi in ${BUSINESS_INFO.address.city}.`
  );
  const packageWhatsappHref = getWhatsAppLink(
    `Hi ${BUSINESS_INFO.name}, I would like to inquire about pricing for the Customized Bridal Mehndi package.`
  );

  const serviceJsonLd = buildServiceJsonLd({
    name: "Customized & Couple Portrait Mehndi Artist in Mathura",
    serviceType: "Customized & Couple Portrait Mehndi",
    description:
      "Customized bridal and couple portrait mehndi designs in Mathura by Ankit Mehandi Artist, featuring couple portraits, dulha-dulhan figures, names, initials, and personalized wedding motifs.",
    path: PAGE_PATH,
  });

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Customized & Couple Portrait Mehndi in Mathura", path: PAGE_PATH },
  ]);

  return (
    <main className="flex min-h-screen flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-36 pb-20 md:pt-44 md:pb-28 bg-[var(--color-maroon-dark)] text-white overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="/img/WhatsApp Image 2026-12-13 at 5.50.31 PM.jpeg"
            alt={`Customized couple portrait bridal mehndi design by ${BUSINESS_INFO.name} in ${BUSINESS_INFO.address.city}`}
            fill
            priority
            sizes="100vw"
            className="object-cover object-center opacity-35"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#160707]/80 via-[var(--color-maroon-dark)]/80 to-[#160707]/95" />
        </div>

        <div className="container relative z-10 mx-auto px-6 lg:px-12 text-center max-w-4xl">
          <div className="inline-flex items-center gap-2 mb-6 px-5 py-2 rounded-full border border-[var(--color-gold)]/50 glass-dark text-[var(--color-gold-light)] text-xs tracking-[0.22em] uppercase font-semibold">
            <MapPin size={14} className="text-[var(--color-gold)] shrink-0" />
            <span>
              {BUSINESS_INFO.address.street}, {BUSINESS_INFO.address.city}
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-playfair font-bold text-white mb-6 leading-[1.15] text-shadow-luxury">
            Customized &amp; Couple Portrait Mehndi Artist in{" "}
            <span className="text-gold-gradient italic font-normal">
              {BUSINESS_INFO.address.city}
            </span>
          </h1>

          <p className="text-base sm:text-lg md:text-xl text-white/90 font-light leading-relaxed max-w-2xl mx-auto mb-10">
            Celebrate your story with bespoke couple portraits, bride and groom
            figures, names, and personalized monograms crafted by{" "}
            {BUSINESS_INFO.name} in {BUSINESS_INFO.address.city}.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-5">
            <a
              href={heroWhatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full bg-gradient-to-r from-[var(--color-gold-light)] via-[var(--color-gold)] to-[#C89F2B] text-[var(--color-maroon-dark)] font-bold shadow-[0_12px_35px_rgba(212,175,55,0.35)] hover:brightness-105 transition-all w-full sm:w-auto min-h-[50px]"
            >
              <WhatsAppIcon size={19} />
              <span>Enquire on WhatsApp</span>
              <ChevronRight size={18} />
            </a>

            <a
              href="#customized-gallery"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-black/35 border border-[var(--color-gold)]/45 text-white font-medium hover:bg-white/15 transition-all w-full sm:w-auto min-h-[50px]"
            >
              <span>View Customized Designs</span>
            </a>
          </div>
        </div>
      </section>

      {/* About Customized Mehndi */}
      <section className="py-20 md:py-24 bg-[var(--color-cream)] henna-pattern-bg">
        <div className="container mx-auto px-6 lg:px-12 max-w-5xl">
          <div className="bg-white/95 rounded-3xl p-8 sm:p-10 md:p-12 border border-[var(--color-gold)]/35 shadow-[var(--shadow-luxury)]">
            <div className="flex items-center gap-3 mb-4">
              <span className="w-10 h-[1px] bg-[var(--color-gold)]" />
              <span className="text-[var(--color-maroon)] font-semibold tracking-[0.2em] uppercase text-xs">
                Personalized Artistry
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-playfair font-bold text-gray-900 mb-6 leading-[1.2]">
              Personalized Bridal &amp; Occasion Mehndi Designs
            </h2>
            <div className="space-y-4 text-gray-700 text-base sm:text-lg font-light leading-relaxed">
              <p>
                Customized mehndi adds a meaningful personal signature to classic
                Indian henna patterns. Rather than relying solely on repeating
                borders, personalized designs weave specific elements—such as
                couple portraits, dulha-dulhan figures, initials, monograms, or
                calligraphy names—into the center of the palms.
              </p>
              <p>
                At {BUSINESS_INFO.name} in {BUSINESS_INFO.address.street},{" "}
                {BUSINESS_INFO.address.city}, custom focal details are paired
                with clean lotus motifs, elephant borders, swans, and palace
                arches so the overall design feels balanced from wrist to
                fingertips. Looking for classic full-wedding coverage as well?
                See our{" "}
                <Link
                  href="/bridal-mehndi-mathura"
                  className="text-[var(--color-maroon)] font-medium underline underline-offset-4 hover:text-[var(--color-gold-dark)]"
                >
                  Bridal Mehndi Artist in Mathura
                </Link>{" "}
                and{" "}
                <Link
                  href="/engagement-mehndi-mathura"
                  className="text-[var(--color-maroon)] font-medium underline underline-offset-4 hover:text-[var(--color-gold-dark)]"
                >
                  Engagement Mehndi Artist in Mathura
                </Link>{" "}
                pages.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Couple Portrait Mehndi Designs */}
      <section className="py-20 md:py-24 bg-white">
        <div className="container mx-auto px-6 lg:px-12 max-w-6xl">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <div className="flex items-center justify-center gap-3 mb-4">
              <span className="w-12 h-[1px] bg-gradient-to-r from-transparent to-[var(--color-gold)]" />
              <Sparkles size={14} className="text-[var(--color-gold)]" />
              <span className="text-[var(--color-maroon)] font-semibold tracking-[0.22em] uppercase text-xs">
                Bespoke Elements
              </span>
              <Sparkles size={14} className="text-[var(--color-gold)]" />
              <span className="w-12 h-[1px] bg-gradient-to-l from-transparent to-[var(--color-gold)]" />
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-playfair font-bold text-gray-900 mb-4 leading-[1.15]">
              Couple Portrait Mehndi{" "}
              <span className="text-gold-metallic italic pr-1">
                Craftsmanship
              </span>
            </h2>
            <p className="text-gray-600 text-base sm:text-lg font-light leading-relaxed">
              Personal references and portrait inspiration help shape a focal
              centerpiece that sits naturally alongside traditional henna shading.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {portraitHighlights.map((item, idx) => (
              <div
                key={item.title}
                className="rounded-3xl p-7 sm:p-8 bg-gradient-to-b from-[#FFFDF9] to-[var(--color-cream)] border border-[var(--color-gold)]/30 shadow-sm"
              >
                <span className="inline-block text-xs uppercase tracking-[0.2em] text-[var(--color-maroon)] font-semibold mb-2">
                  0{idx + 1} · Custom Detail
                </span>
                <h3 className="text-xl sm:text-2xl font-playfair font-bold text-gray-900 mb-3">
                  {item.title}
                </h3>
                <p className="text-gray-600 text-sm sm:text-base font-light leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Customized Design Gallery & Video */}
      <section
        id="customized-gallery"
        className="py-20 md:py-24 bg-[var(--color-cream)] henna-pattern-bg"
      >
        <div className="container mx-auto px-6 lg:px-12 max-w-6xl">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="block text-[var(--color-maroon)] font-semibold tracking-[0.24em] uppercase text-xs mb-3">
              Verified Custom Portfolio
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-playfair font-bold text-gray-900 mb-4 leading-[1.15]">
              Customized &amp; Portrait{" "}
              <span className="text-gold-metallic italic pr-1">
                Mehndi Gallery
              </span>
            </h2>
            <p className="text-gray-600 text-base sm:text-lg font-light leading-relaxed">
              View real couple portrait palms, bride and groom figures, and
              personalized name and monogram mehndi by {BUSINESS_INFO.name}.
            </p>
          </div>

          <BridalShowcaseGrid photos={customizedPhotos} />

          {/* Dedicated Couple Portrait Video */}
          <div className="mt-16 max-w-3xl mx-auto">
            <div className="text-center mb-8">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-playfair font-bold text-gray-900 mb-3">
                Watch Couple Portrait Mehndi in Action
              </h2>
              <p className="text-gray-600 text-sm sm:text-base font-light">
                Close-up application of a customized bride and groom portrait
                palm mehndi design.
              </p>
            </div>

            <div className="rounded-3xl overflow-hidden bg-[#1a0707] border border-[var(--color-gold)]/40 shadow-lg">
              <div className="relative w-full aspect-video bg-black">
                <video
                  src="/videos/WhatsApp Video 2026-12-13 at 5.53.56 PM.mp4"
                  poster="/img/WhatsApp Image 2026-12-13 at 5.53.57 PM.jpeg"
                  controls
                  playsInline
                  preload="none"
                  className="w-full h-full object-contain"
                  aria-label="Couple Portrait Mehndi application video by Ankit Mehandi Artist"
                />
              </div>
              <div className="p-6 text-white">
                <h3 className="font-playfair font-bold text-lg sm:text-xl mb-1.5">
                  Couple Portrait Mehndi
                </h3>
                <p className="text-white/75 text-sm font-light">
                  Fine cone detailing on a couple portrait palm design with
                  floral finger patterns and wrist cuffs.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-12 text-center">
            <Link
              href="/gallery"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full border border-[var(--color-maroon)] text-[var(--color-maroon)] font-semibold text-sm uppercase tracking-wider hover:bg-[var(--color-maroon)] hover:text-white transition-colors"
            >
              <span>View Complete Mehndi Gallery</span>
              <ChevronRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* Design Planning & Customized Package */}
      <section className="py-20 md:py-24 bg-white">
        <div className="container mx-auto px-6 lg:px-12 max-w-5xl">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="block text-[var(--color-maroon)] font-semibold tracking-[0.24em] uppercase text-xs mb-3">
              Reference Sharing
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-playfair font-bold text-gray-900 mb-4 leading-[1.15]">
              Sharing References &amp;{" "}
              <span className="text-gold-metallic italic pr-1">
                Planning Your Custom Design
              </span>
            </h2>
            <p className="text-gray-600 text-base sm:text-lg font-light leading-relaxed">
              You can message {BUSINESS_INFO.name} on WhatsApp to share couple
              reference photos, names, initials, or motif preferences and
              discuss how they can be arranged into your design.
            </p>
          </div>

          <div className="max-w-xl mx-auto rounded-3xl p-8 sm:p-10 bg-gradient-to-b from-white to-[#FFFBF5] border border-[var(--color-gold)]/45 shadow-[var(--shadow-luxury)]">
            <span className="inline-block text-xs uppercase tracking-[0.2em] text-[var(--color-maroon)] font-semibold mb-2">
              Customized Option
            </span>
            <h3 className="text-2xl sm:text-3xl font-playfair font-bold text-gray-900 mb-3">
              Customized Bridal Mehndi
            </h3>
            <p className="text-gray-600 text-sm sm:text-base font-light leading-relaxed mb-6">
              Bespoke bridal artistry incorporating personalized portraits,
              initials, and meaningful wedding elements.
            </p>

            <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-[var(--color-gold)]/50 to-transparent mb-6" />

            <ul className="space-y-3 mb-8">
              {customizedPackageInclusions.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-sm sm:text-base text-gray-700 font-light"
                >
                  <span className="w-5 h-5 rounded-full bg-[var(--color-cream)] border border-[var(--color-gold)]/45 flex items-center justify-center shrink-0 mt-0.5">
                    <Check size={13} className="text-[var(--color-maroon)]" />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <a
              href={packageWhatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 w-full py-4 px-6 rounded-full bg-[var(--color-cream)] text-[var(--color-maroon)] border border-[var(--color-gold)]/60 hover:bg-[var(--color-maroon)] hover:text-white font-semibold transition-all min-h-[48px]"
            >
              <WhatsAppIcon size={18} />
              <span>Contact for Pricing</span>
            </a>
          </div>
        </div>
      </section>

      {/* Customized & Portrait FAQs (SSR Visible) */}
      <section className="py-20 md:py-24 bg-[var(--color-cream)] henna-pattern-bg">
        <div className="container mx-auto px-6 lg:px-12 max-w-4xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-playfair font-bold text-gray-900 mb-4">
              Customized &amp; Portrait Mehndi FAQs
            </h2>
            <p className="text-gray-600 text-base sm:text-lg font-light">
              Answers to common questions about personalized and couple portrait
              mehndi in {BUSINESS_INFO.address.city}.
            </p>
          </div>

          <div className="space-y-4">
            {customizedFaqs.map((faq) => (
              <div
                key={faq.question}
                className="rounded-2xl p-6 sm:p-7 bg-white border border-[var(--color-gold)]/35 shadow-xs"
              >
                <h3 className="font-playfair font-bold text-lg sm:text-xl text-gray-900 mb-2">
                  {faq.question}
                </h3>
                <p className="text-gray-700 text-sm sm:text-base font-light leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-8 text-center">
            <Link
              href="/faq"
              className="text-[var(--color-maroon)] font-medium underline underline-offset-4 hover:text-[var(--color-gold-dark)]"
            >
              View All Mehndi Booking FAQs →
            </Link>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 md:py-24 bg-gradient-to-b from-[var(--color-maroon-dark)] via-[var(--color-maroon)] to-[#2f0808] text-white text-center">
        <div className="container mx-auto px-6 lg:px-12 max-w-3xl">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-playfair font-bold text-white mb-5 leading-[1.15]">
            Enquire About Customized Mehndi in{" "}
            <span className="text-gold-gradient italic font-normal">
              {BUSINESS_INFO.address.city}
            </span>
          </h2>
          <p className="text-white/85 text-base sm:text-lg font-light leading-relaxed mb-9">
            Contact {BUSINESS_INFO.name} at {BUSINESS_INFO.address.street},{" "}
            {BUSINESS_INFO.address.city} by phone or WhatsApp to share your
            portrait references and custom design ideas.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={TEL_LINK}
              className="inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full bg-white text-[var(--color-maroon-dark)] font-bold hover:bg-[var(--color-cream)] transition-colors w-full sm:w-auto min-h-[50px]"
            >
              <Phone size={18} />
              <span>Call Now</span>
            </a>

            <a
              href={heroWhatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full bg-[#1EBE52] hover:bg-[#19a847] text-white font-bold transition-colors w-full sm:w-auto min-h-[50px]"
            >
              <WhatsAppIcon size={19} />
              <span>WhatsApp Enquiry</span>
            </a>
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-6 text-sm text-white/80">
            <Link
              href="/"
              className="hover:text-[var(--color-gold-light)] underline underline-offset-4"
            >
              Home
            </Link>
            <Link
              href="/bridal-mehndi-mathura"
              className="hover:text-[var(--color-gold-light)] underline underline-offset-4"
            >
              Bridal Mehndi in Mathura
            </Link>
            <Link
              href="/engagement-mehndi-mathura"
              className="hover:text-[var(--color-gold-light)] underline underline-offset-4"
            >
              Engagement Mehndi in Mathura
            </Link>
            <Link
              href="/faq"
              className="hover:text-[var(--color-gold-light)] underline underline-offset-4"
            >
              Booking FAQs
            </Link>
            <Link
              href="/contact"
              className="hover:text-[var(--color-gold-light)] underline underline-offset-4"
            >
              Contact &amp; Map
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
