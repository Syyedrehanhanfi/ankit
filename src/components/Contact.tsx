import Link from "next/link";
import { Phone, MapPin, Navigation } from "lucide-react";
import { BUSINESS_INFO, TEL_LINK, WHATSAPP_LINK } from "@/data/business";
import WhatsAppIcon from "@/components/WhatsAppIcon";

const MAP_EMBED_URL = `https://maps.google.com/maps?q=${encodeURIComponent(
  BUSINESS_INFO.address.full
)}&t=&z=16&ie=UTF8&iwloc=&output=embed`;

interface ContactProps {
  isStandalonePage?: boolean;
}

export default function Contact({ isStandalonePage = false }: ContactProps) {
  return (
    <section
      id="contact"
      className="py-24 md:py-32 bg-[var(--color-cream)] henna-pattern-bg relative overflow-hidden"
    >
      <div className="absolute right-0 top-0 w-[500px] h-[500px] bg-[var(--color-maroon)] rounded-full mix-blend-multiply filter blur-[150px] opacity-[0.03] pointer-events-none" />
      <div className="absolute left-0 bottom-0 w-[500px] h-[500px] bg-[var(--color-gold)] rounded-full mix-blend-multiply filter blur-[150px] opacity-[0.03] pointer-events-none" />

      <div className="container mx-auto px-6 lg:px-12 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-20">
          <div className="flex items-center justify-center gap-3 mb-4">
            <span className="w-14 h-[1px] bg-gradient-to-r from-transparent to-[var(--color-gold)]"></span>
            <span className="w-1.5 h-1.5 rotate-45 bg-[var(--color-gold)]"></span>
            <span className="text-[var(--color-maroon)] font-semibold tracking-[0.22em] uppercase text-xs sm:text-sm">
              Get In Touch
            </span>
            <span className="w-1.5 h-1.5 rotate-45 bg-[var(--color-gold)]"></span>
            <span className="w-14 h-[1px] bg-gradient-to-l from-transparent to-[var(--color-gold)]"></span>
          </div>

          {isStandalonePage ? (
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-playfair font-bold text-gray-900 mb-6 leading-[1.15]">
              Contact {BUSINESS_INFO.name} in{" "}
              <span className="text-gold-metallic italic pr-1">
                Krishna Nagar, {BUSINESS_INFO.address.city}
              </span>
            </h1>
          ) : (
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-playfair font-bold text-gray-900 mb-6 leading-[1.15]">
              Book Your{" "}
              <span className="text-gold-metallic italic pr-1">Appointment</span>
            </h2>
          )}

          <p className="text-gray-600 text-base sm:text-lg md:text-xl font-light leading-relaxed">
            Reach out to {BUSINESS_INFO.name} in {BUSINESS_INFO.address.city}{" "}
            by phone or WhatsApp to discuss your designs, check availability,
            and confirm your booking.
          </p>
        </div>

        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          {/* Contact & Location Information Card */}
          <div className="relative overflow-hidden bg-gradient-to-b from-white to-[#FFFDF9] rounded-3xl p-6 sm:p-8 md:p-10 shadow-[var(--shadow-luxury)] border border-[var(--color-gold)]/35 hover:border-[var(--color-gold)]/65 transition-all duration-300 flex flex-col justify-between">
            <div className="absolute top-0 inset-x-10 h-1 bg-gradient-to-r from-transparent via-[var(--color-gold)] to-transparent" />
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-[var(--color-maroon)] font-semibold mb-2">
                {BUSINESS_INFO.name}
              </p>
              {isStandalonePage ? (
                <h2 className="font-playfair font-bold text-2xl sm:text-3xl text-gray-900 mb-8">
                  Call or WhatsApp for Booking
                </h2>
              ) : (
                <h3 className="font-playfair font-bold text-2xl sm:text-3xl text-gray-900 mb-8">
                  {BUSINESS_INFO.name}
                </h3>
              )}

              <div className="space-y-6 mb-8">
                {/* Phone */}
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-full bg-[var(--color-cream)] flex shrink-0 items-center justify-center text-[var(--color-gold-dark)] border border-[var(--color-gold)]/25">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 font-medium uppercase tracking-wider mb-1">
                      Phone Number
                    </p>
                    <a
                      href={TEL_LINK}
                      data-track="call-contact"
                      className="text-gray-900 font-semibold hover:text-[var(--color-maroon)] transition-colors text-base sm:text-lg inline-flex items-center min-h-[36px]"
                    >
                      {BUSINESS_INFO.phoneFormatted}
                    </a>
                  </div>
                </div>

                {/* WhatsApp */}
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-full bg-[#25D366]/10 flex shrink-0 items-center justify-center text-[#1EBE52] border border-[#25D366]/25">
                    <WhatsAppIcon size={20} className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 font-medium uppercase tracking-wider mb-1">
                      WhatsApp
                    </p>
                    <a
                      href={WHATSAPP_LINK}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-track="whatsapp-contact"
                      className="text-gray-900 font-semibold hover:text-[#1EBE52] transition-colors text-base sm:text-lg inline-flex items-center min-h-[36px]"
                    >
                      {BUSINESS_INFO.phoneFormatted}
                    </a>
                  </div>
                </div>

                {/* Address */}
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-full bg-[var(--color-cream)] flex shrink-0 items-center justify-center text-[var(--color-gold-dark)] border border-[var(--color-gold)]/25">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    {isStandalonePage ? (
                      <h2 className="text-xs text-gray-500 font-sans font-medium uppercase tracking-wider mb-1">
                        Business Location
                      </h2>
                    ) : (
                      <p className="text-xs text-gray-500 font-medium uppercase tracking-wider mb-1">
                        Address
                      </p>
                    )}
                    <p className="text-gray-900 font-medium text-sm sm:text-base leading-relaxed">
                      {BUSINESS_INFO.address.full}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4 border-t border-gray-100">
              <a
                href={TEL_LINK}
                data-track="call-contact-btn"
                className="inline-flex items-center justify-center gap-2 px-4 py-3.5 rounded-xl bg-[var(--color-maroon)] hover:bg-[var(--color-maroon-dark)] text-white font-semibold text-sm transition-colors min-h-[46px]"
              >
                <Phone size={16} />
                <span>Call Now</span>
              </a>

              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                data-track="whatsapp-contact-btn"
                className="inline-flex items-center justify-center gap-2 px-4 py-3.5 rounded-xl bg-[#1EBE52] hover:bg-[#19a847] text-white font-semibold text-sm transition-colors min-h-[46px]"
              >
                <WhatsAppIcon size={17} />
                <span>WhatsApp</span>
              </a>

              <a
                href={BUSINESS_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-track="directions-contact-btn"
                className="inline-flex items-center justify-center gap-2 px-4 py-3.5 rounded-xl bg-[var(--color-cream)] hover:bg-[var(--color-gold)]/25 text-[var(--color-maroon)] border border-[var(--color-gold)]/50 font-semibold text-sm transition-colors min-h-[46px]"
              >
                <Navigation size={16} />
                <span>Get Directions</span>
              </a>
            </div>
          </div>

          {/* Map Card */}
          <div className="bg-white rounded-3xl overflow-hidden shadow-sm border border-[var(--color-gold)]/25 flex flex-col min-h-[340px]">
            {isStandalonePage && (
              <div className="px-6 py-3.5 bg-[#FFFDF9] border-b border-[var(--color-gold)]/20">
                <h2 className="font-playfair font-bold text-lg text-gray-900">
                  Google Maps and Directions
                </h2>
              </div>
            )}
            <iframe
              title={`${BUSINESS_INFO.name} Location Map`}
              src={MAP_EMBED_URL}
              className="w-full h-full min-h-[300px] flex-grow border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            <div className="px-6 py-4 bg-white border-t border-gray-100 flex items-center justify-between gap-4">
              <span className="text-xs sm:text-sm text-gray-600 font-light truncate">
                {BUSINESS_INFO.address.street}, {BUSINESS_INFO.address.city}
              </span>
              <a
                href={BUSINESS_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs sm:text-sm font-semibold text-[var(--color-maroon)] hover:text-[var(--color-gold-dark)] whitespace-nowrap"
              >
                Open in Maps →
              </a>
            </div>
          </div>
        </div>

        {isStandalonePage && (
          <div className="max-w-5xl mx-auto mt-10 pt-8 border-t border-[var(--color-gold)]/25 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-sm text-gray-600">
            <Link
              href="/"
              className="text-[var(--color-maroon)] font-medium hover:text-[var(--color-gold-dark)] underline underline-offset-4"
            >
              Back to Home
            </Link>
            <Link
              href="/#services"
              className="text-[var(--color-maroon)] font-medium hover:text-[var(--color-gold-dark)] underline underline-offset-4"
            >
              Explore Mehndi Services
            </Link>
            <Link
              href="/#packages"
              className="text-[var(--color-maroon)] font-medium hover:text-[var(--color-gold-dark)] underline underline-offset-4"
            >
              View Mehndi Packages
            </Link>
            <Link
              href="/#gallery"
              className="text-[var(--color-maroon)] font-medium hover:text-[var(--color-gold-dark)] underline underline-offset-4"
            >
              Browse Mehndi Designs
            </Link>
            <Link
              href="/faq"
              className="text-[var(--color-maroon)] font-medium hover:text-[var(--color-gold-dark)] underline underline-offset-4"
            >
              Booking FAQs
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
