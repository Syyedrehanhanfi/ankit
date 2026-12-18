import Link from "next/link";
import Image from "next/image";
import { MapPin, Phone } from "lucide-react";
import { BUSINESS_INFO, TEL_LINK, WHATSAPP_LINK } from "@/data/business";
import WhatsAppIcon from "@/components/WhatsAppIcon";

const InstagramIcon = ({ size = 24 }: { size?: number }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gradient-to-b from-[#1e0909] to-[#120505] text-white pt-20 pb-10 border-t border-[var(--color-gold)]/35 relative overflow-hidden">
      {/* Subtle gold top hairline & Background Decor */}
      <div className="absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-[var(--color-gold)]/70 to-transparent pointer-events-none" />
      <div className="absolute inset-0 henna-pattern-dark opacity-60 pointer-events-none" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-[var(--color-maroon)] rounded-full mix-blend-screen filter blur-[150px] opacity-20 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[var(--color-gold)] rounded-full mix-blend-screen filter blur-[150px] opacity-10 pointer-events-none" />

      <div className="container mx-auto px-6 lg:px-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 md:gap-12 lg:gap-8 mb-12 md:mb-16">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="inline-flex items-center gap-4 mb-6 group">
              <div className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-full overflow-hidden bg-black border-2 border-[var(--color-gold)] ring-2 ring-[var(--color-gold)]/20 ring-offset-2 ring-offset-[#1a0808] shrink-0 shadow-[0_8px_25px_rgba(212,175,55,0.22)]">
                <Image
                  src={BUSINESS_INFO.logo.src}
                  alt={BUSINESS_INFO.logo.alt}
                  width={224}
                  height={224}
                  className="w-full h-full object-cover object-[50%_8%] scale-[1.06]"
                />
              </div>
              <div className="flex flex-col">
                <span className="font-playfair text-2xl font-bold text-white group-hover:text-[var(--color-gold)] transition-colors leading-tight">
                  {BUSINESS_INFO.name}
                </span>
                <span className="block text-xs text-[var(--color-gold)] uppercase tracking-widest mt-1">
                  {BUSINESS_INFO.address.city}, {BUSINESS_INFO.address.state}
                </span>
              </div>
            </Link>
            <p className="text-gray-400 font-light leading-relaxed mb-6">
              Professional bridal and occasion mehndi services in{" "}
              {BUSINESS_INFO.address.city}, {BUSINESS_INFO.address.state}. Crafting
              traditional, portrait, and bespoke henna designs with care and precision.
            </p>
            <div className="flex gap-4">
              {BUSINESS_INFO.instagram && (
                <a
                  href={BUSINESS_INFO.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-track="instagram-footer"
                  className="w-10 h-10 min-h-[44px] min-w-[44px] rounded-full bg-white/10 flex items-center justify-center hover:bg-[var(--color-gold)] hover:text-black transition-all duration-300"
                  aria-label="Follow us on Instagram"
                >
                  <InstagramIcon size={18} />
                </a>
              )}
              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                data-track="whatsapp-footer"
                className="w-10 h-10 min-h-[44px] min-w-[44px] rounded-full bg-white/10 flex items-center justify-center hover:bg-[var(--color-gold)] hover:text-black transition-all duration-300"
                aria-label="Chat with us on WhatsApp"
              >
                <WhatsAppIcon size={18} />
              </a>
              <a
                href={TEL_LINK}
                data-track="call-footer-icon"
                className="w-10 h-10 min-h-[44px] min-w-[44px] rounded-full bg-white/10 flex items-center justify-center hover:bg-[var(--color-gold)] hover:text-black transition-all duration-300"
                aria-label={`Call ${BUSINESS_INFO.name}`}
              >
                <Phone size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h2 className="font-playfair font-bold text-xl mb-6 text-white">
              Quick Links
            </h2>
            <ul className="space-y-3">
              {[
                { label: "Home", href: "/#home" },
                { label: "About", href: "/#about" },
                { label: "Services", href: "/#services" },
                { label: "Gallery", href: "/gallery" },
                { label: "Packages", href: "/#packages" },
                { label: "FAQ", href: "/faq" },
                { label: "Contact", href: "/contact" },
              ].map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="text-gray-400 hover:text-[var(--color-gold)] transition-colors inline-flex items-center gap-2 group font-light"
                  >
                    <span className="w-0 h-[1px] bg-[var(--color-gold)] transition-all duration-300 group-hover:w-4"></span>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h2 className="font-playfair font-bold text-xl mb-6 text-white">
              Our Services
            </h2>
            <ul className="space-y-3">
              {[
                { label: "Bridal Mehndi", href: "/bridal-mehndi-mathura" },
                { label: "Wedding Families", href: "/#services" },
                { label: "Engagement Mehndi", href: "/engagement-mehndi-mathura" },
                { label: "Festive & Occasion Mehndi", href: "/#services" },
                { label: "Custom Portrait Mehndi", href: "/customized-mehndi-mathura" },
              ].map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="text-gray-400 hover:text-[var(--color-gold)] transition-colors font-light flex items-center gap-2"
                  >
                    <span className="w-1 h-1 rounded-full bg-[var(--color-gold)]/50"></span>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h2 className="font-playfair font-bold text-xl mb-6 text-white">
              Contact Info
            </h2>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-[var(--color-gold)] shrink-0 mt-1" />
                <a
                  href={BUSINESS_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-[var(--color-gold)] transition-colors font-light leading-relaxed"
                >
                  {BUSINESS_INFO.address.full}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-[var(--color-gold)] shrink-0" />
                <a
                  href={TEL_LINK}
                  data-track="call-footer"
                  className="text-gray-400 hover:text-[var(--color-gold)] transition-colors font-light inline-flex items-center min-h-[44px]"
                >
                  {BUSINESS_INFO.phoneFormatted}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <WhatsAppIcon
                  size={18}
                  className="text-[#25D366] shrink-0"
                />
                <a
                  href={WHATSAPP_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-track="whatsapp-footer-link"
                  className="text-gray-400 hover:text-[var(--color-gold)] transition-colors font-light inline-flex items-center min-h-[44px]"
                >
                  WhatsApp Booking &amp; Inquiry
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm font-light text-center md:text-left">
            &copy; {currentYear} {BUSINESS_INFO.name}. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm font-light text-center">
            <span className="text-gray-500 w-full">
              {BUSINESS_INFO.address.street}, {BUSINESS_INFO.address.city},{" "}
              {BUSINESS_INFO.address.state}
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
