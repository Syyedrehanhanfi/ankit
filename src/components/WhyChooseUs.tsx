"use client";

import { motion } from "framer-motion";
import { Sparkles, Palette, Heart } from "lucide-react";

const features = [
  {
    icon: Sparkles,
    title: "Detailed Designs",
    description:
      "Beautifully crafted patterns with attention to every detail.",
  },
  {
    icon: Palette,
    title: "Personalized Creativity",
    description:
      "Designs that reflect your preferences and special moments.",
  },
  {
    icon: Heart,
    title: "Special Occasion Mehndi",
    description:
      "Mehndi designs for weddings, engagements and celebrations.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="py-20 md:py-24 bg-gradient-to-b from-[var(--color-maroon-dark)] via-[var(--color-maroon)] to-[var(--color-maroon-dark)] relative overflow-hidden border-y border-[var(--color-gold)]/25">
      {/* Subtle luxury filigree & radial glow */}
      <div className="absolute inset-0 henna-pattern-dark pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(212,175,55,0.16),transparent_60%)] pointer-events-none" />

      <div className="container mx-auto px-6 lg:px-12 relative z-10 max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="flex flex-col items-center text-center mb-12 md:mb-14"
        >
          <div className="flex items-center gap-3 mb-3">
            <span className="w-12 h-[1px] bg-gradient-to-r from-transparent to-[var(--color-gold)]" />
            <span className="w-1.5 h-1.5 rotate-45 bg-[var(--color-gold)]" />
            <span className="text-[var(--color-gold-light)] tracking-[0.25em] uppercase text-xs font-semibold">
              Why Choose Us
            </span>
            <span className="w-1.5 h-1.5 rotate-45 bg-[var(--color-gold)]" />
            <span className="w-12 h-[1px] bg-gradient-to-l from-transparent to-[var(--color-gold)]" />
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-playfair font-bold text-white">
            Crafted with{" "}
            <span className="text-gold-gradient italic font-normal">
              Artistry &amp; Care
            </span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {features.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.12, duration: 0.6 }}
                className="group relative rounded-2xl bg-gradient-to-b from-[#4a0f0f]/85 to-[#2b0707]/90 backdrop-blur-md border border-[var(--color-gold)]/30 hover:border-[var(--color-gold)]/75 p-8 text-center flex flex-col items-center shadow-[0_14px_35px_rgba(0,0,0,0.3)] hover:shadow-[var(--shadow-gold)] hover:-translate-y-1.5 transition-all duration-300 overflow-hidden"
              >
                <div className="absolute top-0 inset-x-8 h-[1px] bg-gradient-to-r from-transparent via-[var(--color-gold)]/60 to-transparent opacity-60 group-hover:opacity-100 transition-opacity" />
                <div className="w-16 h-16 rounded-full bg-[var(--color-gold)]/15 border border-[var(--color-gold)]/50 ring-4 ring-[var(--color-gold)]/10 flex items-center justify-center mb-5 group-hover:bg-[var(--color-gold)] group-hover:scale-105 transition-all duration-300">
                  <Icon
                    size={24}
                    className="text-[var(--color-gold-light)] group-hover:text-[var(--color-maroon-dark)] transition-colors duration-300"
                  />
                </div>
                <h3 className="text-xl md:text-2xl font-playfair mb-3 text-[var(--color-gold-light)] font-bold">
                  {item.title}
                </h3>
                <p className="text-[var(--color-cream)]/85 font-light text-sm md:text-base leading-relaxed max-w-xs">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
