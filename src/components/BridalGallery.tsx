"use client";

import { useCallback, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import Link from "next/link";
import { X, ChevronLeft, ChevronRight, ZoomIn } from "lucide-react";
import { BUSINESS_INFO } from "@/data/business";
import { useLightboxAccessibility } from "@/components/useLightboxAccessibility";

type GalleryCategory =
  | "Bridal Mehndi"
  | "Traditional Designs"
  | "Portrait & Custom"
  | "Feet Mehndi"
  | "Artist & Client";

interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  category: GalleryCategory;
  imgClassName?: string;
}

const galleryData: GalleryItem[] = [
  {
    id: "bridal-lotus-hand",
    src: "/img/WhatsApp Image 2026-12-13 at 5.48.27 PM.jpeg",
    alt: "Intricate Lotus & Floral Bridal Mehndi Design",
    category: "Bridal Mehndi",
    imgClassName: "object-center",
  },
  {
    id: "bridal-portrait-showcase",
    src: "/img/WhatsApp Image 2026-12-13 at 5.50.33 PM.jpeg",
    alt: "Full Hand Bridal Mehndi Showcase",
    category: "Bridal Mehndi",
    imgClassName: "object-[center_35%]",
  },
  {
    id: "traditional-palace-peacock",
    src: "/img/WhatsApp Image 2026-12-13 at 5.48.46 PM.jpeg",
    alt: "Palace Domes & Peacock Traditional Mehndi",
    category: "Traditional Designs",
    imgClassName: "object-center",
  },
  {
    id: "traditional-kalash-mandap",
    src: "/img/WhatsApp Image 2026-12-13 at 5.50.31 PM (1).jpeg",
    alt: "Peacock, Kalash & Mandap Traditional Mehndi",
    category: "Traditional Designs",
    imgClassName: "object-center scale-[1.04]",
  },
  {
    id: "portrait-couple-full",
    src: "/img/WhatsApp Image 2026-12-13 at 5.50.31 PM.jpeg",
    alt: "Bride & Groom Portrait Bridal Mehndi",
    category: "Portrait & Custom",
    imgClassName: "object-center",
  },
  {
    id: "portrait-custom-names",
    src: "/img/WhatsApp Image 2026-12-13 at 5.50.32 PM.jpeg",
    alt: "Personalized Name & Monogram Bridal Mehndi",
    category: "Portrait & Custom",
    imgClassName: "object-center",
  },
  {
    id: "portrait-couple-palm",
    src: "/img/WhatsApp Image 2026-12-13 at 5.53.57 PM.jpeg",
    alt: "Couple Portrait Palm Mehndi Design",
    category: "Portrait & Custom",
    imgClassName: "object-center",
  },
  {
    id: "feet-peacock-jhumka",
    src: "/img/WhatsApp Image 2026-12-13 at 5.50.29 PM.jpeg",
    alt: "Peacock & Jhumka Bridal Feet Mehndi",
    category: "Feet Mehndi",
    imgClassName: "object-center scale-[1.04]",
  },
  {
    id: "feet-floral-peacock",
    src: "/img/WhatsApp Image 2026-12-13 at 5.55.01 PM.jpeg",
    alt: "Floral & Peacock Bridal Feet Mehndi",
    category: "Feet Mehndi",
    imgClassName: "object-center scale-[1.03]",
  },
  {
    id: "artist-haldi-client",
    src: "/img/WhatsApp Image 2026-12-13 at 5.52.13 PM.jpeg",
    alt: `${BUSINESS_INFO.name} with Client at Haldi Ceremony`,
    category: "Artist & Client",
    imgClassName: "object-top",
  },
];

const categories = [
  "All Designs",
  "Bridal Mehndi",
  "Traditional Designs",
  "Portrait & Custom",
  "Feet Mehndi",
  "Artist & Client",
] as const;

type FilterCategory = (typeof categories)[number];

const emptySubscribe = () => () => {};

function getTabId(category: FilterCategory): string {
  return `gallery-tab-${category.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
}

export default function BridalGallery() {
  const [activeCategory, setActiveCategory] =
    useState<FilterCategory>("All Designs");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [visibleCount, setVisibleCount] = useState(8);
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  const filteredImages =
    activeCategory === "All Designs"
      ? galleryData
      : galleryData.filter((img) => img.category === activeCategory);

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

  const handlePrev = useCallback(() => {
    setLightboxIndex((prev) =>
      prev !== null
        ? (prev - 1 + filteredImages.length) % filteredImages.length
        : null
    );
  }, [filteredImages.length]);

  const handleNext = useCallback(() => {
    setLightboxIndex((prev) =>
      prev !== null ? (prev + 1) % filteredImages.length : null
    );
  }, [filteredImages.length]);

  const { dialogRef, closeButtonRef, rememberTrigger } =
    useLightboxAccessibility({
      isOpen: lightboxIndex !== null,
      onClose: closeLightbox,
      onPrev: handlePrev,
      onNext: handleNext,
    });

  const openLightbox = (index: number, trigger: HTMLButtonElement) => {
    rememberTrigger(trigger);
    setLightboxIndex(index);
  };

  const showPrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    handlePrev();
  };

  const showNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    handleNext();
  };

  return (
    <section
      id="gallery"
      className="pt-24 pb-20 px-6 bg-[var(--color-cream)] henna-pattern-bg relative z-10 min-h-screen"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-14 md:mb-16">
          <div className="flex items-center gap-3 mb-4">
            <span className="w-12 h-[1px] bg-gradient-to-r from-transparent to-[var(--color-gold)]"></span>
            <span className="w-1.5 h-1.5 rotate-45 bg-[var(--color-gold)]"></span>
            <span className="text-[var(--color-maroon)] tracking-[0.25em] uppercase text-xs sm:text-sm font-semibold">
              Portfolio
            </span>
            <span className="w-1.5 h-1.5 rotate-45 bg-[var(--color-gold)]"></span>
            <span className="w-12 h-[1px] bg-gradient-to-l from-transparent to-[var(--color-gold)]"></span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-playfair text-gray-900 font-bold mb-8 leading-[1.15]">
            Explore Our{" "}
            <span className="text-gold-metallic italic pr-1">
              Mehndi Designs
            </span>
          </h2>

          {/* Filters */}
          <div
            className="flex flex-wrap justify-center gap-2.5 sm:gap-3.5"
            role="tablist"
            aria-label="Filter mehndi designs by category"
          >
            {categories.map((cat) => (
              <button
                key={cat}
                id={getTabId(cat)}
                type="button"
                role="tab"
                aria-selected={activeCategory === cat}
                aria-controls="gallery-tabpanel"
                onClick={() => {
                  setActiveCategory(cat);
                  setVisibleCount(8);
                  setLightboxIndex(null);
                }}
                className={`text-[11px] sm:text-xs uppercase tracking-[0.14em] px-4 sm:px-5 py-2.5 rounded-full border transition-all duration-300 motion-reduce:transition-none font-semibold cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-maroon)] focus-visible:ring-offset-2 ${
                  activeCategory === cat
                    ? "bg-gradient-to-r from-[var(--color-maroon-dark)] via-[var(--color-maroon)] to-[var(--color-maroon-dark)] text-[var(--color-gold-light)] border-[var(--color-gold)]/70 shadow-[0_6px_18px_rgba(123,30,30,0.28)]"
                    : "bg-white/90 text-gray-700 border-[var(--color-gold)]/30 hover:border-[var(--color-maroon)]/50 hover:text-[var(--color-maroon)] hover:bg-white shadow-xs"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Gallery Grid */}
        <div
          id="gallery-tabpanel"
          role="tabpanel"
          aria-labelledby={getTabId(activeCategory)}
          className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-5 md:gap-8"
        >
          {filteredImages.slice(0, visibleCount).map((img, index) => (
            <div key={img.id} className="flex justify-center">
              <button
                type="button"
                onClick={(e) => openLightbox(index, e.currentTarget)}
                className="relative group cursor-pointer w-full max-w-sm aspect-[3/4] text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-gold)] focus-visible:ring-offset-2 rounded-2xl md:rounded-t-full md:rounded-b-xl"
                aria-label={`View larger image: ${img.alt}`}
              >
                {/* Gold border hover effect */}
                <span
                  aria-hidden="true"
                  className="block absolute -inset-2 md:-inset-3 border border-[var(--color-gold)]/0 rounded-2xl md:rounded-t-full md:rounded-b-xl z-0 transition-all duration-500 motion-reduce:transition-none md:group-hover:border-[var(--color-gold)]/60 md:group-hover:-inset-3.5"
                />

                {/* Image Container */}
                <span className="block relative overflow-hidden w-full h-full rounded-2xl md:rounded-t-full md:rounded-b-lg shadow-lg group-hover:shadow-[var(--shadow-luxury-hover)] z-10 bg-white transition-shadow duration-500 motion-reduce:transition-none">
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 25vw"
                    className={`object-cover ${
                      img.imgClassName ?? "object-center"
                    } transition-transform duration-[1200ms] motion-reduce:transition-none ease-out group-hover:scale-105 motion-reduce:group-hover:scale-100`}
                  />

                  {/* Zoom indicator badge on hover */}
                  <span
                    aria-hidden="true"
                    className="hidden md:flex absolute top-4 right-4 z-20 w-9 h-9 rounded-full glass-dark border border-[var(--color-gold)]/45 items-center justify-center text-[var(--color-gold-light)] opacity-0 group-hover:opacity-100 scale-90 group-hover:scale-100 motion-reduce:scale-100 transition-all duration-300 motion-reduce:transition-none pointer-events-none"
                  >
                    <ZoomIn size={16} />
                  </span>

                  {/* Dark gradient overlay & Title */}
                  <span className="absolute inset-x-0 bottom-0 h-[55%] md:h-full md:inset-0 bg-gradient-to-t from-[var(--color-maroon-dark)]/90 via-[var(--color-maroon-dark)]/35 md:via-[var(--color-maroon)]/15 to-transparent opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-500 motion-reduce:transition-none flex flex-col items-center justify-end pb-3 md:pb-8 pointer-events-none">
                    <span className="text-[var(--color-gold)] tracking-widest uppercase text-[8px] md:text-[10px] font-bold mb-1">
                      {img.category}
                    </span>
                    <span className="text-white tracking-[0.04em] md:tracking-[0.08em] uppercase text-[9px] md:text-xs font-light border-b border-white/30 pb-1 text-center px-2 md:px-4 mx-1 md:mx-3 line-clamp-2 leading-snug">
                      {img.alt}
                    </span>
                  </span>
                </span>
              </button>
            </div>
          ))}
        </div>

        {/* View More Button & Full Gallery Link */}
        <div className="mt-14 flex flex-wrap items-center justify-center gap-4">
          {visibleCount < filteredImages.length && (
            <button
              type="button"
              onClick={() => setVisibleCount((prev) => prev + 8)}
              className="px-10 py-3.5 border border-[var(--color-maroon)] text-[var(--color-maroon)] uppercase tracking-widest text-xs md:text-sm font-semibold hover:bg-[var(--color-maroon)] hover:text-white transition-colors duration-300 shadow-sm hover:shadow-md rounded-full cursor-pointer"
            >
              View More Designs
            </button>
          )}
          <Link
            href="/gallery"
            className="px-10 py-3.5 bg-[var(--color-maroon)] text-white uppercase tracking-widest text-xs md:text-sm font-semibold hover:bg-[var(--color-maroon-dark)] transition-colors duration-300 shadow-sm hover:shadow-md rounded-full"
          >
            View Complete Gallery →
          </Link>
        </div>
      </div>

      {/* Lightbox rendered in Portal */}
      {mounted &&
        createPortal(
          lightboxIndex !== null && filteredImages[lightboxIndex] ? (
            <div
              ref={dialogRef}
              onClick={closeLightbox}
              className="fixed inset-0 h-[100dvh] w-[100dvw] z-[999999] flex items-center justify-center bg-black/95 backdrop-blur-md p-4 md:p-8"
              role="dialog"
              aria-modal="true"
              aria-label={`Image ${lightboxIndex + 1} of ${filteredImages.length}: ${filteredImages[lightboxIndex].alt}`}
            >
              <div
                className="relative w-full max-w-5xl h-[78vh] md:h-[88vh] z-10"
                onClick={(e) => e.stopPropagation()}
              >
                <Image
                  src={filteredImages[lightboxIndex].src}
                  alt={filteredImages[lightboxIndex].alt}
                  fill
                  className="object-contain"
                  sizes="100vw"
                  quality={90}
                  priority
                />
              </div>

              <div className="absolute bottom-5 left-1/2 -translate-x-1/2 text-center z-20 pointer-events-none px-4">
                <p className="text-white/90 text-xs sm:text-sm font-playfair mb-1">
                  {filteredImages[lightboxIndex].alt}
                </p>
                <p className="text-white/60 text-xs tracking-[0.2em] uppercase font-light">
                  {lightboxIndex + 1} / {filteredImages.length}
                </p>
              </div>

              {/* Close, Previous, Next Buttons */}
              <button
                ref={closeButtonRef}
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  closeLightbox();
                }}
                className="absolute top-4 right-4 md:top-6 md:right-6 text-white hover:text-[var(--color-gold)] z-[9999999] w-12 h-12 bg-black/60 hover:bg-black/80 rounded-full transition-all cursor-pointer pointer-events-auto flex items-center justify-center shadow-lg border border-white/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-gold)] focus-visible:ring-offset-2 focus-visible:ring-offset-black"
                aria-label="Close Lightbox"
              >
                <X size={24} strokeWidth={2} className="pointer-events-none" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={showPrev}
                className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 text-white hover:text-[var(--color-gold)] z-[9999999] w-12 h-12 md:w-14 md:h-14 bg-black/60 hover:bg-black/80 rounded-full transition-all cursor-pointer pointer-events-auto flex items-center justify-center shadow-lg border border-white/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-gold)] focus-visible:ring-offset-2 focus-visible:ring-offset-black"
                aria-label="Previous Image"
              >
                <ChevronLeft
                  size={34}
                  strokeWidth={2}
                  className="pointer-events-none"
                  aria-hidden="true"
                />
              </button>

              <button
                type="button"
                onClick={showNext}
                className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 text-white hover:text-[var(--color-gold)] z-[9999999] w-12 h-12 md:w-14 md:h-14 bg-black/60 hover:bg-black/80 rounded-full transition-all cursor-pointer pointer-events-auto flex items-center justify-center shadow-lg border border-white/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-gold)] focus-visible:ring-offset-2 focus-visible:ring-offset-black"
                aria-label="Next Image"
              >
                <ChevronRight
                  size={32}
                  strokeWidth={2}
                  className="pointer-events-none"
                  aria-hidden="true"
                />
              </button>
            </div>
          ) : null,
          document.body
        )}
    </section>
  );
}
