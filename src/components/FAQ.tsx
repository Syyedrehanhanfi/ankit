"use client";

import { useState } from "react";
import Link from "next/link";
import { Plus, Minus } from "lucide-react";
import { BUSINESS_INFO } from "@/data/business";
import { FAQS } from "@/data/faq";

interface FAQProps {
  isStandalonePage?: boolean;
}

export default function FAQ({ isStandalonePage = true }: FAQProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-24 md:py-32 bg-white relative">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="flex flex-col lg:flex-row gap-14 lg:gap-20">
          {/* Header */}
          <div className="lg:w-1/3">
            <div className="flex items-center gap-4 mb-4">
              <span className="w-16 h-[1px] bg-[var(--color-gold)]"></span>
              <span className="text-[var(--color-maroon)] font-medium tracking-[0.2em] uppercase text-sm">
                Common Queries
              </span>
            </div>

            {isStandalonePage ? (
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-playfair font-bold text-gray-900 mb-6 leading-[1.15]">
                Frequently Asked Questions About Mehndi Booking in{" "}
                <span className="text-[var(--color-gold)] italic">
                  {BUSINESS_INFO.address.city}
                </span>
              </h1>
            ) : (
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-playfair font-bold text-gray-900 mb-6 leading-[1.15]">
                Frequently Asked{" "}
                <span className="text-[var(--color-gold)] italic">
                  Questions
                </span>
              </h2>
            )}

            <p className="text-gray-600 text-base sm:text-lg font-light leading-relaxed mb-8">
              Find helpful answers about booking bridal, engagement, and custom
              mehndi appointments with {BUSINESS_INFO.name} in{" "}
              {BUSINESS_INFO.address.city}.
            </p>

            <div className="space-y-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 text-[var(--color-maroon)] font-medium hover:text-[var(--color-gold-dark)] transition-colors group"
              >
                <span className="underline underline-offset-4">
                  Still have questions? Contact us
                </span>
                <span className="group-hover:translate-x-1 transition-transform">
                  →
                </span>
              </Link>

              <div className="pt-4 border-t border-gray-100 flex flex-wrap gap-x-5 gap-y-2 text-sm">
                <Link
                  href="/"
                  className="text-gray-600 hover:text-[var(--color-maroon)] underline underline-offset-4"
                >
                  Home
                </Link>
                <Link
                  href="/#services"
                  className="text-gray-600 hover:text-[var(--color-maroon)] underline underline-offset-4"
                >
                  Mehndi Services
                </Link>
                <Link
                  href="/#packages"
                  className="text-gray-600 hover:text-[var(--color-maroon)] underline underline-offset-4"
                >
                  Mehndi Packages
                </Link>
                <Link
                  href="/gallery"
                  className="text-gray-600 hover:text-[var(--color-maroon)] underline underline-offset-4"
                >
                  Design Gallery
                </Link>
              </div>
            </div>
          </div>

          {/* Accordion */}
          <div className="lg:w-2/3">
            <h2 className="font-playfair font-bold text-2xl sm:text-3xl text-gray-900 mb-6">
              Common Booking, Design &amp; Location Questions
            </h2>
            <div className="space-y-4 md:space-y-5">
              {FAQS.map((faq, index) => {
                const isOpen = openIndex === index;

                return (
                  <div
                    key={faq.question}
                    className={`border ${
                      isOpen
                        ? "border-[var(--color-gold)]/50 shadow-md bg-[var(--color-cream)]"
                        : "border-gray-100 bg-white hover:border-[var(--color-gold)]/30 hover:shadow-sm"
                    } rounded-2xl transition-all duration-300 overflow-hidden`}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenIndex(isOpen ? null : index)}
                      className="w-full flex items-center justify-between p-5 md:p-7 text-left focus:outline-none focus:ring-2 focus:ring-[var(--color-gold)] focus:ring-inset rounded-2xl cursor-pointer"
                      aria-expanded={isOpen}
                      aria-controls={`faq-answer-${index}`}
                      id={`faq-question-${index}`}
                    >
                      <span className="font-playfair font-bold text-base sm:text-lg md:text-xl text-gray-900 pr-4 md:pr-8">
                        {faq.question}
                      </span>
                      <span
                        className={`flex-shrink-0 w-8 h-8 md:w-10 md:h-10 rounded-full flex items-center justify-center transition-colors duration-300 ${
                          isOpen
                            ? "bg-[var(--color-maroon)] text-white"
                            : "bg-gray-50 text-gray-500"
                        }`}
                      >
                        {isOpen ? (
                          <Minus className="w-4 h-4 md:w-5 md:h-5" />
                        ) : (
                          <Plus className="w-4 h-4 md:w-5 md:h-5" />
                        )}
                      </span>
                    </button>

                    <div
                      id={`faq-answer-${index}`}
                      role="region"
                      aria-labelledby={`faq-question-${index}`}
                      aria-hidden={!isOpen}
                      className={`grid transition-[grid-template-rows,opacity] duration-300 ease-in-out ${
                        isOpen
                          ? "grid-rows-[1fr] opacity-100"
                          : "grid-rows-[0fr] opacity-0"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <div className="px-5 md:px-7 pb-5 md:pb-7 text-sm md:text-base text-gray-600 font-light leading-relaxed">
                          <div className="w-full h-[1px] bg-gradient-to-r from-[var(--color-gold)]/25 to-transparent mb-4 md:mb-5"></div>
                          {faq.answer}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
