"use client";

import { motion } from "framer-motion";
import { Check, Sparkles } from "lucide-react";
import { BUSINESS_INFO, getWhatsAppLink } from "@/data/business";
import WhatsAppIcon from "@/components/WhatsAppIcon";

interface PackageItem {
  name: string;
  description: string;
  startingPrice?: string;
  offer?: string;
  included: string[];
  featured?: boolean;
}

const packages: PackageItem[] = [
  {
    name: "Engagement Mehndi",
    description:
      "Beautiful and elegant engagement mehndi designs with floral, lotus and mandala patterns for your special day.",
    included: [
      "Beautiful mehndi designs for hands and wrists.",
      "Floral, lotus and modern patterns.",
      "Designs based on your preferred style and occasion.",
    ],
  },
  {
    name: "Traditional Bridal Mehndi",
    description:
      "Beautiful traditional bridal mehndi designs with elegant Indian patterns, created for your special wedding day.",
    startingPrice: "₹3,100",
    offer: "Wedding Season Offer: Early Booking Discount + Free Groom's Initials",
    included: [
      "Bridal mehndi designs for hands and arms.",
      "Traditional peacock, lotus and mandala patterns.",
      "Custom design discussion before booking.",
    ],
    featured: true,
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
  },
];

export default function Packages() {
  return (
    <section id="packages" className="py-24 md:py-32 bg-white relative">
      <div className="container mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center justify-center gap-3 mb-4"
          >
            <span className="w-14 h-[1px] bg-gradient-to-r from-transparent to-[var(--color-gold)]"></span>
            <span className="w-1.5 h-1.5 rotate-45 bg-[var(--color-gold)]"></span>
            <span className="text-[var(--color-maroon)] font-semibold tracking-[0.22em] uppercase text-xs sm:text-sm">
              Packages
            </span>
            <span className="w-1.5 h-1.5 rotate-45 bg-[var(--color-gold)]"></span>
            <span className="w-14 h-[1px] bg-gradient-to-l from-transparent to-[var(--color-gold)]"></span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-playfair font-bold text-gray-900 mb-5 leading-[1.15]"
          >
            Mehndi Service{" "}
            <span className="text-gold-metallic italic pr-1">Packages</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-gray-600 text-base md:text-lg font-light leading-relaxed"
          >
            Explore bridal and occasion mehndi options by {BUSINESS_INFO.name}{" "}
            in {BUSINESS_INFO.address.city}. Contact us on WhatsApp to discuss
            your design preferences and receive a personalized quote.
          </motion.p>
        </div>

        {/* Pricing / Package Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto items-stretch">
          {packages.map((pkg, index) => {
            const whatsappHref = getWhatsAppLink(
              pkg.offer
                ? `Hi ${BUSINESS_INFO.name}, I would like to claim the special offer and book the ${pkg.name} package (${pkg.startingPrice ?? ""} Starting).`
                : `Hi ${BUSINESS_INFO.name}, I would like to inquire about pricing for the ${pkg.name} package.`
            );

            return (
              <motion.div
                key={pkg.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{
                  delay: index * 0.1,
                  duration: 0.65,
                  ease: "easeOut",
                }}
                className={`relative rounded-3xl p-7 sm:p-8 md:p-9 flex flex-col h-full transition-all duration-300 ${
                  pkg.featured
                    ? "bg-gradient-to-b from-[var(--color-maroon-dark)] via-[var(--color-maroon)] to-[#3b0a0a] text-white shadow-[0_24px_55px_rgba(90,18,18,0.28)] border-2 border-[var(--color-gold)] md:-translate-y-3 hover:shadow-[var(--shadow-gold)]"
                    : "bg-gradient-to-b from-white to-[#FFFBF5] shadow-[0_8px_28px_rgba(90,18,18,0.05)] border border-[var(--color-gold)]/30 hover:border-[var(--color-gold)]/75 hover:shadow-[var(--shadow-luxury)] hover:-translate-y-1.5"
                }`}
              >
                {pkg.featured && (
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-gradient-to-r from-[var(--color-gold-dark)] via-[var(--color-gold-light)] to-[var(--color-gold-dark)] text-[var(--color-maroon-dark)] px-6 py-1.5 rounded-full text-xs font-bold uppercase tracking-[0.2em] shadow-lg border border-yellow-100/60 whitespace-nowrap">
                    Bridal Classic
                  </div>
                )}

                <div className="text-center mb-6">
                  <span
                    className={`inline-block text-[11px] uppercase tracking-[0.22em] font-semibold mb-2 ${
                      pkg.featured
                        ? "text-[var(--color-gold-light)]"
                        : "text-[var(--color-gold-dark)]"
                    }`}
                  >
                    0{index + 1} · Package
                  </span>
                  <h3
                    className={`text-2xl md:text-3xl font-playfair font-bold mb-3 ${
                      pkg.featured ? "text-white" : "text-gray-900"
                    }`}
                  >
                    {pkg.name}
                  </h3>
                  <p
                    className={`text-sm sm:text-base font-light leading-relaxed ${
                      pkg.featured ? "text-white/85" : "text-gray-600"
                    }`}
                  >
                    {pkg.description}
                  </p>
                  {pkg.startingPrice && (
                    <div
                      className={`mt-5 inline-flex items-baseline gap-2 px-5 py-2 rounded-full border ${
                        pkg.featured
                          ? "bg-black/25 border-[var(--color-gold)]/55"
                          : "bg-[var(--color-cream)] border-[var(--color-gold)]/45"
                      }`}
                    >
                      <span
                        className={`text-[11px] uppercase tracking-[0.18em] font-semibold ${
                          pkg.featured
                            ? "text-[var(--color-gold-light)]/90"
                            : "text-[var(--color-maroon)]/80"
                        }`}
                      >
                        Starting
                      </span>
                      <span
                        className={`font-playfair text-2xl sm:text-3xl font-bold ${
                          pkg.featured
                            ? "text-[var(--color-gold-light)]"
                            : "text-[var(--color-maroon)]"
                        }`}
                      >
                        {pkg.startingPrice}
                      </span>
                    </div>
                  )}
                  {pkg.offer && (
                    <div
                      className={`mt-3 mx-auto max-w-xs rounded-2xl px-4 py-2.5 border flex items-center justify-center gap-2 text-xs sm:text-[13px] font-medium leading-snug ${
                        pkg.featured
                          ? "bg-gradient-to-r from-[var(--color-gold)]/20 via-[var(--color-gold-light)]/15 to-[var(--color-gold)]/20 border-[var(--color-gold)]/55 text-[var(--color-gold-light)] shadow-[0_4px_16px_rgba(212,175,55,0.18)]"
                          : "bg-[#FFF6E5] border-[var(--color-gold)]/45 text-[var(--color-maroon)]"
                      }`}
                    >
                      <Sparkles
                        size={14}
                        className="shrink-0 text-[var(--color-gold-light)]"
                      />
                      <span>{pkg.offer}</span>
                    </div>
                  )}
                </div>

                <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-[var(--color-gold)]/50 to-transparent mb-6" />

                <div className="mb-8 flex-grow">
                  <p
                    className={`text-xs uppercase tracking-[0.18em] font-semibold mb-4 ${
                      pkg.featured
                        ? "text-[var(--color-gold-light)]"
                        : "text-[var(--color-maroon)]"
                    }`}
                  >
                    What&apos;s Included
                  </p>
                  <ul className="space-y-3">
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
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-track={`book-package-${index + 1}`}
                  className={`group flex items-center justify-center gap-2 w-full py-4 px-6 rounded-full font-semibold text-center transition-all duration-300 shadow-md hover:shadow-lg hover:-translate-y-0.5 min-h-[48px] ${
                    pkg.featured
                      ? "bg-gradient-to-r from-[var(--color-gold-light)] via-[var(--color-gold)] to-[#C89F2B] text-[var(--color-maroon-dark)] hover:brightness-105 font-bold"
                      : "bg-[var(--color-cream)] text-[var(--color-maroon)] border border-[var(--color-gold)]/60 hover:bg-[var(--color-maroon)] hover:text-white hover:border-[var(--color-maroon)]"
                  }`}
                  aria-label={
                    pkg.offer
                      ? `Claim offer and book ${pkg.name}`
                      : `Contact for Pricing for ${pkg.name}`
                  }
                >
                  <WhatsAppIcon size={18} />
                  <span>{pkg.offer ? "Claim Offer & Book" : "Contact for Pricing"}</span>
                </a>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.35 }}
          className="text-center mt-14 max-w-2xl mx-auto"
        >
          <p className="text-gray-500 font-light italic text-sm">
            * Pricing depends on design intricacy, coverage area, and event
            requirements. Contact {BUSINESS_INFO.name} directly for details.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
