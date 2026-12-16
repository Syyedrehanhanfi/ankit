"use client";

import { motion } from "framer-motion";
import { Sparkles, Palette, Heart, MapPin } from "lucide-react";
import Image from "next/image";
import { BUSINESS_INFO, WHATSAPP_LINK } from "@/data/business";
import WhatsAppIcon from "@/components/WhatsAppIcon";

const ABOUT_IMAGE = "/img/WhatsApp Image 2026-12-13 at 5.52.13 PM.jpeg";

const artistHighlights = [
  {
    icon: Sparkles,
    title: "Bridal Mehndi Designs",
    subtitle: "Intricate hand & forearm bridal artistry",
  },
  {
    icon: Palette,
    title: "Traditional & Customized Patterns",
    subtitle: "Peacocks, mandalas, portraits & initials",
  },
  {
    icon: Heart,
    title: "Engagement & Special Occasion Mehndi",
    subtitle: "Tailored for weddings, Haldi & festivities",
  },
];

export default function About() {
  return (
    <section
      id="about"
      className="py-24 md:py-32 bg-[var(--color-cream)] henna-pattern-bg relative overflow-hidden"
    >
      {/* Subtle decorative ambient elements */}
      <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-white/75 to-transparent pointer-events-none" />
      <div className="absolute -right-32 -top-32 w-[28rem] h-[28rem] bg-[var(--color-maroon)] rounded-full mix-blend-multiply filter blur-3xl opacity-[0.04] pointer-events-none" />
      <div className="absolute -left-32 bottom-0 w-[22rem] h-[22rem] bg-[var(--color-gold)] rounded-full mix-blend-multiply filter blur-3xl opacity-[0.06] pointer-events-none" />

      <div className="container mx-auto px-6 lg:px-12 relative z-10">
        <div className="grid lg:grid-cols-2 gap-14 lg:gap-20 items-center">
          {/* Left: Artist Photograph in Double-Arch Luxury Frame */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative mb-6 lg:mb-0"
          >
            <div className="relative mx-auto max-w-md">
              {/* Soft warm gold glow behind arch */}
              <div className="absolute -inset-6 bg-[var(--color-gold)]/15 rounded-full blur-2xl pointer-events-none" />

              {/* Outer subtle gold accent border */}
              <div className="absolute -inset-3 rounded-t-full rounded-b-[2rem] border border-[var(--color-gold)]/55 pointer-events-none" />

              <div className="relative rounded-t-full rounded-b-3xl overflow-hidden border-[6px] border-white shadow-[0_25px_60px_rgba(90,18,18,0.18)] aspect-[3/4] bg-[#2a0a0a]">
                <Image
                  src={ABOUT_IMAGE}
                  alt={`${BUSINESS_INFO.name} with a client in ${BUSINESS_INFO.address.city}`}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-maroon-dark)]/45 via-transparent to-transparent pointer-events-none" />
              </div>

              {/* Floating Factual Studio Pill */}
              <div className="absolute -bottom-5 left-1/2 -translate-x-1/2 md:translate-x-0 md:left-auto md:-right-6 bg-white/95 backdrop-blur-md px-5 py-3.5 rounded-2xl shadow-[var(--shadow-luxury)] border border-[var(--color-gold)]/40 flex items-center gap-3 w-[88%] sm:w-auto max-w-xs z-20">
                <div className="w-10 h-10 rounded-full bg-[var(--color-maroon)] text-[var(--color-gold)] flex items-center justify-center shrink-0">
                  <MapPin size={18} />
                </div>
                <div className="min-w-0">
                  <p className="font-playfair font-bold text-gray-900 text-sm sm:text-base truncate">
                    {BUSINESS_INFO.name}
                  </p>
                  <p className="text-[11px] sm:text-xs text-[var(--color-maroon)] font-medium truncate">
                    {BUSINESS_INFO.address.street}, {BUSINESS_INFO.address.city}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Story, Highlights & WhatsApp CTA */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="mb-4 flex items-center gap-3">
              <span className="w-12 h-[1px] bg-gradient-to-r from-transparent to-[var(--color-gold)]"></span>
              <span className="w-1.5 h-1.5 rotate-45 bg-[var(--color-gold)]"></span>
              <span className="text-[var(--color-maroon)] font-semibold tracking-[0.22em] uppercase text-xs sm:text-sm">
                About The Artist
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-playfair font-bold text-gray-900 mb-6 leading-[1.15]">
              Meet{" "}
              <span className="text-gold-metallic italic pr-1">
                {BUSINESS_INFO.name}
              </span>
            </h2>

            <p className="text-gray-700 text-base sm:text-lg mb-5 leading-relaxed font-light">
              {BUSINESS_INFO.name} brings creativity and attention to detail to
              every mehndi design. From intricate bridal patterns to beautiful
              traditional and customized designs, every creation is crafted to
              make your special occasions memorable.
            </p>

            <p className="text-gray-600 text-base sm:text-lg mb-8 leading-relaxed font-light">
              Serving brides, families, and celebrations from{" "}
              {BUSINESS_INFO.address.street}, {BUSINESS_INFO.address.city},{" "}
              {BUSINESS_INFO.address.state}, every session is thoughtfully
              tailored to your outfit, ceremony, and personal style.
            </p>

            {/* Three Stylish Highlight Cards */}
            <div className="space-y-3.5 mb-10">
              {artistHighlights.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="group flex items-center gap-4 bg-white/95 px-5 py-4 rounded-2xl border border-[var(--color-gold)]/25 hover:border-[var(--color-gold)]/70 shadow-sm hover:shadow-[var(--shadow-luxury)] transition-all duration-300"
                  >
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[var(--color-cream)] to-[#F9EEDB] border border-[var(--color-gold)]/40 flex items-center justify-center shrink-0 group-hover:bg-[var(--color-maroon)] group-hover:from-[var(--color-maroon)] group-hover:to-[var(--color-maroon-dark)] transition-all duration-300">
                      <Icon
                        size={20}
                        className="text-[var(--color-maroon)] group-hover:text-[var(--color-gold-light)] transition-colors duration-300"
                      />
                    </div>
                    <div>
                      <span className="block font-playfair font-bold text-gray-900 text-base sm:text-lg leading-snug">
                        {item.title}
                      </span>
                      <span className="block text-xs sm:text-sm text-gray-500 font-light mt-0.5">
                        {item.subtitle}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* WhatsApp Inquiry CTA */}
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              data-track="whatsapp-about"
              className="group inline-flex items-center justify-center gap-3 px-8 py-4 bg-gradient-to-r from-[var(--color-maroon)] to-[var(--color-maroon-dark)] hover:from-[var(--color-maroon-light)] hover:to-[var(--color-maroon)] text-white rounded-full font-semibold transition-all duration-300 shadow-[var(--shadow-luxury)] hover:shadow-[var(--shadow-luxury-hover)] hover:-translate-y-0.5 border border-[var(--color-gold)]/30"
              aria-label={`Inquire with ${BUSINESS_INFO.name} on WhatsApp`}
            >
              <WhatsAppIcon size={20} className="text-[#25D366]" />
              <span>Inquire on WhatsApp</span>
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
