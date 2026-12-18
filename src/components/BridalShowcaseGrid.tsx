"use client";

import { useCallback, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { X, ChevronLeft, ChevronRight, ZoomIn } from "lucide-react";
import { useLightboxAccessibility } from "@/components/useLightboxAccessibility";

export interface BridalPhotoItem {
  id: string;
  src: string;
  alt: string;
  caption: string;
  category: string;
  imgClassName?: string;
}

interface BridalShowcaseGridProps {
  photos: BridalPhotoItem[];
  columnsClassName?: string;
}

const emptySubscribe = () => () => {};

export default function BridalShowcaseGrid({
  photos,
  columnsClassName = "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3",
}: BridalShowcaseGridProps) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

  const handlePrev = useCallback(() => {
    setLightboxIndex((prev) =>
      prev !== null ? (prev - 1 + photos.length) % photos.length : null
    );
  }, [photos.length]);

  const handleNext = useCallback(() => {
    setLightboxIndex((prev) =>
      prev !== null ? (prev + 1) % photos.length : null
    );
  }, [photos.length]);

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
    <>
      <div className={`grid gap-6 md:gap-8 ${columnsClassName}`}>
        {photos.map((photo, index) => (
          <figure
            key={photo.id}
            className="group relative rounded-3xl overflow-hidden bg-white border border-[var(--color-gold)]/30 shadow-[var(--shadow-luxury)] hover:shadow-[var(--shadow-luxury-hover)] transition-all duration-300 motion-reduce:transition-none flex flex-col"
          >
            <button
              type="button"
              onClick={(e) => openLightbox(index, e.currentTarget)}
              className="relative w-full aspect-[3/4] overflow-hidden bg-[#1a0a0a] cursor-pointer text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-gold)] focus-visible:ring-offset-2"
              aria-label={`View larger image: ${photo.alt}`}
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className={`object-cover ${
                  photo.imgClassName ?? "object-center"
                } transition-transform duration-700 motion-reduce:transition-none group-hover:scale-105 motion-reduce:group-hover:scale-100`}
              />
              <span
                aria-hidden="true"
                className="hidden md:flex absolute top-4 right-4 z-10 w-9 h-9 rounded-full glass-dark border border-[var(--color-gold)]/45 items-center justify-center text-[var(--color-gold-light)] opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              >
                <ZoomIn size={16} />
              </span>
            </button>
            <figcaption className="p-5 bg-gradient-to-b from-white to-[#FFFDF9] border-t border-[var(--color-gold)]/20">
              <span className="block text-[11px] uppercase tracking-[0.2em] text-[var(--color-maroon)] font-semibold mb-1">
                {photo.category}
              </span>
              <span className="block font-playfair font-bold text-gray-900 text-base sm:text-lg leading-snug">
                {photo.caption}
              </span>
            </figcaption>
          </figure>
        ))}
      </div>

      {mounted &&
        createPortal(
          lightboxIndex !== null && photos[lightboxIndex] ? (
            <div
              ref={dialogRef}
              onClick={closeLightbox}
              className="fixed inset-0 h-[100dvh] w-[100dvw] z-[999999] flex items-center justify-center bg-black/95 backdrop-blur-md p-4 md:p-8"
              role="dialog"
              aria-modal="true"
              aria-label={`Image ${lightboxIndex + 1} of ${photos.length}: ${photos[lightboxIndex].alt}`}
            >
              <div
                className="relative w-full max-w-5xl h-[78vh] md:h-[88vh] z-10"
                onClick={(e) => e.stopPropagation()}
              >
                <Image
                  src={photos[lightboxIndex].src}
                  alt={photos[lightboxIndex].alt}
                  fill
                  className="object-contain"
                  sizes="100vw"
                  quality={90}
                  priority
                />
              </div>

              <div className="absolute bottom-5 left-1/2 -translate-x-1/2 text-center z-20 pointer-events-none px-4">
                <p className="text-white/90 text-xs sm:text-sm font-playfair mb-1">
                  {photos[lightboxIndex].caption}
                </p>
                <p className="text-white/60 text-xs tracking-[0.2em] uppercase font-light">
                  {lightboxIndex + 1} / {photos.length}
                </p>
              </div>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  closeLightbox();
                }}
                className="absolute top-4 right-4 md:top-6 md:right-6 text-white hover:text-[var(--color-gold)] z-[9999999] w-12 h-12 bg-black/60 hover:bg-black/80 rounded-full transition-all cursor-pointer flex items-center justify-center shadow-lg border border-white/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-gold)] focus-visible:ring-offset-2 focus-visible:ring-offset-black"
                aria-label="Close Lightbox"
              >
                <X size={24} strokeWidth={2} aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={showPrev}
                className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 text-white hover:text-[var(--color-gold)] z-[9999999] w-12 h-12 md:w-14 md:h-14 bg-black/60 hover:bg-black/80 rounded-full transition-all cursor-pointer flex items-center justify-center shadow-lg border border-white/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-gold)] focus-visible:ring-offset-2 focus-visible:ring-offset-black"
                aria-label="Previous Image"
              >
                <ChevronLeft size={32} strokeWidth={2} aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={showNext}
                className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 text-white hover:text-[var(--color-gold)] z-[9999999] w-12 h-12 md:w-14 md:h-14 bg-black/60 hover:bg-black/80 rounded-full transition-all cursor-pointer flex items-center justify-center shadow-lg border border-white/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-gold)] focus-visible:ring-offset-2 focus-visible:ring-offset-black"
                aria-label="Next Image"
              >
                <ChevronRight size={32} strokeWidth={2} aria-hidden="true" />
              </button>
            </div>
          ) : null,
          document.body
        )}
    </>
  );
}
