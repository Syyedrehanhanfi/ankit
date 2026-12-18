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

const PAGE_PATH = "/bridal-mehndi-mathura";

export const metadata: Metadata = buildPageMetadata({
  title: "Bridal Mehndi Artist in Mathura",
  description:
    "Book a bridal mehndi artist in Mathura with Ankit Mehandi Artist. Explore intricate wedding hand and feet mehndi designs in Krishna Nagar.",
  canonicalPath: PAGE_PATH,
  ogImagePath: "/img/WhatsApp Image 2026-12-13 at 5.50.33 PM.jpeg",
  ogImageWidth: 803,
  ogImageHeight: 1428,
  ogImageAlt: `Full-hand and forearm bridal mehndi design by ${BUSINESS_INFO.name} in ${BUSINESS_INFO.address.city}`,
});

const bridalPhotos: BridalPhotoItem[] = [
  {
    id: "bridal-portrait-full-hand",
    src: "/img/WhatsApp Image 2026-12-13 at 5.50.31 PM.jpeg",
    alt: "Bride and groom portrait full hand bridal mehndi design by Ankit Mehandi Artist in Mathura",
    caption: "Bride & Groom Portrait Bridal Mehndi",
    category: "Customized Bridal",
    imgClassName: "object-center",
  },
  {
    id: "bridal-forearm-showcase",
    src: "/img/WhatsApp Image 2026-12-13 at 5.50.33 PM.jpeg",
    alt: "Full hand and forearm bridal mehndi design by Ankit Mehandi Artist in Mathura",
    caption: "Full Hand & Forearm Bridal Mehndi",
    category: "Bridal Mehndi",
    imgClassName: "object-[center_35%]",
  },
  {
    id: "bridal-lotus-floral",
    src: "/img/WhatsApp Image 2026-12-13 at 5.48.27 PM.jpeg",
    alt: "Intricate lotus and floral bridal mehndi design on hands in Mathura",
    caption: "Intricate Lotus & Floral Bridal Mehndi",
    category: "Bridal Mehndi",
    imgClassName: "object-center",
  },
  {
    id: "traditional-kalash-mandap",
    src: "/img/WhatsApp Image 2026-12-13 at 5.50.31 PM (1).jpeg",
    alt: "Peacock, kalash, and mandap traditional bridal mehndi design by Ankit Mehandi Artist",
    caption: "Peacock, Kalash & Mandap Traditional Mehndi",
    category: "Traditional Bridal",
    imgClassName: "object-center scale-[1.03]",
  },
  {
    id: "feet-peacock-jhumka",
    src: "/img/WhatsApp Image 2026-12-13 at 5.50.29 PM.jpeg",
    alt: "Peacock and jhumka bridal feet mehndi design by Ankit Mehandi Artist in Mathura",
    caption: "Peacock & Jhumka Bridal Feet Mehndi",
    category: "Bridal Feet Mehndi",
    imgClassName: "object-center scale-[1.03]",
  },
  {
    id: "feet-floral-peacock",
    src: "/img/WhatsApp Image 2026-12-13 at 5.55.01 PM.jpeg",
    alt: "Floral and peacock bridal feet mehndi design in Mathura",
    caption: "Floral & Peacock Bridal Feet Mehndi",
    category: "Bridal Feet Mehndi",
    imgClassName: "object-center scale-[1.03]",
  },
];

const bridalVideos = [
  {
    id: "live-bridal-feedback",
    src: "/videos/WhatsApp Video 2026-12-13 at 5.50.48 PM.mp4",
    poster: "/img/WhatsApp Image 2026-12-13 at 5.50.33 PM.jpeg",
    title: "Live Bridal Mehndi & Client Feedback",
    description:
      "Detailed bridal mehndi application with real client appreciation.",
  },
  {
    id: "twin-peacock-bridal",
    src: "/videos/WhatsApp Video 2026-12-13 at 5.55.00 PM.mp4",
    poster: "/img/WhatsApp Image 2026-12-13 at 5.50.31 PM (1).jpeg",
    title: "Twin Peacock Bridal Motif",
    description:
      "Traditional symmetrical peacock bridal hand mehndi work.",
  },
];

const bridalStyles = [
  {
    title: "Traditional Indian Bridal Patterns",
    description:
      "Classic wedding motifs featuring peacocks, kalash, mandap themes, palace domes, and heritage borders crafted for a rich bridal look.",
  },
  {
    title: "Floral & Mandala Details",
    description:
      "Balanced lotus petals, delicate floral trails, and neat symmetrical mandalas integrated across palms, wrists, and forearms.",
  },
  {
    title: "Bridal Hand, Forearm & Feet Coverage",
    description:
      "Coordinated bridal artistry extending across full hands and forearms along with peacock, floral, and jhumka patterns for bridal feet.",
  },
  {
    title: "Personalized Bridal Elements",
    description:
      "Customized couple portraits, bride and groom figures, names, and initials woven thoughtfully into your wedding mehndi design.",
  },
];

const bridalPackages = [
  {
    name: "Traditional Bridal Mehndi",
    description:
      "Traditional bridal mehndi designs with classic Indian wedding patterns crafted for your special wedding day.",
    included: [
      "Bridal mehndi designs for hands and arms",
      "Traditional peacock, lotus, and mandala patterns",
      "Custom design discussion before booking",
    ],
    featured: true,
    whatsappMessage: `Hi ${BUSINESS_INFO.name}, I would like to inquire about pricing and availability for the Traditional Bridal Mehndi package in Mathura.`,
  },
  {
    name: "Customized Bridal Mehndi",
    description:
      "Bespoke bridal artistry incorporating personalized portraits, initials, and meaningful wedding elements.",
    included: [
      "Detailed bridal hand and forearm coverage",
      "Custom couple portraits, names, or initials",
      "Personalized theme and motif planning",
    ],
    featured: false,
    whatsappMessage: `Hi ${BUSINESS_INFO.name}, I would like to inquire about pricing and availability for the Customized Bridal Mehndi package in Mathura.`,
  },
];

const bridalFaqs = [
  {
    question: "How can I book bridal mehndi with Ankit Mehandi Artist?",
    answer: `You can call ${BUSINESS_INFO.phoneFormatted} or message ${BUSINESS_INFO.name} on WhatsApp. Share your wedding date, preferred bridal style, and any reference ideas to check availability and discuss your design.`,
  },
  {
    question: "What bridal mehndi styles are shown in your work?",
    answer:
      "Our bridal portfolio includes full-hand and forearm bridal designs, bridal feet mehndi, traditional peacock, kalash, mandap, lotus, floral, and personalized couple portrait or monogram elements.",
  },
  {
    question: "Can I request couple portraits or initials in my bridal mehndi?",
    answer:
      "Yes. Customized bridal designs can include couple portraits, dulha-dulhan figures, names, or initials. Please share your reference ideas on WhatsApp when enquiring.",
  },
  {
    question: "How can I know bridal mehndi pricing?",
    answer: `Pricing depends on design intricacy, coverage area, and event requirements. Please contact ${BUSINESS_INFO.name} directly on WhatsApp or by phone at ${BUSINESS_INFO.phoneFormatted} for a personalized quote.`,
  },
];

export default function BridalMehndiMathuraPage() {
  const heroWhatsappHref = getWhatsAppLink(
    `Hi ${BUSINESS_INFO.name}, I would like to enquire about Bridal Mehndi services in ${BUSINESS_INFO.address.city}.`
  );

  const serviceJsonLd = buildServiceJsonLd({
    name: "Bridal Mehndi Artist in Mathura",
    serviceType: "Bridal Mehndi",
    description:
      "Bridal mehndi services in Mathura by Ankit Mehandi Artist, featuring traditional Indian motifs, lotus and floral patterns, bridal feet designs, and customized couple portrait bridal mehndi.",
    path: PAGE_PATH,
  });

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Bridal Mehndi Artist in Mathura", path: PAGE_PATH },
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
            src="/img/hero-bridal-bg.jpg"
            alt={`Bridal mehndi design by ${BUSINESS_INFO.name} in ${BUSINESS_INFO.address.city}`}
            fill
            priority
            sizes="100vw"
            className="object-cover object-center opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#160707]/75 via-[var(--color-maroon-dark)]/75 to-[#160707]/90" />
        </div>

        <div className="container relative z-10 mx-auto px-6 lg:px-12 text-center max-w-4xl">
          <div className="inline-flex items-center gap-2 mb-6 px-5 py-2 rounded-full border border-[var(--color-gold)]/50 glass-dark text-[var(--color-gold-light)] text-xs tracking-[0.22em] uppercase font-semibold">
            <MapPin size={14} className="text-[var(--color-gold)] shrink-0" />
            <span>
              {BUSINESS_INFO.address.street}, {BUSINESS_INFO.address.city}
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-playfair font-bold text-white mb-6 leading-[1.15] text-shadow-luxury">
            Bridal Mehndi Artist in{" "}
            <span className="text-gold-gradient italic font-normal">
              {BUSINESS_INFO.address.city}
            </span>
          </h1>

          <p className="text-base sm:text-lg md:text-xl text-white/90 font-light leading-relaxed max-w-2xl mx-auto mb-10">
            Celebrate your wedding day with intricate traditional, floral, and
            customized bridal mehndi designs crafted by {BUSINESS_INFO.name} in{" "}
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
              href="#bridal-gallery"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-black/35 border border-[var(--color-gold)]/45 text-white font-medium hover:bg-white/15 transition-all w-full sm:w-auto min-h-[50px]"
            >
              <span>View Bridal Designs</span>
            </a>
          </div>
        </div>
      </section>

      {/* About Bridal Mehndi */}
      <section className="py-20 md:py-24 bg-[var(--color-cream)] henna-pattern-bg">
        <div className="container mx-auto px-6 lg:px-12 max-w-5xl">
          <div className="bg-white/95 rounded-3xl p-8 sm:p-10 md:p-12 border border-[var(--color-gold)]/35 shadow-[var(--shadow-luxury)]">
            <div className="flex items-center gap-3 mb-4">
              <span className="w-10 h-[1px] bg-[var(--color-gold)]" />
              <span className="text-[var(--color-maroon)] font-semibold tracking-[0.2em] uppercase text-xs">
                Bridal Artistry
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-playfair font-bold text-gray-900 mb-6 leading-[1.2]">
              Beautiful Bridal Mehndi Designs for Your Wedding
            </h2>
            <div className="space-y-4 text-gray-700 text-base sm:text-lg font-light leading-relaxed">
              <p>
                Every bride looks forward to wedding mehndi that feels balanced,
                detailed, and personal. At {BUSINESS_INFO.name}, each bridal
                design is thoughtfully planned around your ceremony style,
                covering full hands and forearms as well as matching bridal
                patterns for the feet.
              </p>
              <p>
                Whether you prefer timeless Indian motifs such as peacocks,
                kalash, and palace domes or want customized couple portraits,
                names, and initials woven into the artwork, every detail is
                drawn with steady cone control and neat finishing.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Bridal Design Styles */}
      <section className="py-20 md:py-24 bg-white">
        <div className="container mx-auto px-6 lg:px-12 max-w-6xl">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <div className="flex items-center justify-center gap-3 mb-4">
              <span className="w-12 h-[1px] bg-gradient-to-r from-transparent to-[var(--color-gold)]" />
              <Sparkles size={14} className="text-[var(--color-gold)]" />
              <span className="text-[var(--color-maroon)] font-semibold tracking-[0.22em] uppercase text-xs">
                Design Specialties
              </span>
              <Sparkles size={14} className="text-[var(--color-gold)]" />
              <span className="w-12 h-[1px] bg-gradient-to-l from-transparent to-[var(--color-gold)]" />
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-playfair font-bold text-gray-900 mb-4 leading-[1.15]">
              Traditional Bridal Mehndi{" "}
              <span className="text-gold-metallic italic pr-1">Patterns</span>
            </h2>
            <p className="text-gray-600 text-base sm:text-lg font-light leading-relaxed">
              Explore the bridal design styles crafted by {BUSINESS_INFO.name}{" "}
              in {BUSINESS_INFO.address.city}, tailored to match your wedding
              attire and preferences.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {bridalStyles.map((style, idx) => (
              <div
                key={style.title}
                className="rounded-3xl p-7 sm:p-8 bg-gradient-to-b from-[#FFFDF9] to-[var(--color-cream)] border border-[var(--color-gold)]/30 shadow-sm"
              >
                <span className="inline-block text-xs uppercase tracking-[0.2em] text-[var(--color-maroon)] font-semibold mb-2">
                  0{idx + 1} · Bridal Style
                </span>
                <h3 className="text-xl sm:text-2xl font-playfair font-bold text-gray-900 mb-3">
                  {style.title}
                </h3>
                <p className="text-gray-600 text-sm sm:text-base font-light leading-relaxed">
                  {style.description}
                </p>
                {style.title === "Personalized Bridal Elements" && (
                  <p className="mt-4 text-sm">
                    <Link
                      href="/customized-mehndi-mathura"
                      className="text-[var(--color-maroon)] font-medium underline underline-offset-4 hover:text-[var(--color-gold-dark)]"
                    >
                      Explore Customized &amp; Couple Portrait Mehndi in Mathura →
                    </Link>
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bridal Mehndi Gallery */}
      <section
        id="bridal-gallery"
        className="py-20 md:py-24 bg-[var(--color-cream)] henna-pattern-bg"
      >
        <div className="container mx-auto px-6 lg:px-12 max-w-6xl">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="block text-[var(--color-maroon)] font-semibold tracking-[0.24em] uppercase text-xs mb-3">
              Real Bridal Portfolio
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-playfair font-bold text-gray-900 mb-4 leading-[1.15]">
              Explore Our Bridal Mehndi{" "}
              <span className="text-gold-metallic italic pr-1">Work</span>
            </h2>
            <p className="text-gray-600 text-base sm:text-lg font-light leading-relaxed">
              Browse real bridal hand, forearm, traditional motif, and bridal
              feet mehndi photographs created by {BUSINESS_INFO.name}.
            </p>
          </div>

          <BridalShowcaseGrid photos={bridalPhotos} />

          {/* Real Bridal Videos */}
          <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-8">
            {bridalVideos.map((video) => (
              <div
                key={video.id}
                className="rounded-3xl overflow-hidden bg-[#1a0707] border border-[var(--color-gold)]/40 shadow-lg flex flex-col"
              >
                <div className="w-full bg-black flex items-center justify-center">
                  <video
                    src={video.src}
                    poster={video.poster}
                    controls
                    playsInline
                    preload="none"
                    className="aspect-[9/16] h-[420px] max-w-full mx-auto object-contain"
                    aria-label={video.title}
                  />
                </div>
                <div className="p-6 text-white">
                  <h3 className="font-playfair font-bold text-lg sm:text-xl mb-1.5">
                    {video.title}
                  </h3>
                  <p className="text-white/75 text-sm font-light">
                    {video.description}
                  </p>
                </div>
              </div>
            ))}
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

      {/* Bridal Packages (No Prices Shown) */}
      <section className="py-20 md:py-24 bg-white">
        <div className="container mx-auto px-6 lg:px-12 max-w-5xl">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="block text-[var(--color-maroon)] font-semibold tracking-[0.24em] uppercase text-xs mb-3">
              Bridal Options
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-playfair font-bold text-gray-900 mb-4 leading-[1.15]">
              Bridal Mehndi{" "}
              <span className="text-gold-metallic italic pr-1">Packages</span>
            </h2>
            <p className="text-gray-600 text-base sm:text-lg font-light leading-relaxed">
              Choose between traditional and customized bridal mehndi packages.
              Contact {BUSINESS_INFO.name} for personalized pricing based on your
              design intricacy and coverage area.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
            {bridalPackages.map((pkg) => (
              <div
                key={pkg.name}
                className={`rounded-3xl p-8 flex flex-col justify-between ${
                  pkg.featured
                    ? "bg-gradient-to-b from-[var(--color-maroon-dark)] via-[var(--color-maroon)] to-[#3b0a0a] text-white border-2 border-[var(--color-gold)] shadow-[var(--shadow-luxury-hover)]"
                    : "bg-gradient-to-b from-white to-[#FFFBF5] text-gray-900 border border-[var(--color-gold)]/35 shadow-[var(--shadow-luxury)]"
                }`}
              >
                <div>
                  <h3
                    className={`text-2xl sm:text-3xl font-playfair font-bold mb-3 ${
                      pkg.featured ? "text-white" : "text-gray-900"
                    }`}
                  >
                    {pkg.name}
                  </h3>
                  <p
                    className={`text-sm sm:text-base font-light leading-relaxed mb-6 ${
                      pkg.featured ? "text-white/85" : "text-gray-600"
                    }`}
                  >
                    {pkg.description}
                  </p>

                  <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-[var(--color-gold)]/50 to-transparent mb-6" />

                  <ul className="space-y-3 mb-8">
                    {pkg.included.map((item) => (
                      <li
                        key={item}
                        className={`flex items-start gap-3 text-sm sm:text-base font-light ${
                          pkg.featured ? "text-white/90" : "text-gray-700"
                        }`}
                      >
                        <span
                          className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${
                            pkg.featured
                              ? "bg-[var(--color-gold)]/20 border border-[var(--color-gold)]/60"
                              : "bg-[var(--color-cream)] border border-[var(--color-gold)]/40"
                          }`}
                        >
                          <Check
                            size={13}
                            className={
                              pkg.featured
                                ? "text-[var(--color-gold-light)]"
                                : "text-[var(--color-maroon)]"
                            }
                          />
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href={getWhatsAppLink(pkg.whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center justify-center gap-2 w-full py-4 px-6 rounded-full font-semibold transition-all min-h-[48px] ${
                    pkg.featured
                      ? "bg-gradient-to-r from-[var(--color-gold-light)] via-[var(--color-gold)] to-[#C89F2B] text-[var(--color-maroon-dark)] font-bold hover:brightness-105"
                      : "bg-[var(--color-cream)] text-[var(--color-maroon)] border border-[var(--color-gold)]/60 hover:bg-[var(--color-maroon)] hover:text-white"
                  }`}
                >
                  <WhatsAppIcon size={18} />
                  <span>Contact for Pricing</span>
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Booking Information */}
      <section className="py-20 md:py-24 bg-[var(--color-cream)] henna-pattern-bg">
        <div className="container mx-auto px-6 lg:px-12 max-w-5xl">
          <div className="bg-white rounded-3xl p-8 sm:p-10 md:p-12 border border-[var(--color-gold)]/35 shadow-[var(--shadow-luxury)]">
            <h2 className="text-3xl sm:text-4xl font-playfair font-bold text-gray-900 mb-6">
              How to Enquire About Bridal Mehndi
            </h2>
            <p className="text-gray-700 text-base sm:text-lg font-light leading-relaxed mb-6">
              To enquire about bridal mehndi availability with{" "}
              {BUSINESS_INFO.name}, reach out directly by phone at{" "}
              <a
                href={TEL_LINK}
                className="text-[var(--color-maroon)] font-semibold hover:underline"
              >
                {BUSINESS_INFO.phoneFormatted}
              </a>{" "}
              or send a message on WhatsApp. Share your wedding date, occasion
              details, and any preferred design references so we can discuss
              your requirements and provide a tailored quote.
            </p>
            <p className="text-gray-600 text-sm sm:text-base font-light leading-relaxed">
              Studio location: {BUSINESS_INFO.address.full}. You can also{" "}
              <Link
                href="/contact"
                className="text-[var(--color-maroon)] font-medium underline underline-offset-4 hover:text-[var(--color-gold-dark)]"
              >
                view the Contact &amp; Google Maps page
              </Link>{" "}
              for directions.
            </p>
          </div>
        </div>
      </section>

      {/* Bridal FAQs (SSR Visible) */}
      <section className="py-20 md:py-24 bg-white">
        <div className="container mx-auto px-6 lg:px-12 max-w-4xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-playfair font-bold text-gray-900 mb-4">
              Bridal Mehndi Booking FAQs
            </h2>
            <p className="text-gray-600 text-base sm:text-lg font-light">
              Quick answers about bridal mehndi design options and enquiries.
            </p>
          </div>

          <div className="space-y-4">
            {bridalFaqs.map((faq) => (
              <div
                key={faq.question}
                className="rounded-2xl p-6 sm:p-7 bg-[var(--color-cream)] border border-[var(--color-gold)]/35"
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
              Read all Mehndi Booking FAQs →
            </Link>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 md:py-24 bg-gradient-to-b from-[var(--color-maroon-dark)] via-[var(--color-maroon)] to-[#2f0808] text-white text-center">
        <div className="container mx-auto px-6 lg:px-12 max-w-3xl">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-playfair font-bold text-white mb-5 leading-[1.15]">
            Book Your Bridal Mehndi Enquiry in{" "}
            <span className="text-gold-gradient italic font-normal">
              {BUSINESS_INFO.address.city}
            </span>
          </h2>
          <p className="text-white/85 text-base sm:text-lg font-light leading-relaxed mb-9">
            Speak directly with {BUSINESS_INFO.name} in{" "}
            {BUSINESS_INFO.address.street}, {BUSINESS_INFO.address.city} to
            discuss your bridal mehndi design and check slot availability.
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
            <Link href="/" className="hover:text-[var(--color-gold-light)] underline underline-offset-4">
              Home
            </Link>
            <Link href="/gallery" className="hover:text-[var(--color-gold-light)] underline underline-offset-4">
              Design Gallery
            </Link>
            <Link href="/faq" className="hover:text-[var(--color-gold-light)] underline underline-offset-4">
              Booking FAQs
            </Link>
            <Link href="/contact" className="hover:text-[var(--color-gold-light)] underline underline-offset-4">
              Contact &amp; Map
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
