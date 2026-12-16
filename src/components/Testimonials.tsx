"use client";

import { motion } from "framer-motion";
import { Sparkles, PlayCircle } from "lucide-react";
import { BUSINESS_INFO, WHATSAPP_LINK } from "@/data/business";
import WhatsAppIcon from "@/components/WhatsAppIcon";

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      className="py-24 md:py-32 bg-[var(--color-cream)] henna-pattern-bg relative overflow-hidden"
    >
      {/* Subtle decorative ambient glow */}
      <div className="absolute -left-40 top-20 w-80 h-80 bg-[var(--color-gold)] rounded-full mix-blend-multiply filter blur-[100px] opacity-[0.06] pointer-events-none" />
      <div className="absolute -right-40 bottom-10 w-80 h-80 bg-[var(--color-maroon)] rounded-full mix-blend-multiply filter blur-[120px] opacity-[0.04] pointer-events-none" />

      <div className="container mx-auto px-6 lg:px-12 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 md:mb-14">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center justify-center gap-3 mb-4"
          >
            <span className="w-14 h-[1px] bg-gradient-to-r from-transparent to-[var(--color-gold)]"></span>
            <span className="w-1.5 h-1.5 rotate-45 bg-[var(--color-gold)]"></span>
            <span className="text-[var(--color-maroon)] font-semibold tracking-[0.22em] uppercase text-xs sm:text-sm">
              Client Trust
            </span>
            <span className="w-1.5 h-1.5 rotate-45 bg-[var(--color-gold)]"></span>
            <span className="w-14 h-[1px] bg-gradient-to-l from-transparent to-[var(--color-gold)]"></span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-playfair font-bold text-gray-900 mb-6 leading-[1.15]"
          >
            Customer{" "}
            <span className="text-gold-metallic italic pr-1">Experiences</span>
          </motion.h2>
        </div>

        {/* Clean Neutral Card */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative max-w-3xl mx-auto bg-gradient-to-b from-white to-[#FFFBF6] rounded-3xl p-8 sm:p-10 md:p-12 shadow-[var(--shadow-luxury)] border border-[var(--color-gold)]/40 text-center overflow-hidden"
        >
          {/* Decorative top & bottom gold hairlines */}
          <div className="absolute top-0 inset-x-12 h-1 bg-gradient-to-r from-transparent via-[var(--color-gold)] to-transparent" />
          <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[var(--color-cream)] to-[#F9EBD4] border border-[var(--color-gold)]/55 flex items-center justify-center mx-auto mb-6 shadow-sm">
            <Sparkles size={26} className="text-[var(--color-maroon)]" />
          </div>

          <p className="text-gray-700 text-base sm:text-lg md:text-xl font-light leading-relaxed mb-8">
            Every mehndi design is created with care and attention to detail.
            For authentic customer experiences and recent work, please contact{" "}
            <span className="font-medium text-gray-900">
              {BUSINESS_INFO.name}
            </span>{" "}
            directly.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              data-track="whatsapp-experiences"
              className="inline-flex items-center justify-center gap-2.5 px-8 py-4 bg-[var(--color-maroon)] hover:bg-[var(--color-maroon-dark)] text-white rounded-full font-semibold transition-all duration-300 shadow-md hover:shadow-lg hover:-translate-y-0.5 w-full sm:w-auto min-h-[48px]"
            >
              <WhatsAppIcon size={19} className="text-[#25D366]" />
              <span>Contact {BUSINESS_INFO.name}</span>
            </a>

            <a
              href="#videos"
              className="inline-flex items-center justify-center gap-2.5 px-8 py-4 bg-[var(--color-cream)] hover:bg-[var(--color-gold)]/20 text-[var(--color-maroon)] border border-[var(--color-gold)]/50 rounded-full font-semibold transition-all duration-300 w-full sm:w-auto min-h-[48px]"
            >
              <PlayCircle size={18} />
              <span>View Mehndi Videos</span>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
