"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { motion } from "framer-motion";
import { Volume2, VolumeX } from "lucide-react";
import { BUSINESS_INFO } from "@/data/business";

interface ShowcaseVideo {
  id: string;
  src: string;
  poster: string;
  title: string;
  subtitle: string;
  orientation: "portrait" | "landscape";
}

const showcaseVideos: ShowcaseVideo[] = [
  {
    id: "couple-portrait-closeup",
    src: "/videos/WhatsApp Video 2026-12-13 at 5.53.56 PM.mp4",
    poster: "/img/WhatsApp Image 2026-12-13 at 5.53.57 PM.jpeg",
    title: "Couple Portrait Mehndi",
    subtitle:
      "Beautiful bride and groom portrait mehndi designs created with fine details on the palms.",
    orientation: "landscape",
  },
  {
    id: "client-feedback-bridal",
    src: "/videos/WhatsApp Video 2026-12-13 at 5.50.48 PM.mp4",
    poster: "/img/WhatsApp Image 2026-12-13 at 5.50.33 PM.jpeg",
    title: "Live Bridal Mehndi & Client Feedback",
    subtitle: "Detailed bridal application with client appreciation",
    orientation: "portrait",
  },
  {
    id: "live-application-session",
    src: "/videos/WhatsApp Video 2026-12-13 at 5.55.19 PM.mp4",
    poster: "/img/WhatsApp Image 2026-12-13 at 5.48.27 PM.jpeg",
    title: "Live Mehndi Application Session",
    subtitle: `${BUSINESS_INFO.name} crafting intricate patterns live`,
    orientation: "landscape",
  },
  {
    id: "twin-peacock-bridal",
    src: "/videos/WhatsApp Video 2026-12-13 at 5.55.00 PM.mp4",
    poster: "/img/WhatsApp Image 2026-12-13 at 5.50.31 PM (1).jpeg",
    title: "Twin Peacock Bridal Motif",
    subtitle: "Traditional symmetrical peacock hand design",
    orientation: "portrait",
  },
];

export default function CinematicShowcase() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const rafRef = useRef<number | null>(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const [isSectionVisible, setIsSectionVisible] = useState(false);
  const [mutedIds, setMutedIds] = useState<Record<string, boolean>>({});

  // Observe when the Video Showcase section enters or leaves the viewport
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsSectionVisible(entry.isIntersecting);
      },
      { threshold: 0.25 }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  // Auto-play the active video when the section is visible; pause all others
  useEffect(() => {
    videoRefs.current.forEach((video, index) => {
      if (!video) return;

      if (isSectionVisible && index === activeIndex) {
        const videoId = showcaseVideos[index].id;
        video.muted = mutedIds[videoId] ?? true;
        const playPromise = video.play();
        if (playPromise !== undefined) {
          playPromise.catch(() => {
            // Fallback: ensure muted autoplay if browser rejected unmuted playback
            video.muted = true;
            video.play().catch(() => {});
          });
        }
      } else {
        video.pause();
      }
    });
  }, [activeIndex, isSectionVisible, mutedIds]);

  // Detect the most-centered video card while scrolling horizontally
  const handleTrackScroll = useCallback(() => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
    }

    rafRef.current = requestAnimationFrame(() => {
      const track = trackRef.current;
      if (!track) return;

      const trackCenter = track.scrollLeft + track.clientWidth / 2;
      let closestIndex = 0;
      let minDistance = Infinity;

      cardRefs.current.forEach((card, index) => {
        if (!card) return;
        const cardCenter = card.offsetLeft + card.offsetWidth / 2;
        const distance = Math.abs(cardCenter - trackCenter);
        if (distance < minDistance) {
          minDistance = distance;
          closestIndex = index;
        }
      });

      setActiveIndex((prev) => (prev === closestIndex ? prev : closestIndex));
    });
  }, []);

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  const scrollToVideo = (index: number) => {
    setActiveIndex(index);
    const card = cardRefs.current[index];
    if (card) {
      card.scrollIntoView({
        behavior: "smooth",
        inline: "center",
        block: "nearest",
      });
    }
  };

  const toggleMute = (videoId: string) => {
    setMutedIds((prev) => ({
      ...prev,
      [videoId]: !(prev[videoId] ?? true),
    }));
  };

  return (
    <section
      ref={sectionRef}
      id="videos"
      className="py-24 px-6 bg-gradient-to-b from-[#2f0808] via-[var(--color-maroon-dark)] to-[#2a0707] text-white relative overflow-hidden z-10 border-y border-[var(--color-gold)]/20"
    >
      {/* Background filigree & ambient light */}
      <div className="absolute inset-0 henna-pattern-dark pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-4xl h-full bg-[var(--color-gold)]/10 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col items-center text-center mb-10 md:mb-14"
        >
          <div className="flex items-center gap-3 mb-4">
            <span className="w-12 h-[1px] bg-gradient-to-r from-transparent to-[var(--color-gold)]" />
            <span className="w-1.5 h-1.5 rotate-45 bg-[var(--color-gold)]" />
            <h2 className="text-[var(--color-gold-light)] tracking-[0.28em] uppercase text-xs font-semibold">
              Video Showcase
            </h2>
            <span className="w-1.5 h-1.5 rotate-45 bg-[var(--color-gold)]" />
            <span className="w-12 h-[1px] bg-gradient-to-l from-transparent to-[var(--color-gold)]" />
          </div>
          <p className="text-3xl sm:text-4xl md:text-5xl font-playfair font-bold text-white mb-5">
            Watch Our{" "}
            <span className="text-gold-gradient italic font-normal">
              Mehndi Designs
            </span>
          </p>
          <p className="text-white/75 font-light text-sm md:text-base max-w-2xl text-balance leading-relaxed">
            Explore real mehndi videos by {BUSINESS_INFO.name}, showcasing
            beautiful bridal designs, detailed cone work and customized mehndi
            art.
          </p>
        </motion.div>

        {/* Mobile Swipe Hint */}
        <p className="lg:hidden text-center text-[11px] uppercase tracking-[0.22em] text-[var(--color-gold-light)]/85 mb-5">
          Swipe horizontally — videos play automatically →
        </p>

        {/* Unified Horizontal Reel Track (Swipeable on Mobile/Tablet, 4-Column Row on Desktop) */}
        <div
          ref={trackRef}
          onScroll={handleTrackScroll}
          className="relative flex overflow-x-auto snap-x snap-mandatory gap-4 sm:gap-6 pb-4 -mx-6 px-6 lg:grid lg:grid-cols-4 lg:gap-6 lg:overflow-visible lg:pb-0 lg:mx-0 lg:px-0 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
        >
          {showcaseVideos.map((video, index) => {
            const isActive = index === activeIndex;
            const isMuted = mutedIds[video.id] ?? true;

            return (
              <motion.div
                key={video.id}
                ref={(el) => {
                  cardRefs.current[index] = el;
                }}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ delay: index * 0.08, duration: 0.55 }}
                onClick={() => {
                  if (activeIndex !== index) {
                    setActiveIndex(index);
                  }
                }}
                className={`rounded-2xl overflow-hidden border bg-[#120606] shadow-2xl flex flex-col shrink-0 snap-center w-[78vw] max-w-[320px] sm:w-[46vw] lg:w-full lg:max-w-none transition-all duration-300 ${
                  isActive
                    ? "border-[var(--color-gold)]/75 shadow-[0_14px_35px_rgba(212,175,55,0.18)]"
                    : "border-[var(--color-gold)]/25 opacity-90 lg:opacity-100 hover:border-[var(--color-gold)]/55"
                }`}
              >
                <div className="relative w-full aspect-[4/5] bg-black overflow-hidden">
                  <video
                    ref={(el) => {
                      videoRefs.current[index] = el;
                    }}
                    src={video.src}
                    poster={video.poster}
                    muted={isMuted}
                    loop
                    controls
                    playsInline
                    preload="metadata"
                    onPlay={() => {
                      if (activeIndex !== index) {
                        setActiveIndex(index);
                      }
                    }}
                    className={`w-full h-full bg-black ${
                      video.orientation === "portrait"
                        ? "object-cover"
                        : "object-contain"
                    }`}
                    aria-label={video.title}
                  />

                  {/* Mute / Unmute Quick Button */}
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setActiveIndex(index);
                      toggleMute(video.id);
                    }}
                    aria-label={
                      isMuted
                        ? `Unmute ${video.title}`
                        : `Mute ${video.title}`
                    }
                    className="absolute top-3 right-3 z-20 w-9 h-9 rounded-full bg-black/65 backdrop-blur-md border border-[var(--color-gold)]/45 text-[var(--color-gold-light)] flex items-center justify-center hover:bg-[var(--color-maroon)] transition-colors cursor-pointer"
                  >
                    {isMuted ? <VolumeX size={16} /> : <Volume2 size={16} />}
                  </button>
                </div>

                <div className="p-5 border-t border-[var(--color-gold)]/15 bg-gradient-to-b from-[#1e0a0a] to-[#120606] flex-grow flex flex-col">
                  <div className="w-8 h-[2px] bg-[var(--color-gold)] mb-3" />
                  <h3 className="text-white font-playfair text-base sm:text-lg font-semibold tracking-wide leading-snug">
                    {video.title}
                  </h3>
                  <p className="text-white/65 text-xs sm:text-sm font-light mt-1.5 leading-relaxed">
                    {video.subtitle}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Horizontal Carousel Dot Indicators (Mobile & Tablet) */}
        <div
          className="flex lg:hidden items-center justify-center gap-2.5 mt-5"
          aria-label="Select video"
        >
          {showcaseVideos.map((vid, index) => (
            <button
              key={vid.id}
              type="button"
              onClick={() => scrollToVideo(index)}
              aria-label={`Play ${vid.title}`}
              className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                index === activeIndex
                  ? "w-7 bg-[var(--color-gold)]"
                  : "w-2 bg-white/30 hover:bg-white/55"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
