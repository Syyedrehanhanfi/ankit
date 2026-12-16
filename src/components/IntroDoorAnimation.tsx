"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { BUSINESS_INFO } from "@/data/business";

export default function IntroDoorAnimation() {
  const [showAnimation, setShowAnimation] = useState(true);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const hasSeenIntro = sessionStorage.getItem("hasSeenIntro");

    if (hasSeenIntro) {
      setTimeout(() => setShowAnimation(false), 0);
    } else {
      sessionStorage.setItem("hasSeenIntro", "true");

      // STRICT CINEMATIC TIMING:
      // 0 - 800ms: Fully closed pause
      // 800ms - 3200ms (2400ms duration): Doors slowly slide apart
      // 3200ms - 3800ms: Settle and ensure they are off-screen
      // 3800ms: Completely remove from DOM
      setTimeout(() => {
        setShowAnimation(false);
      }, 3800);
    }
  }, []);

  if (!showAnimation) return null;

  if (shouldReduceMotion) {
    return (
      <AnimatePresence>
        {showAnimation && (
          <motion.div
            initial={{ opacity: 1 }}
            animate={{ opacity: 0 }}
            transition={{ delay: 0.5, duration: 0.5 }}
            onAnimationComplete={() => setShowAnimation(false)}
            className="fixed inset-0 z-[100] bg-[var(--color-maroon-dark)] pointer-events-none"
          />
        )}
      </AnimatePresence>
    );
  }

  return (
    <AnimatePresence>
      {showAnimation && (
        <motion.div
          className="fixed inset-0 z-[100] flex overflow-hidden pointer-events-none"
          style={{ perspective: "1200px" }} // Proper 3D perspective as requested
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, display: "none" }}
          transition={{ duration: 0.3 }}
        >
          {/* Subtle warm glow from the center that fades out, purely decorative */}
          <motion.div
            className="absolute inset-0 flex justify-center items-center pointer-events-none z-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 0.6, 0] }}
            transition={{ duration: 2.4, delay: 0.8, ease: "easeInOut" }}
          >
            <div className="w-[10px] h-full bg-[var(--color-gold)] shadow-[0_0_150px_100px_var(--color-gold)]" />
          </motion.div>

          {/* LEFT DOOR */}
          <motion.div
            initial={{ x: "0%", rotateY: 0 }}
            // Main movement is horizontal slide, combined with a SUBTLE 3D rotation
            animate={{ x: "-100%", rotateY: 15 }}
            transition={{
              duration: 2.4,
              delay: 0.8, // 800ms closed pause
              ease: [0.4, 0.0, 0.2, 1], // Cinematic, non-linear, slow settling
            }}
            style={{ transformOrigin: "left center", willChange: "transform" }} // Hardware acceleration
            className="relative w-1/2 h-full bg-gradient-to-br from-[#7B1E1E] via-[#5A1212] to-[#2D0909] border-r-[2px] border-[var(--color-gold)] shadow-[15px_0_40px_rgba(0,0,0,0.8)] flex items-center justify-end z-10 pointer-events-auto"
          >
            {/* Intricate Pattern Overlay */}
            <div
              className="absolute inset-0 opacity-[0.07]"
              style={{
                backgroundImage:
                  "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cpath fill='%23d4af37' fill-opacity='1' d='M30 60C13.431 60 0 46.569 0 30S13.431 0 30 0s30 13.431 30 30-13.431 30-30 30zm0-2c15.464 0 28-12.536 28-28S45.464 2 30 2 2 14.536 2 30s12.536 28 28 28zM15 30c0-8.284 6.716-15 15-15s15 6.716 15 15-6.716 15-15 15-15-6.716-15-15zm2 0c0 7.18 5.82 13 13 13s13-5.82 13-13-5.82-13-13-13-13 5.82-13 13zm13-8c-4.418 0-8 3.582-8 8s3.582 8 8 8 8-3.582 8-8-3.582-8-8-8z'/%3E%3C/g%3E%3C/svg%3E\")",
                backgroundSize: "100px 100px",
              }}
            />

            {/* Elegant Palace Door Panels */}
            <div className="absolute inset-4 md:inset-8 lg:inset-12 border-[2px] border-[var(--color-gold)]/40 rounded-tl-[100px] md:rounded-tl-[150px] shadow-[inset_0_0_40px_rgba(0,0,0,0.6)]" />
            <div className="absolute inset-6 md:inset-12 lg:inset-16 border border-[var(--color-gold)]/20 rounded-tl-[80px] md:rounded-tl-[120px] bg-gradient-to-t from-black/20 to-transparent" />

            {/* Edge Shadow to enhance 3D depth as it rotates into the screen */}
            <div className="absolute right-0 top-0 bottom-0 w-12 bg-gradient-to-r from-transparent to-black/60 pointer-events-none" />

            {/* Glowing Center Seam */}
            <div className="absolute right-0 top-1/4 bottom-1/4 w-[1px] bg-gradient-to-b from-transparent via-[var(--color-gold-light)] to-transparent opacity-80 shadow-[0_0_15px_2px_var(--color-gold)]" />

            {/* Traditional Indian Ring Handle */}
            <div className="relative mr-4 md:mr-8 lg:mr-12 flex flex-col items-center justify-center">
              <div className="w-5 h-5 md:w-8 md:h-8 rounded-full bg-gradient-to-br from-[var(--color-gold-light)] via-[var(--color-gold)] to-[#8c7322] shadow-[0_5px_15px_rgba(0,0,0,0.6)] border border-yellow-100/30 z-20 flex items-center justify-center">
                <div className="w-2 h-2 md:w-3 md:h-3 rounded-full bg-black/40 shadow-inner" />
              </div>
              <div className="w-12 h-12 md:w-20 md:h-20 rounded-full border-[4px] md:border-[6px] border-[var(--color-gold)] shadow-[0_15px_25px_rgba(0,0,0,0.7)] -mt-2 md:-mt-3 z-10 bg-gradient-to-b from-transparent to-black/10 border-b-[var(--color-gold-dark)]" />
            </div>
          </motion.div>

          {/* RIGHT DOOR */}
          <motion.div
            initial={{ x: "0%", rotateY: 0 }}
            // Main movement is horizontal slide, with subtle 3D push back on inner edge
            animate={{ x: "100%", rotateY: -15 }}
            transition={{
              duration: 2.4,
              delay: 0.8, // Exactly 800ms closed
              ease: [0.4, 0.0, 0.2, 1], // Cinematic easing
            }}
            style={{ transformOrigin: "right center", willChange: "transform" }} // Hardware acceleration
            className="relative w-1/2 h-full bg-gradient-to-bl from-[#7B1E1E] via-[#5A1212] to-[#2D0909] border-l-[2px] border-[var(--color-gold)] shadow-[-15px_0_40px_rgba(0,0,0,0.8)] flex items-center justify-start z-10 pointer-events-auto"
          >
            {/* Intricate Pattern Overlay */}
            <div
              className="absolute inset-0 opacity-[0.07]"
              style={{
                backgroundImage:
                  "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cpath fill='%23d4af37' fill-opacity='1' d='M30 60C13.431 60 0 46.569 0 30S13.431 0 30 0s30 13.431 30 30-13.431 30-30 30zm0-2c15.464 0 28-12.536 28-28S45.464 2 30 2 2 14.536 2 30s12.536 28 28 28zM15 30c0-8.284 6.716-15 15-15s15 6.716 15 15-6.716 15-15 15-15-6.716-15-15zm2 0c0 7.18 5.82 13 13 13s13-5.82 13-13-5.82-13-13-13-13 5.82-13 13zm13-8c-4.418 0-8 3.582-8 8s3.582 8 8 8 8-3.582 8-8-3.582-8-8-8z'/%3E%3C/g%3E%3C/svg%3E\")",
                backgroundSize: "100px 100px",
              }}
            />

            {/* Elegant Palace Door Panels */}
            <div className="absolute inset-4 md:inset-8 lg:inset-12 border-[2px] border-[var(--color-gold)]/40 rounded-tr-[100px] md:rounded-tr-[150px] shadow-[inset_0_0_40px_rgba(0,0,0,0.6)]" />
            <div className="absolute inset-6 md:inset-12 lg:inset-16 border border-[var(--color-gold)]/20 rounded-tr-[80px] md:rounded-tr-[120px] bg-gradient-to-t from-black/20 to-transparent" />

            {/* Edge Shadow to enhance 3D depth as it rotates into the screen */}
            <div className="absolute left-0 top-0 bottom-0 w-12 bg-gradient-to-l from-transparent to-black/80 pointer-events-none" />

            {/* Glowing Center Seam */}
            <div className="absolute left-0 top-1/4 bottom-1/4 w-[1px] bg-gradient-to-b from-transparent via-[var(--color-gold-light)] to-transparent opacity-80 shadow-[0_0_15px_2px_var(--color-gold)]" />

            {/* Traditional Indian Ring Handle */}
            <div className="relative ml-4 md:ml-8 lg:ml-12 flex flex-col items-center justify-center">
              <div className="w-5 h-5 md:w-8 md:h-8 rounded-full bg-gradient-to-bl from-[var(--color-gold-light)] via-[var(--color-gold)] to-[#8c7322] shadow-[0_5px_15px_rgba(0,0,0,0.6)] border border-yellow-100/30 z-20 flex items-center justify-center">
                <div className="w-2 h-2 md:w-3 md:h-3 rounded-full bg-black/40 shadow-inner" />
              </div>
              <div className="w-12 h-12 md:w-20 md:h-20 rounded-full border-[4px] md:border-[6px] border-[var(--color-gold)] shadow-[0_15px_25px_rgba(0,0,0,0.7)] -mt-2 md:-mt-3 z-10 bg-gradient-to-b from-transparent to-black/10 border-b-[var(--color-gold-dark)]" />
            </div>
          </motion.div>

          {/* Center Logo/Brand Container */}
          <motion.div
            initial={{ opacity: 1, scale: 1 }}
            animate={{ opacity: 0, scale: 0.9 }} // Removed filter: blur for better mobile performance
            transition={{ duration: 0.6, delay: 0.8, ease: "easeOut" }} // Fades precisely as doors begin opening
            className="absolute inset-0 flex flex-col items-center justify-center z-20 pointer-events-none px-4"
          >
            <div className="flex flex-col items-center px-8 py-8 sm:px-12 sm:py-10 md:px-14 md:py-12 bg-gradient-to-b from-[var(--color-maroon-dark)] to-[#4a0d0d] rounded-full border-[2px] border-[var(--color-gold)]/50 shadow-[0_0_60px_rgba(212,175,55,0.3),inset_0_0_20px_rgba(0,0,0,0.8)] relative max-w-[90vw]">
              <div className="absolute inset-[-10px] rounded-full border border-[var(--color-gold)]/20 shadow-[0_0_20px_var(--color-gold)] opacity-50" />

              <div className="relative w-36 h-36 sm:w-44 sm:h-44 md:w-52 md:h-52 rounded-full overflow-hidden bg-black border-2 border-[var(--color-gold)]/80 shadow-lg mb-4">
                <Image
                  src={BUSINESS_INFO.logo.src}
                  alt={BUSINESS_INFO.logo.alt}
                  width={416}
                  height={416}
                  priority
                  className="w-full h-full object-cover object-[50%_8%] scale-[1.06]"
                />
              </div>

              <span className="font-playfair text-2xl sm:text-3xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-b from-[var(--color-gold-light)] via-[var(--color-gold)] to-[#a68a2a] leading-tight text-center text-shadow-luxury drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
                {BUSINESS_INFO.name}
              </span>
              <span className="text-[9px] md:text-xs text-[var(--color-gold-light)] uppercase tracking-[0.3em] md:tracking-[0.45em] font-semibold mt-3 drop-shadow-md text-center">
                {BUSINESS_INFO.address.city}, {BUSINESS_INFO.address.state}
              </span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
