"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUp, Phone } from "lucide-react";
import { BUSINESS_INFO, TEL_LINK, WHATSAPP_LINK } from "@/data/business";
import WhatsAppIcon from "@/components/WhatsAppIcon";

export default function FloatingWidgets() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      setIsVisible(window.scrollY > 300);
    };
    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <>
      {/* Desktop Floating WhatsApp and Back to Top */}
      <div className="fixed bottom-6 right-6 z-50 hidden md:flex flex-col gap-4 items-end pointer-events-none">
        <AnimatePresence>
          {isVisible && (
            <motion.button
              type="button"
              initial={{ opacity: 0, scale: 0.5, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.5, y: 20 }}
              onClick={scrollToTop}
              className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-[var(--shadow-luxury)] border border-[var(--color-gold)]/30 text-[var(--color-maroon)] hover:bg-[var(--color-cream)] transition-colors pointer-events-auto cursor-pointer"
              aria-label="Scroll to top"
            >
              <ArrowUp size={20} />
            </motion.button>
          )}
        </AnimatePresence>

        <motion.a
          href={WHATSAPP_LINK}
          target="_blank"
          rel="noopener noreferrer"
          data-track="whatsapp-floating"
          className="relative w-14 h-14 bg-[#25D366] rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all hover:scale-105 pointer-events-auto"
          aria-label={`Chat with ${BUSINESS_INFO.name} on WhatsApp`}
        >
          {/* Subtle Pulse Effect */}
          <span
            className="absolute inset-0 rounded-full bg-[#25D366] opacity-35 animate-ping"
            style={{ animationDuration: "3s" }}
          ></span>
          <WhatsAppIcon size={28} className="text-white relative z-10" />
        </motion.a>
      </div>

      {/* Mobile Sticky Floating Action Bar */}
      <div className="fixed bottom-4 left-4 right-4 z-50 md:hidden flex p-1.5 gap-2 bg-white/90 backdrop-blur-xl shadow-[0_8px_30px_rgba(0,0,0,0.14)] border border-[var(--color-gold)]/30 rounded-2xl pb-safe">
        {/* Call Now Button */}
        <a
          href={TEL_LINK}
          data-track="call-sticky"
          className="relative flex-1 flex items-center justify-center gap-2 bg-gradient-to-r from-[var(--color-maroon)] to-[var(--color-maroon-dark)] text-[var(--color-gold-light)] py-3.5 rounded-xl font-semibold text-[15px] shadow-[0_4px_15px_rgba(123,30,30,0.3)] active:scale-[0.96] transition-all min-h-[50px] border border-[var(--color-gold)]/35 overflow-hidden"
          aria-label={`Call ${BUSINESS_INFO.name}`}
        >
          <Phone size={18} className="drop-shadow-md" />
          <span className="drop-shadow-sm tracking-wide">Call Now</span>
        </a>

        {/* WhatsApp Button */}
        <a
          href={WHATSAPP_LINK}
          target="_blank"
          rel="noopener noreferrer"
          data-track="whatsapp-sticky"
          className="relative flex-1 flex items-center justify-center gap-2 bg-gradient-to-r from-[#1EBE52] to-[#25D366] text-white py-3.5 rounded-xl font-semibold text-[15px] shadow-[0_4px_15px_rgba(37,211,102,0.3)] active:scale-[0.96] transition-all min-h-[50px] border border-white/20 overflow-hidden"
          aria-label={`Message ${BUSINESS_INFO.name} on WhatsApp`}
        >
          <WhatsAppIcon size={19} className="text-white" />
          <span className="drop-shadow-sm tracking-wide">WhatsApp</span>
        </a>
      </div>

      {/* Padding for mobile so content isn't hidden behind the floating bar */}
      <div className="h-[90px] md:hidden w-full" aria-hidden="true"></div>
    </>
  );
}
