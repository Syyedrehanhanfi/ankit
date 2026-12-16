"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";
import { BUSINESS_INFO } from "@/data/business";

const faqs = [
  {
    question: "How can I book a mehndi appointment?",
    answer: `You can book an appointment by calling ${BUSINESS_INFO.phoneFormatted} or messaging ${BUSINESS_INFO.name} on WhatsApp. Share your event date, occasion, and preferred design style to check availability and confirm your slot.`,
  },
  {
    question: "How early should I book bridal mehndi?",
    answer:
      "We recommend reaching out as soon as your wedding date is finalized—especially during busy wedding seasons—so your preferred date and time slot can be reserved in advance.",
  },
  {
    question: "Do you provide engagement mehndi?",
    answer:
      "Yes, engagement mehndi designs are available, including floral, mandala, traditional, and modern customized patterns suited for ring ceremonies and pre-wedding functions.",
  },
  {
    question: "Can I request customized bridal designs?",
    answer:
      "Yes, you can share inspiration references or request customized elements such as couple portraits, initials, or traditional wedding motifs. Please message on WhatsApp to discuss your custom design preferences.",
  },
  {
    question: "How can I know the pricing?",
    answer: `Pricing depends on the design intricacy, coverage area, and event requirements. Please contact ${BUSINESS_INFO.name} directly on WhatsApp or by phone at ${BUSINESS_INFO.phoneFormatted} for a personalized quote.`,
  },
  {
    question: `Where is ${BUSINESS_INFO.name} located?`,
    answer: `${BUSINESS_INFO.name} is located at ${BUSINESS_INFO.address.full}. You can click "Get Directions" in the Contact section to view the location on Google Maps.`,
  },
  {
    question: "How can I contact you?",
    answer: `You can call ${BUSINESS_INFO.phoneFormatted} directly or send a WhatsApp inquiry anytime using the buttons on this website for bookings and design questions.`,
  },
  {
    question: "Are appointment timings flexible?",
    answer: `Appointment timings are scheduled according to availability and the time needed for your selected mehndi design. Please contact ${BUSINESS_INFO.name} directly to coordinate a convenient date and time.`,
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-24 md:py-32 bg-white relative">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="flex flex-col lg:flex-row gap-14 lg:gap-20">
          {/* Header */}
          <div className="lg:w-1/3">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex items-center gap-4 mb-4"
            >
              <span className="w-16 h-[1px] bg-[var(--color-gold)]"></span>
              <span className="text-[var(--color-maroon)] font-medium tracking-[0.2em] uppercase text-sm">
                Common Queries
              </span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-3xl sm:text-4xl md:text-5xl font-playfair font-bold text-gray-900 mb-6 leading-[1.15]"
            >
              Frequently Asked{" "}
              <span className="text-[var(--color-gold)] italic">Questions</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-gray-600 text-base sm:text-lg font-light leading-relaxed mb-8"
            >
              Find helpful answers about booking bridal, engagement, and custom
              mehndi appointments with {BUSINESS_INFO.name} in{" "}
              {BUSINESS_INFO.address.city}.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
            >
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
            </motion.div>
          </div>

          {/* Accordion */}
          <div className="lg:w-2/3">
            <div className="space-y-4 md:space-y-5">
              {faqs.map((faq, index) => (
                <motion.div
                  key={faq.question}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.05 * index }}
                  className={`border ${
                    openIndex === index
                      ? "border-[var(--color-gold)]/50 shadow-md bg-[var(--color-cream)]"
                      : "border-gray-100 bg-white hover:border-[var(--color-gold)]/30 hover:shadow-sm"
                  } rounded-2xl transition-all duration-300 overflow-hidden`}
                >
                  <button
                    type="button"
                    onClick={() =>
                      setOpenIndex(openIndex === index ? null : index)
                    }
                    className="w-full flex items-center justify-between p-5 md:p-7 text-left focus:outline-none focus:ring-2 focus:ring-[var(--color-gold)] focus:ring-inset rounded-2xl cursor-pointer"
                    aria-expanded={openIndex === index}
                    aria-controls={`faq-answer-${index}`}
                    id={`faq-question-${index}`}
                  >
                    <span className="font-playfair font-bold text-base sm:text-lg md:text-xl text-gray-900 pr-4 md:pr-8">
                      {faq.question}
                    </span>
                    <span
                      className={`flex-shrink-0 w-8 h-8 md:w-10 md:h-10 rounded-full flex items-center justify-center transition-colors duration-300 ${
                        openIndex === index
                          ? "bg-[var(--color-maroon)] text-white"
                          : "bg-gray-50 text-gray-500"
                      }`}
                    >
                      {openIndex === index ? (
                        <Minus className="w-4 h-4 md:w-5 md:h-5" />
                      ) : (
                        <Plus className="w-4 h-4 md:w-5 md:h-5" />
                      )}
                    </span>
                  </button>

                  <AnimatePresence>
                    {openIndex === index && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: "easeInOut" }}
                        id={`faq-answer-${index}`}
                        role="region"
                        aria-labelledby={`faq-question-${index}`}
                      >
                        <div className="px-5 md:px-7 pb-5 md:pb-7 text-sm md:text-base text-gray-600 font-light leading-relaxed">
                          <div className="w-full h-[1px] bg-gradient-to-r from-[var(--color-gold)]/25 to-transparent mb-4 md:mb-5"></div>
                          {faq.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
