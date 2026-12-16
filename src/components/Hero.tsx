"use client";

import { motion } from "framer-motion";
import { ChevronRight, MapPin, Sparkles } from "lucide-react";
import Image from "next/image";
import { BUSINESS_INFO, WHATSAPP_LINK } from "@/data/business";
import WhatsAppIcon from "@/components/WhatsAppIcon";

const HERO_IMAGE = "/img/hero-bridal-bg.jpg";

const highlights = [
  "Bridal Mehndi",
  "Traditional & Custom Designs",
  "Engagement & Occasions",
  `${BUSINESS_INFO.address.city}, ${BUSINESS_INFO.address.state}`,
];

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-[100dvh] flex flex-col pt-24 md:pt-32 overflow-hidden"
      aria-label={`Welcome to ${BUSINESS_INFO.name}`}
    >
      {/* Background Image with Dark Luxury Overlay */}
      <div className="absolute inset-0 z-0">
        <motion.div
          initial={{ scale: 1.06 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.3, ease: "easeOut" }}
          className="relative w-full h-full"
        >
          <Image
            src={HERO_IMAGE}
            alt={`Intricate bridal mehndi design by ${BUSINESS_INFO.name} in ${BUSINESS_INFO.address.city}`}
            fill
            priority
            className="object-cover object-[68%_center] md:object-center"
            quality={90}
            sizes="100vw"
          />
        </motion.div>
        {/* Multi-layer dark maroon/charcoal gradient for crisp contrast without hiding the bridal detail */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#160707]/65 via-[var(--color-maroon-dark)]/40 to-[#140505]/80" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(15,4,4,0.35)_0%,rgba(15,4,4,0.6)_100%)]" />
      </div>

      {/* Subtle Royal Inner Frame with Ornamental Corner Accents on Larger Screens */}
      <div className="hidden md:block absolute inset-x-8 top-32 bottom-8 border border-[var(--color-gold)]/25 rounded-3xl pointer-events-none z-10">
        <span className="absolute -top-1 -left-1 w-3 h-3 border-t-2 border-l-2 border-[var(--color-gold)]/70 rounded-tl-md" />
        <span className="absolute -top-1 -right-1 w-3 h-3 border-t-2 border-r-2 border-[var(--color-gold)]/70 rounded-tr-md" />
        <span className="absolute -bottom-1 -left-1 w-3 h-3 border-b-2 border-l-2 border-[var(--color-gold)]/70 rounded-bl-md" />
        <span className="absolute -bottom-1 -right-1 w-3 h-3 border-b-2 border-r-2 border-[var(--color-gold)]/70 rounded-br-md" />
      </div>

      {/* Soft bottom transition into cream About section */}
      <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#140505]/70 to-transparent pointer-events-none z-[5]" />

      <div className="container relative z-10 mx-auto px-6 text-center my-auto pt-12 md:pt-6 pb-20 md:pb-24">
        {/* Location Badge */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.1 }}
          className="inline-flex items-center gap-2.5 mb-7 px-5 py-2.5 rounded-full border border-[var(--color-gold)]/50 glass-dark text-[var(--color-gold-light)] text-xs md:text-sm tracking-[0.22em] uppercase font-semibold shadow-[0_8px_25px_rgba(0,0,0,0.35)]"
        >
          <MapPin size={14} className="text-[var(--color-gold)] shrink-0" />
          <span>
            {BUSINESS_INFO.address.city}, {BUSINESS_INFO.address.state}
          </span>
          <Sparkles size={13} className="text-[var(--color-gold)] shrink-0" />
        </motion.div>

        {/* Main Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold font-playfair text-white mb-6 text-shadow-luxury leading-[1.12] max-w-5xl mx-auto"
        >
          <span className="block">Beautiful Mehndi Designs</span>
          <span className="block text-gold-gradient italic mt-2 md:mt-3 font-normal pb-1">
            for Your Special Moments
          </span>
        </motion.h1>

        {/* Ornamental Divider */}
        <motion.div
          initial={{ opacity: 0, scaleX: 0.6 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="flex items-center justify-center gap-3 mb-6"
        >
          <span className="w-12 sm:w-20 h-[1px] bg-gradient-to-r from-transparent to-[var(--color-gold)]" />
          <span className="w-2 h-2 rotate-45 bg-[var(--color-gold)]" />
          <span className="w-12 sm:w-20 h-[1px] bg-gradient-to-l from-transparent to-[var(--color-gold)]" />
        </motion.div>

        {/* Supporting Copy */}
        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.35 }}
          className="max-w-2xl mx-auto text-base sm:text-lg md:text-xl text-white/90 mb-10 font-light drop-shadow-md leading-relaxed"
        >
          Celebrate your special occasions with beautiful bridal, traditional
          and customized mehndi designs by{" "}
          <span className="text-[var(--color-gold-light)] font-medium">
            {BUSINESS_INFO.name}
          </span>{" "}
          in {BUSINESS_INFO.address.city}.
        </motion.p>

        {/* Primary & Secondary CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6"
        >
          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            data-track="book-hero"
            className="group relative px-8 py-4 sm:px-10 sm:py-4 bg-gradient-to-r from-[var(--color-gold-light)] via-[var(--color-gold)] to-[#C89F2B] text-[var(--color-maroon-dark)] text-base sm:text-lg font-bold rounded-full overflow-hidden shadow-[0_12px_35px_rgba(212,175,55,0.4)] transition-all duration-300 hover:shadow-[0_16px_45px_rgba(212,175,55,0.6)] hover:scale-[1.03] active:scale-[0.98] w-full sm:w-auto text-center"
            aria-label={`Book your appointment with ${BUSINESS_INFO.name} on WhatsApp`}
          >
            <span className="absolute inset-0 w-full h-full bg-white/30 transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out" />
            <span className="flex items-center justify-center gap-2.5 relative z-10">
              <WhatsAppIcon size={19} />
              Book Your Appointment
              <ChevronRight
                size={20}
                className="group-hover:translate-x-1 transition-transform"
              />
            </span>
          </a>

          <a
            href="#gallery"
            className="px-8 py-4 sm:px-10 sm:py-4 bg-black/35 backdrop-blur-md border border-[var(--color-gold)]/45 text-white text-base sm:text-lg font-medium rounded-full hover:bg-white/15 hover:border-[var(--color-gold-light)] transition-all duration-300 shadow-lg hover:scale-[1.02] active:scale-[0.98] w-full sm:w-auto text-center"
          >
            Explore Our Designs
          </a>
        </motion.div>

        {/* Service Highlights Strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.65 }}
          className="mt-12 md:mt-14 w-full max-w-4xl mx-auto"
        >
          <div className="relative glass-dark border border-[var(--color-gold)]/40 rounded-2xl py-4 px-5 md:px-8 flex flex-wrap justify-center md:justify-between items-center gap-3 md:gap-4 text-white/95 text-xs sm:text-sm md:text-base font-medium shadow-[0_18px_45px_rgba(0,0,0,0.45)] overflow-hidden">
            <div className="absolute top-0 inset-x-10 h-[1px] bg-gradient-to-r from-transparent via-[var(--color-gold-light)]/75 to-transparent" />
            {highlights.map((item, idx) => (
              <div key={item} className="flex items-center gap-3">
                {idx > 0 && (
                  <span className="hidden md:inline-block w-px h-5 bg-[var(--color-gold)]/30 mr-1" />
                )}
                <span className="w-1.5 h-1.5 rotate-45 bg-[var(--color-gold)] shrink-0 shadow-[0_0_8px_rgba(212,175,55,0.8)]" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Subtle Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.1 }}
        className="hidden md:flex flex-col items-center absolute bottom-4 left-1/2 -translate-x-1/2 z-10 pointer-events-none"
      >
        <span className="text-[10px] uppercase tracking-[0.3em] text-[var(--color-gold-light)]/80 mb-2">
          Scroll
        </span>
        <div className="w-px h-8 bg-white/20 overflow-hidden relative">
          <motion.div
            animate={{ y: [-32, 32] }}
            transition={{ repeat: Infinity, duration: 1.8, ease: "linear" }}
            className="w-full h-1/2 bg-[var(--color-gold)]"
          />
        </div>
      </motion.div>
    </section>
  );
}
