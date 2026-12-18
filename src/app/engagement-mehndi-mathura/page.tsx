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

const PAGE_PATH = "/engagement-mehndi-mathura";

export const metadata: Metadata = buildPageMetadata({
  title: "Engagement Mehndi Artist in Mathura",
  description:
    "Elegant engagement mehndi designs in Mathura by Ankit Mehandi Artist. Explore floral, lotus, and mandala patterns for ring ceremonies and roka functions.",
  canonicalPath: PAGE_PATH,
  ogImagePath: "/img/WhatsApp Image 2026-12-13 at 5.48.27 PM.jpeg",
  ogImageWidth: 736,
  ogImageHeight: 981,
  ogImageAlt: `Lotus, scalloped arch, and floral engagement mehndi design by ${BUSINESS_INFO.name} in ${BUSINESS_INFO.address.city}`,
});

const engagementPhotos: BridalPhotoItem[] = [
  {
    id: "engagement-lotus-floral",
    src: "/img/WhatsApp Image 2026-12-13 at 5.48.27 PM.jpeg",
    alt: "Lotus, scalloped arch, and floral engagement mehndi design on back of hand and forearm by Ankit Mehandi Artist in Mathura",
    caption: "Lotus & Floral Hand & Wrist Mehndi",
    category: "Engagement Mehndi",
    imgClassName: "object-center",
  },
  {
    id: "engagement-mandala-client",
    src: "/img/WhatsApp Image 2026-12-13 at 5.52.13 PM.jpeg",
    alt: "Ankit Mehandi Artist with client showing circular mandala palm mehndi design at a pre-wedding ceremony in Mathura",
    caption: "Circular Mandala Palm Mehndi Design",
    category: "Mandala & Occasion",
    imgClassName: "object-top",
  },
];

const engagementStyles = [
  {
    title: "Floral Patterns",
    description:
      "Delicate floral vines, leafy finger trails, and fine shaded petals that keep engagement mehndi graceful and easy to pair with ceremony outfits.",
  },
  {
    title: "Lotus Motifs",
    description:
      "Clean lotus focal motifs framed inside scalloped arches and layered borders for a balanced, celebratory look on hands and wrists.",
  },
  {
    title: "Mandala Designs",
    description:
      "Symmetrical circular mandalas across the palm or wrist that draw natural attention to the engagement ring without feeling overly dense.",
  },
  {
    title: "Elegant Hand & Wrist Patterns",
    description:
      "Neat coverage tailored for hands and wrists or refined forearm bands, adapted to your preferred style and occasion.",
  },
];

const engagementPackageInclusions = [
  "Beautiful mehndi designs for hands and wrists.",
  "Floral, lotus and modern patterns.",
  "Designs based on your preferred style and occasion.",
];

const engagementFaqs = [
  {
    question: "What designs are suitable for engagement ceremonies?",
    answer:
      "Floral patterns, lotus motifs, circular mandalas, and neat hand-and-wrist designs are popular choices for engagement ceremonies, ring ceremonies, and roka functions because they look detailed yet elegant.",
  },
  {
    question: "Can floral, lotus, and mandala patterns be customized?",
    answer:
      "Yes. Engagement mehndi designs are adapted based on your preferred style, coverage level, and occasion. You can discuss motif preferences directly with Ankit Mehandi Artist before booking.",
  },
  {
    question: "Can I share a preferred design reference?",
    answer:
      "Yes. You can send inspiration photographs or design references on WhatsApp so Ankit Mehandi Artist can understand your preferred style and discuss options with you.",
  },
  {
    question: "How can I enquire about engagement mehndi?",
    answer: `You can call ${BUSINESS_INFO.phoneFormatted} or message ${BUSINESS_INFO.name} on WhatsApp with your event date, occasion, and design preference to check availability and receive pricing details.`,
  },
];

export default function EngagementMehndiMathuraPage() {
  const heroWhatsappHref = getWhatsAppLink(
    `Hi ${BUSINESS_INFO.name}, I would like to enquire about Engagement Mehndi services in ${BUSINESS_INFO.address.city}.`
  );
  const packageWhatsappHref = getWhatsAppLink(
    `Hi ${BUSINESS_INFO.name}, I would like to inquire about pricing for the Engagement Mehndi package.`
  );

  const serviceJsonLd = buildServiceJsonLd({
    name: "Engagement Mehndi Artist in Mathura",
    serviceType: "Engagement Mehndi",
    description:
      "Engagement mehndi services in Mathura by Ankit Mehandi Artist featuring floral patterns, lotus motifs, mandala designs, and tailored hand and wrist mehndi for ring ceremonies and pre-wedding celebrations.",
    path: PAGE_PATH,
  });

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Engagement Mehndi Artist in Mathura", path: PAGE_PATH },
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
            src="/img/WhatsApp Image 2026-12-13 at 5.48.27 PM.jpeg"
            alt={`Engagement floral and lotus mehndi design by ${BUSINESS_INFO.name} in ${BUSINESS_INFO.address.city}`}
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
            Engagement Mehndi Artist in{" "}
            <span className="text-gold-gradient italic font-normal">
              {BUSINESS_INFO.address.city}
            </span>
          </h1>

          <p className="text-base sm:text-lg md:text-xl text-white/90 font-light leading-relaxed max-w-2xl mx-auto mb-10">
            Celebrate your pre-wedding milestones with graceful floral, lotus,
            and mandala engagement mehndi designs by {BUSINESS_INFO.name} in{" "}
            {BUSINESS_INFO.address.city}.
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
              href="#engagement-gallery"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-black/35 border border-[var(--color-gold)]/45 text-white font-medium hover:bg-white/15 transition-all w-full sm:w-auto min-h-[50px]"
            >
              <span>Explore Engagement Designs</span>
            </a>
          </div>
        </div>
      </section>

      {/* About Engagement Mehndi */}
      <section className="py-20 md:py-24 bg-[var(--color-cream)] henna-pattern-bg">
        <div className="container mx-auto px-6 lg:px-12 max-w-5xl">
          <div className="bg-white/95 rounded-3xl p-8 sm:p-10 md:p-12 border border-[var(--color-gold)]/35 shadow-[var(--shadow-luxury)]">
            <div className="flex items-center gap-3 mb-4">
              <span className="w-10 h-[1px] bg-[var(--color-gold)]" />
              <span className="text-[var(--color-maroon)] font-semibold tracking-[0.2em] uppercase text-xs">
                Pre-Wedding Elegance
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-playfair font-bold text-gray-900 mb-6 leading-[1.2]">
              Beautiful Mehndi Designs for Engagement Ceremonies
            </h2>
            <div className="space-y-4 text-gray-700 text-base sm:text-lg font-light leading-relaxed">
              <p>
                Engagement mehndi is designed to feel lighter and cleaner than
                full wedding-day bridal coverage while still making your hands
                stand out in ceremony photographs. Balanced spacing, fine
                borders, and delicate motifs help highlight your ring and match
                contemporary or traditional outfits.
              </p>
              <p>
                Whether you are exploring design ideas for ring ceremonies, roka
                functions, or pre-wedding celebrations, {BUSINESS_INFO.name}{" "}
                creates neat floral, lotus, and mandala patterns tailored around
                the look and coverage you want. Planning for the main wedding
                day too? Explore our{" "}
                <Link
                  href="/bridal-mehndi-mathura"
                  className="text-[var(--color-maroon)] font-medium underline underline-offset-4 hover:text-[var(--color-gold-dark)]"
                >
                  Bridal Mehndi Artist in Mathura
                </Link>{" "}
                page.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Engagement Design Styles */}
      <section className="py-20 md:py-24 bg-white">
        <div className="container mx-auto px-6 lg:px-12 max-w-6xl">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <div className="flex items-center justify-center gap-3 mb-4">
              <span className="w-12 h-[1px] bg-gradient-to-r from-transparent to-[var(--color-gold)]" />
              <Sparkles size={14} className="text-[var(--color-gold)]" />
              <span className="text-[var(--color-maroon)] font-semibold tracking-[0.22em] uppercase text-xs">
                Style Options
              </span>
              <Sparkles size={14} className="text-[var(--color-gold)]" />
              <span className="w-12 h-[1px] bg-gradient-to-l from-transparent to-[var(--color-gold)]" />
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-playfair font-bold text-gray-900 mb-4 leading-[1.15]">
              Floral, Lotus &amp; Mandala{" "}
              <span className="text-gold-metallic italic pr-1">
                Engagement Patterns
              </span>
            </h2>
            <p className="text-gray-600 text-base sm:text-lg font-light leading-relaxed">
              Discover engagement-friendly henna styles crafted by{" "}
              {BUSINESS_INFO.name} in {BUSINESS_INFO.address.city}.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {engagementStyles.map((style, idx) => (
              <div
                key={style.title}
                className="rounded-3xl p-7 sm:p-8 bg-gradient-to-b from-[#FFFDF9] to-[var(--color-cream)] border border-[var(--color-gold)]/30 shadow-sm"
              >
                <span className="inline-block text-xs uppercase tracking-[0.2em] text-[var(--color-maroon)] font-semibold mb-2">
                  0{idx + 1} · Pattern Style
                </span>
                <h3 className="text-xl sm:text-2xl font-playfair font-bold text-gray-900 mb-3">
                  {style.title}
                </h3>
                <p className="text-gray-600 text-sm sm:text-base font-light leading-relaxed">
                  {style.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Engagement Mehndi Gallery */}
      <section
        id="engagement-gallery"
        className="py-20 md:py-24 bg-[var(--color-cream)] henna-pattern-bg"
      >
        <div className="container mx-auto px-6 lg:px-12 max-w-5xl">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="block text-[var(--color-maroon)] font-semibold tracking-[0.24em] uppercase text-xs mb-3">
              Selected Portfolio Work
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-playfair font-bold text-gray-900 mb-4 leading-[1.15]">
              Explore Our Engagement{" "}
              <span className="text-gold-metallic italic pr-1">
                Mehndi Designs
              </span>
            </h2>
            <p className="text-gray-600 text-base sm:text-lg font-light leading-relaxed">
              View genuine floral, lotus, and mandala mehndi work along with a
              live cone application clip by {BUSINESS_INFO.name}.
            </p>
          </div>

          <BridalShowcaseGrid
            photos={engagementPhotos}
            columnsClassName="grid-cols-1 sm:grid-cols-2 max-w-4xl mx-auto"
          />

          {/* Live Application Video */}
          <div className="mt-12 max-w-3xl mx-auto rounded-3xl overflow-hidden bg-[#1a0707] border border-[var(--color-gold)]/40 shadow-lg">
            <div className="relative w-full aspect-video bg-black">
              <video
                src="/videos/WhatsApp Video 2026-12-13 at 5.55.19 PM.mp4"
                poster="/img/WhatsApp Image 2026-12-13 at 5.48.27 PM.jpeg"
                controls
                playsInline
                preload="none"
                className="w-full h-full object-contain"
                aria-label="Live Mehndi Application Session by Ankit Mehandi Artist"
              />
            </div>
            <div className="p-6 text-white">
              <h3 className="font-playfair font-bold text-lg sm:text-xl mb-1.5">
                Live Mehndi Application Session
              </h3>
              <p className="text-white/75 text-sm font-light">
                {BUSINESS_INFO.name} crafting intricate floral and traditional
                patterns live.
              </p>
            </div>
          </div>

          <div className="mt-12 text-center">
            <Link
              href="/gallery"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full border border-[var(--color-maroon)] text-[var(--color-maroon)] font-semibold text-sm uppercase tracking-wider hover:bg-[var(--color-maroon)] hover:text-white transition-colors"
            >
              <span>Browse Complete Mehndi Gallery</span>
              <ChevronRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* Design Planning & Engagement Package */}
      <section className="py-20 md:py-24 bg-white">
        <div className="container mx-auto px-6 lg:px-12 max-w-5xl">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="block text-[var(--color-maroon)] font-semibold tracking-[0.24em] uppercase text-xs mb-3">
              Design Discussion &amp; Package
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-playfair font-bold text-gray-900 mb-4 leading-[1.15]">
              Planning Your Engagement{" "}
              <span className="text-gold-metallic italic pr-1">
                Mehndi Design
              </span>
            </h2>
            <p className="text-gray-600 text-base sm:text-lg font-light leading-relaxed">
              Before enquiring, you can message {BUSINESS_INFO.name} on WhatsApp
              to share your preferred floral, lotus, or mandala references and
              discuss the coverage level that fits your ceremony.
            </p>
          </div>

          <div className="max-w-xl mx-auto rounded-3xl p-8 sm:p-10 bg-gradient-to-b from-white to-[#FFFBF5] border border-[var(--color-gold)]/45 shadow-[var(--shadow-luxury)]">
            <span className="inline-block text-xs uppercase tracking-[0.2em] text-[var(--color-maroon)] font-semibold mb-2">
              Engagement Option
            </span>
            <h3 className="text-2xl sm:text-3xl font-playfair font-bold text-gray-900 mb-3">
              Engagement Mehndi
            </h3>
            <p className="text-gray-600 text-sm sm:text-base font-light leading-relaxed mb-6">
              Beautiful and elegant engagement mehndi designs with floral, lotus
              and mandala patterns for your special day.
            </p>

            <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-[var(--color-gold)]/50 to-transparent mb-6" />

            <ul className="space-y-3 mb-8">
              {engagementPackageInclusions.map((item) => (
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

      {/* Engagement Mehndi FAQs (SSR Visible) */}
      <section className="py-20 md:py-24 bg-[var(--color-cream)] henna-pattern-bg">
        <div className="container mx-auto px-6 lg:px-12 max-w-4xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-playfair font-bold text-gray-900 mb-4">
              Engagement Mehndi FAQs
            </h2>
            <p className="text-gray-600 text-base sm:text-lg font-light">
              Helpful answers about engagement mehndi styles and enquiries in{" "}
              {BUSINESS_INFO.address.city}.
            </p>
          </div>

          <div className="space-y-4">
            {engagementFaqs.map((faq) => (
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
            Enquire About Engagement Mehndi in{" "}
            <span className="text-gold-gradient italic font-normal">
              {BUSINESS_INFO.address.city}
            </span>
          </h2>
          <p className="text-white/85 text-base sm:text-lg font-light leading-relaxed mb-9">
            Reach out to {BUSINESS_INFO.name} in{" "}
            {BUSINESS_INFO.address.street}, {BUSINESS_INFO.address.city} by
            phone or WhatsApp to share your ceremony date and design ideas.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={TEL_LINK}
              className="inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full bg-white text-[var(--color-maroon-dark)] font-bold hover:bg-[var(--color-cream)] transition-colors w-full sm:w-auto min-h-[50px]"
            >
              <Phone size={18} />
              <span>Call {BUSINESS_INFO.phoneFormatted}</span>
            </a>

            <a
              href={heroWhatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full bg-[#1EBE52] hover:bg-[#19a847] text-white font-bold transition-colors w-full sm:w-auto min-h-[50px]"
            >
              <WhatsAppIcon size={19} />
              <span>Enquire on WhatsApp</span>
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
              href="/gallery"
              className="hover:text-[var(--color-gold-light)] underline underline-offset-4"
            >
              Design Gallery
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
