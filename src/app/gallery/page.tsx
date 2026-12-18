import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ChevronRight, MapPin, Phone, Sparkles } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import BridalShowcaseGrid, {
  type BridalPhotoItem,
} from "@/components/BridalShowcaseGrid";
import { BUSINESS_INFO, TEL_LINK, WHATSAPP_LINK } from "@/data/business";
import {
  BUSINESS_PROVIDER_REF,
  buildBreadcrumbJsonLd,
  buildPageMetadata,
} from "@/data/seo";

const PAGE_PATH = "/gallery";
const PAGE_URL = `${BUSINESS_INFO.websiteUrl}${PAGE_PATH}`;

export const metadata: Metadata = buildPageMetadata({
  title: "Mehndi Designs Gallery in Mathura",
  description:
    "Explore bridal, engagement, traditional and customized mehndi designs by Ankit Mehandi Artist in Mathura. View photos and videos of genuine mehndi work.",
  canonicalPath: PAGE_PATH,
  ogImageAlt: `Genuine mehndi designs portfolio by ${BUSINESS_INFO.name} in ${BUSINESS_INFO.address.city}`,
});

const bridalPhotos: BridalPhotoItem[] = [
  {
    id: "gallery-bridal-forearm",
    src: "/img/WhatsApp Image 2026-12-13 at 5.50.33 PM.jpeg",
    alt: "Full hand and forearm bridal mehndi design applied by Ankit Mehandi Artist in Mathura",
    caption: "Full Hand & Forearm Bridal Mehndi",
    category: "Bridal Mehndi",
    imgClassName: "object-[center_35%]",
  },
  {
    id: "gallery-feet-jhumka",
    src: "/img/WhatsApp Image 2026-12-13 at 5.50.29 PM.jpeg",
    alt: "Peacock and jhumka bridal feet mehndi design by Ankit Mehandi Artist in Mathura",
    caption: "Peacock & Jhumka Bridal Feet Mehndi",
    category: "Bridal Feet Mehndi",
    imgClassName: "object-center scale-[1.03]",
  },
  {
    id: "gallery-feet-floral",
    src: "/img/WhatsApp Image 2026-12-13 at 5.55.01 PM.jpeg",
    alt: "Floral and peacock bridal feet mehndi pattern by Ankit Mehandi Artist",
    caption: "Floral & Peacock Bridal Feet Mehndi",
    category: "Bridal Feet Mehndi",
    imgClassName: "object-center scale-[1.03]",
  },
];

const engagementPhotos: BridalPhotoItem[] = [
  {
    id: "gallery-engagement-lotus",
    src: "/img/WhatsApp Image 2026-12-13 at 5.48.27 PM.jpeg",
    alt: "Lotus and floral engagement mehndi design on back of hand and forearm in Mathura",
    caption: "Lotus & Floral Hand & Wrist Mehndi",
    category: "Engagement Mehndi",
    imgClassName: "object-center",
  },
  {
    id: "gallery-engagement-mandala",
    src: "/img/WhatsApp Image 2026-12-13 at 5.52.13 PM.jpeg",
    alt: "Ankit Mehandi Artist with client showing circular mandala palm mehndi design in Mathura",
    caption: "Circular Mandala Palm Mehndi",
    category: "Artist & Client",
    imgClassName: "object-top",
  },
];

const customizedPhotos: BridalPhotoItem[] = [
  {
    id: "gallery-portrait-palm",
    src: "/img/WhatsApp Image 2026-12-13 at 5.53.57 PM.jpeg",
    alt: "Couple portrait palm mehndi design with floral fingers by Ankit Mehandi Artist in Mathura",
    caption: "Couple Portrait Palm Mehndi Design",
    category: "Couple Portrait",
    imgClassName: "object-center",
  },
  {
    id: "gallery-portrait-dulha-dulhan",
    src: "/img/WhatsApp Image 2026-12-13 at 5.50.31 PM.jpeg",
    alt: "Bride and groom portrait bridal mehndi with swans, Ganesha, and palace domes",
    caption: "Bride & Groom Portrait Bridal Mehndi",
    category: "Customized Bridal",
    imgClassName: "object-center",
  },
  {
    id: "gallery-custom-names",
    src: "/img/WhatsApp Image 2026-12-13 at 5.50.32 PM.jpeg",
    alt: "Personalized Hindi name calligraphy and couple initials monogram mehndi design",
    caption: "Personalized Name & Monogram Mehndi",
    category: "Names & Initials",
    imgClassName: "object-center",
  },
];

const traditionalPhotos: BridalPhotoItem[] = [
  {
    id: "gallery-traditional-palace",
    src: "/img/WhatsApp Image 2026-12-13 at 5.48.46 PM.jpeg",
    alt: "Traditional palace domes, peacock, and elephant border mehndi design in Mathura",
    caption: "Palace Domes, Peacock & Elephant Mehndi",
    category: "Traditional Mehndi",
    imgClassName: "object-center",
  },
  {
    id: "gallery-traditional-kalash",
    src: "/img/WhatsApp Image 2026-12-13 at 5.50.31 PM (1).jpeg",
    alt: "Traditional peacock, kalash, and mandap bridal mehndi design on hand and forearm",
    caption: "Peacock, Kalash & Mandap Traditional Mehndi",
    category: "Traditional Mehndi",
    imgClassName: "object-center scale-[1.03]",
  },
];

const portfolioVideos = [
  {
    id: "video-couple-portrait",
    src: "/videos/WhatsApp Video 2026-12-13 at 5.53.56 PM.mp4",
    poster: "/img/WhatsApp Image 2026-12-13 at 5.53.57 PM.jpeg",
    title: "Couple Portrait Mehndi Application",
    description:
      "Close-up detailing of a couple portrait palm mehndi design with floral finger work.",
    aspectClass: "aspect-video",
  },
  {
    id: "video-bridal-feedback",
    src: "/videos/WhatsApp Video 2026-12-13 at 5.50.48 PM.mp4",
    poster: "/img/WhatsApp Image 2026-12-13 at 5.50.33 PM.jpeg",
    title: "Live Bridal Mehndi & Client Feedback",
    description:
      "Bridal full-hand mehndi session featuring genuine bride feedback on design detailing.",
    aspectClass: "aspect-[9/16] max-h-[420px] mx-auto",
  },
  {
    id: "video-live-application",
    src: "/videos/WhatsApp Video 2026-12-13 at 5.55.19 PM.mp4",
    poster: "/img/WhatsApp Image 2026-12-13 at 5.48.27 PM.jpeg",
    title: "Live Mehndi Application Session",
    description: `${BUSINESS_INFO.name} applying intricate floral and mandala patterns live.`,
    aspectClass: "aspect-video",
  },
  {
    id: "video-twin-peacock",
    src: "/videos/WhatsApp Video 2026-12-13 at 5.55.00 PM.mp4",
    poster: "/img/WhatsApp Image 2026-12-13 at 5.50.31 PM (1).jpeg",
    title: "Twin Peacock Bridal Motif",
    description:
      "Symmetrical peacock back-hand mehndi design framed under a traditional arch.",
    aspectClass: "aspect-[9/16] max-h-[420px] mx-auto",
  },
];

const categoryJumps = [
  { label: "Bridal Mehndi", href: "#bridal-gallery" },
  { label: "Engagement Mehndi", href: "#engagement-gallery" },
  { label: "Customized & Portrait", href: "#customized-gallery" },
  { label: "Traditional Designs", href: "#traditional-gallery" },
  { label: "Mehndi Videos", href: "#mehndi-videos" },
];

export default function GalleryPage() {
  const allPhotos = [
    ...bridalPhotos,
    ...engagementPhotos,
    ...customizedPhotos,
    ...traditionalPhotos,
  ];

  const collectionJsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Mehndi Designs Gallery in Mathura | Ankit Mehandi Artist",
    description:
      "Explore bridal, engagement, traditional and customized mehndi designs by Ankit Mehandi Artist in Mathura. View photos and videos of genuine mehndi work.",
    url: PAGE_URL,
    about: BUSINESS_PROVIDER_REF,
    mainEntity: {
      "@type": "ImageGallery",
      name: "Ankit Mehandi Artist Portfolio Gallery",
      image: allPhotos.map((photo) => ({
        "@type": "ImageObject",
        contentUrl: `${BUSINESS_INFO.websiteUrl}${encodeURI(photo.src)}`,
        name: photo.caption,
        description: photo.alt,
      })),
    },
  };

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Mehndi Designs Gallery", path: PAGE_PATH },
  ]);

  return (
    <main className="flex min-h-screen flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-36 pb-16 md:pt-44 md:pb-24 bg-[var(--color-maroon-dark)] text-white overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="/img/WhatsApp Image 2026-12-13 at 5.48.46 PM.jpeg"
            alt={`Traditional and bridal mehndi design portfolio by ${BUSINESS_INFO.name} in ${BUSINESS_INFO.address.city}`}
            fill
            priority
            sizes="100vw"
            className="object-cover object-center opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#160707]/80 via-[var(--color-maroon-dark)]/85 to-[#160707]/95" />
        </div>

        <div className="container relative z-10 mx-auto px-6 lg:px-12 text-center max-w-4xl">
          <div className="inline-flex items-center gap-2 mb-6 px-5 py-2 rounded-full border border-[var(--color-gold)]/50 glass-dark text-[var(--color-gold-light)] text-xs tracking-[0.22em] uppercase font-semibold">
            <MapPin size={14} className="text-[var(--color-gold)] shrink-0" />
            <span>
              {BUSINESS_INFO.address.street}, {BUSINESS_INFO.address.city}
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-playfair font-bold text-white mb-6 leading-[1.15] text-shadow-luxury">
            Mehndi Designs Gallery –{" "}
            <span className="text-gold-gradient italic font-normal">
              {BUSINESS_INFO.name} in {BUSINESS_INFO.address.city}
            </span>
          </h1>

          <p className="text-base sm:text-lg md:text-xl text-white/90 font-light leading-relaxed max-w-2xl mx-auto mb-10">
            Browse real photographs and live videos of bridal, engagement,
            traditional, and customized couple portrait mehndi designs created
            in {BUSINESS_INFO.address.city}.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-5 mb-10">
            <a
              href="#bridal-gallery"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-gradient-to-r from-[var(--color-gold-light)] via-[var(--color-gold)] to-[#C89F2B] text-[var(--color-maroon-dark)] font-bold shadow-[0_12px_35px_rgba(212,175,55,0.35)] hover:brightness-105 transition-all w-full sm:w-auto min-h-[50px]"
            >
              <span>View Designs</span>
              <ChevronRight size={18} />
            </a>

            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full bg-black/35 border border-[var(--color-gold)]/45 text-white font-medium hover:bg-white/15 transition-all w-full sm:w-auto min-h-[50px]"
            >
              <WhatsAppIcon size={19} className="text-[#25D366]" />
              <span>WhatsApp Enquiry</span>
            </a>
          </div>

          {/* Quick Category Jump Pills */}
          <nav
            aria-label="Gallery Categories"
            className="flex flex-wrap items-center justify-center gap-2.5"
          >
            {categoryJumps.map((cat) => (
              <a
                key={cat.href}
                href={cat.href}
                className="px-4 py-2 rounded-full text-xs uppercase tracking-[0.14em] font-semibold bg-white/10 border border-[var(--color-gold)]/35 text-[var(--color-gold-light)] hover:bg-[var(--color-gold)] hover:text-[var(--color-maroon-dark)] transition-colors"
              >
                {cat.label}
              </a>
            ))}
          </nav>
        </div>
      </section>

      {/* Bridal Mehndi Gallery */}
      <section
        id="bridal-gallery"
        className="py-16 md:py-24 bg-[var(--color-cream)] henna-pattern-bg"
      >
        <div className="container mx-auto px-6 lg:px-12 max-w-6xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <span className="block text-[var(--color-maroon)] font-semibold tracking-[0.22em] uppercase text-xs mb-2">
                Wedding Hands &amp; Feet
              </span>
              <h2 className="text-3xl sm:text-4xl font-playfair font-bold text-gray-900">
                Bridal Mehndi Gallery
              </h2>
            </div>
            <Link
              href="/bridal-mehndi-mathura"
              className="text-sm font-medium text-[var(--color-maroon)] underline underline-offset-4 hover:text-[var(--color-gold-dark)] shrink-0"
            >
              Explore Bridal Mehndi in Mathura →
            </Link>
          </div>

          <BridalShowcaseGrid photos={bridalPhotos} />
        </div>
      </section>

      {/* Engagement Mehndi Gallery */}
      <section id="engagement-gallery" className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-6 lg:px-12 max-w-5xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <span className="block text-[var(--color-maroon)] font-semibold tracking-[0.22em] uppercase text-xs mb-2">
                Floral, Lotus &amp; Mandala
              </span>
              <h2 className="text-3xl sm:text-4xl font-playfair font-bold text-gray-900">
                Engagement Mehndi Gallery
              </h2>
            </div>
            <Link
              href="/engagement-mehndi-mathura"
              className="text-sm font-medium text-[var(--color-maroon)] underline underline-offset-4 hover:text-[var(--color-gold-dark)] shrink-0"
            >
              Explore Engagement Mehndi in Mathura →
            </Link>
          </div>

          <BridalShowcaseGrid
            photos={engagementPhotos}
            columnsClassName="grid-cols-1 sm:grid-cols-2 max-w-4xl mx-auto"
          />
        </div>
      </section>

      {/* Customized & Couple Portrait Gallery */}
      <section
        id="customized-gallery"
        className="py-16 md:py-24 bg-[var(--color-cream)] henna-pattern-bg"
      >
        <div className="container mx-auto px-6 lg:px-12 max-w-6xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <span className="block text-[var(--color-maroon)] font-semibold tracking-[0.22em] uppercase text-xs mb-2">
                Portraits, Names &amp; Monograms
              </span>
              <h2 className="text-3xl sm:text-4xl font-playfair font-bold text-gray-900">
                Customized &amp; Couple Portrait Gallery
              </h2>
            </div>
            <Link
              href="/customized-mehndi-mathura"
              className="text-sm font-medium text-[var(--color-maroon)] underline underline-offset-4 hover:text-[var(--color-gold-dark)] shrink-0"
            >
              Explore Customized &amp; Portrait Mehndi →
            </Link>
          </div>

          <BridalShowcaseGrid photos={customizedPhotos} />
        </div>
      </section>

      {/* Traditional Mehndi Designs */}
      <section id="traditional-gallery" className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-6 lg:px-12 max-w-5xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <span className="block text-[var(--color-maroon)] font-semibold tracking-[0.22em] uppercase text-xs mb-2">
                Heritage Indian Motifs
              </span>
              <h2 className="text-3xl sm:text-4xl font-playfair font-bold text-gray-900">
                Traditional Mehndi Designs
              </h2>
            </div>
            <Link
              href="/#services"
              className="text-sm font-medium text-[var(--color-maroon)] underline underline-offset-4 hover:text-[var(--color-gold-dark)] shrink-0"
            >
              View All Mehndi Services →
            </Link>
          </div>

          <BridalShowcaseGrid
            photos={traditionalPhotos}
            columnsClassName="grid-cols-1 sm:grid-cols-2 max-w-4xl mx-auto"
          />
        </div>
      </section>

      {/* Mehndi Videos */}
      <section
        id="mehndi-videos"
        className="py-16 md:py-24 bg-gradient-to-b from-[#2f0808] via-[var(--color-maroon-dark)] to-[#220505] text-white"
      >
        <div className="container mx-auto px-6 lg:px-12 max-w-6xl">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <div className="flex items-center justify-center gap-3 mb-3">
              <span className="w-10 h-[1px] bg-[var(--color-gold)]" />
              <Sparkles size={14} className="text-[var(--color-gold)]" />
              <span className="text-[var(--color-gold-light)] tracking-[0.24em] uppercase text-xs font-semibold">
                Real Application Clips
              </span>
              <Sparkles size={14} className="text-[var(--color-gold)]" />
              <span className="w-10 h-[1px] bg-[var(--color-gold)]" />
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-playfair font-bold text-white mb-4">
              Mehndi Videos
            </h2>
            <p className="text-white/80 text-base sm:text-lg font-light">
              Watch live cone detailing, bridal application, and client feedback
              recorded during real sessions by {BUSINESS_INFO.name}.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {portfolioVideos.map((video) => (
              <div
                key={video.id}
                className="rounded-3xl overflow-hidden bg-[#140505] border border-[var(--color-gold)]/35 shadow-xl flex flex-col justify-between"
              >
                <div className="w-full bg-black flex items-center justify-center">
                  <video
                    src={video.src}
                    poster={video.poster}
                    controls
                    playsInline
                    preload="none"
                    className={`w-full object-contain ${video.aspectClass}`}
                    aria-label={video.title}
                  />
                </div>
                <div className="p-6 border-t border-[var(--color-gold)]/15">
                  <h3 className="font-playfair font-bold text-lg sm:text-xl text-white mb-1.5">
                    {video.title}
                  </h3>
                  <p className="text-white/75 text-sm font-light leading-relaxed">
                    {video.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final Navigation & Booking CTA */}
      <section className="py-16 md:py-20 bg-[var(--color-cream)] text-center">
        <div className="container mx-auto px-6 lg:px-12 max-w-3xl">
          <h2 className="text-3xl sm:text-4xl font-playfair font-bold text-gray-900 mb-4">
            Interested in a Design from Our Gallery?
          </h2>
          <p className="text-gray-600 text-base sm:text-lg font-light leading-relaxed mb-8">
            Share a screenshot or design idea with {BUSINESS_INFO.name} in{" "}
            {BUSINESS_INFO.address.street}, {BUSINESS_INFO.address.city} to
            discuss availability and pricing.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10">
            <a
              href={TEL_LINK}
              className="inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full bg-[var(--color-maroon)] hover:bg-[var(--color-maroon-dark)] text-white font-semibold transition-colors w-full sm:w-auto min-h-[50px]"
            >
              <Phone size={18} />
              <span>Call {BUSINESS_INFO.phoneFormatted}</span>
            </a>

            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full bg-[#1EBE52] hover:bg-[#19a847] text-white font-semibold transition-colors w-full sm:w-auto min-h-[50px]"
            >
              <WhatsAppIcon size={19} />
              <span>Enquire on WhatsApp</span>
            </a>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm">
            <Link
              href="/"
              className="text-[var(--color-maroon)] font-medium underline underline-offset-4 hover:text-[var(--color-gold-dark)]"
            >
              Home
            </Link>
            <Link
              href="/bridal-mehndi-mathura"
              className="text-[var(--color-maroon)] font-medium underline underline-offset-4 hover:text-[var(--color-gold-dark)]"
            >
              Bridal Mehndi
            </Link>
            <Link
              href="/engagement-mehndi-mathura"
              className="text-[var(--color-maroon)] font-medium underline underline-offset-4 hover:text-[var(--color-gold-dark)]"
            >
              Engagement Mehndi
            </Link>
            <Link
              href="/customized-mehndi-mathura"
              className="text-[var(--color-maroon)] font-medium underline underline-offset-4 hover:text-[var(--color-gold-dark)]"
            >
              Customized &amp; Portrait Mehndi
            </Link>
            <Link
              href="/faq"
              className="text-[var(--color-maroon)] font-medium underline underline-offset-4 hover:text-[var(--color-gold-dark)]"
            >
              FAQs
            </Link>
            <Link
              href="/contact"
              className="text-[var(--color-maroon)] font-medium underline underline-offset-4 hover:text-[var(--color-gold-dark)]"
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
