"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { BUSINESS_INFO, WHATSAPP_LINK } from "@/data/business";
import WhatsAppIcon from "@/components/WhatsAppIcon";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);

      const sections = [
        "home",
        "about",
        "services",
        "gallery",
        "packages",
        "testimonials",
      ];
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 120 && rect.bottom >= 120) {
            setActiveSection(section);
            break;
          }
        }
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Use pure hash links when on the home page as requested
  const getHref = (hash: string) => (pathname === "/" ? hash : `/${hash}`);

  const navLinks = [
    { name: "Home", href: getHref("#home"), id: "home" },
    { name: "About", href: getHref("#about"), id: "about" },
    { name: "Services", href: getHref("#services"), id: "services" },
    { name: "Gallery", href: getHref("#gallery"), id: "gallery" },
    { name: "Packages", href: getHref("#packages"), id: "packages" },
    { name: "Reviews", href: getHref("#testimonials"), id: "testimonials" },
    { name: "FAQ", href: "/faq", id: "faq" },
    { name: "Contact", href: "/contact", id: "contact" },
  ];

  const handleMobileNavClick = () => {
    // Delay the DOM removal slightly so iOS Safari native smooth scroll isn't cancelled
    // The fade-out animation will run immediately, making it visually close
    setTimeout(() => {
      setMobileMenuOpen(false);
    }, 100);
  };

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-500 bg-[#FAF8F5]/95 backdrop-blur-md border-b ${
        isScrolled
          ? "shadow-[0_10px_30px_rgba(90,18,18,0.08)] border-[var(--color-gold)]/35 py-2"
          : "border-[var(--color-gold)]/15 py-2.5 sm:py-3"
      }`}
      aria-label="Main Navigation"
    >
      <div className="container mx-auto px-4 sm:px-6 md:px-10 flex justify-between items-center relative z-20 gap-3 sm:gap-4">
        {/* Brand Logo & Name */}
        <Link
          href={getHref("#home")}
          onClick={() => setMobileMenuOpen(false)}
          className="flex items-center gap-2.5 sm:gap-3.5 group shrink-0"
          aria-label={`${BUSINESS_INFO.name} Home`}
        >
          <div className="relative w-[72px] h-[72px] sm:w-20 sm:h-20 md:w-24 md:h-24 rounded-full overflow-hidden bg-black border-2 border-[var(--color-gold)] ring-2 ring-[var(--color-gold)]/20 ring-offset-2 ring-offset-[#FAF8F5] shadow-[0_6px_20px_rgba(212,175,55,0.22)] group-hover:shadow-[0_8px_25px_rgba(212,175,55,0.4)] transition-all duration-300 shrink-0">
            <Image
              src={BUSINESS_INFO.logo.src}
              alt={BUSINESS_INFO.logo.alt}
              width={192}
              height={192}
              priority
              className="w-full h-full object-cover object-[50%_8%] scale-[1.06] group-hover:scale-[1.09] transition-transform duration-500"
            />
          </div>
          <div className="flex flex-col">
            <span className="font-playfair text-[15px] sm:text-xl md:text-2xl font-bold text-gray-900 leading-none group-hover:text-[var(--color-maroon)] transition-colors whitespace-nowrap">
              {BUSINESS_INFO.name}
            </span>
            <span className="text-[10px] md:text-xs text-[var(--color-maroon)] uppercase tracking-widest font-semibold mt-1 whitespace-nowrap">
              {BUSINESS_INFO.address.city}, {BUSINESS_INFO.address.state}
            </span>
          </div>
        </Link>

        {/* Desktop Links */}
        <div className="hidden xl:flex items-center space-x-5 2xl:space-x-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className={`text-sm font-medium transition-colors relative group whitespace-nowrap ${
                activeSection === link.id
                  ? "text-[var(--color-maroon)]"
                  : "text-gray-800 hover:text-[var(--color-maroon)]"
              }`}
            >
              {link.name}
              <span
                className={`absolute -bottom-1.5 left-0 h-0.5 bg-[var(--color-gold)] transition-all duration-300 ${
                  activeSection === link.id
                    ? "w-full"
                    : "w-0 group-hover:w-full"
                }`}
              ></span>
            </Link>
          ))}
        </div>

        {/* Desktop Contact & CTA */}
        <div className="hidden xl:flex items-center gap-5 shrink-0">
          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            data-track="whatsapp-navbar"
            className="flex items-center gap-2 text-gray-800 hover:text-[#25D366] transition-colors font-medium text-sm whitespace-nowrap"
          >
            <span className="w-8 h-8 rounded-full bg-[#25D366]/15 text-[#1EBE52] flex items-center justify-center shrink-0">
              <WhatsAppIcon size={16} />
            </span>
            {BUSINESS_INFO.phoneFormatted}
          </a>
          <Link
            href="/contact"
            data-track="book-navbar-desktop"
            className="flex items-center gap-2 bg-[var(--color-gold)] hover:bg-[var(--color-gold-dark)] text-[var(--color-maroon-dark)] px-6 py-3 rounded-full font-bold transition-all shadow-[var(--shadow-luxury)] hover:shadow-[var(--shadow-luxury-hover)] hover:scale-[1.02] active:scale-[0.98] whitespace-nowrap"
            aria-label="Book Appointment"
          >
            <span>Book Now</span>
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="xl:hidden text-gray-800 focus:outline-none p-2 rounded-md hover:bg-gray-100 transition-colors z-20 shrink-0"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileMenuOpen}
        >
          {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu Backdrop */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setMobileMenuOpen(false)}
            className="fixed inset-0 bg-black/60 z-0 xl:hidden h-screen pointer-events-auto"
          />
        )}
      </AnimatePresence>

      {/* Mobile Menu Panel */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="xl:hidden bg-[#FAF8F5] border-t border-[var(--color-gold)]/30 mt-3.5 overflow-hidden relative z-10 shadow-2xl pointer-events-auto"
          >
            <div className="flex flex-col px-8 py-6 space-y-5">
              {navLinks.map((link) => {
                // If it's a hash link, use native <a> tag to guarantee browser native smooth scrolling
                if (link.href.startsWith("#")) {
                  return (
                    <a
                      key={link.name}
                      href={link.href}
                      onClick={handleMobileNavClick}
                      className={`text-xl font-playfair font-bold transition-colors block w-full py-1 ${
                        activeSection === link.id
                          ? "text-[var(--color-maroon)]"
                          : "text-gray-800 hover:text-[var(--color-maroon)]"
                      }`}
                    >
                      {link.name}
                    </a>
                  );
                }

                // For Next.js routes (/faq, /contact, /#about when on /faq)
                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    onClick={handleMobileNavClick}
                    className={`text-xl font-playfair font-bold transition-colors block w-full py-1 ${
                      activeSection === link.id
                        ? "text-[var(--color-maroon)]"
                        : "text-gray-800 hover:text-[var(--color-maroon)]"
                    }`}
                  >
                    {link.name}
                  </Link>
                );
              })}

              <Link
                href="/contact"
                onClick={handleMobileNavClick}
                data-track="book-navbar-mobile"
                className="flex items-center justify-center gap-2 bg-[var(--color-gold)] text-[var(--color-maroon-dark)] px-6 py-4 rounded-xl font-bold mt-4 shadow-[var(--shadow-luxury)] hover:bg-[var(--color-gold-dark)] transition-colors min-h-[44px] pointer-events-auto"
              >
                <span>Book Appointment</span>
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
