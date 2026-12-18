import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BUSINESS_INFO, getWhatsAppLink } from "@/data/business";
import WhatsAppIcon from "@/components/WhatsAppIcon";

interface ServiceItem {
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  objectPosition?: string;
  href?: string;
  linkLabel?: string;
}

const services: ServiceItem[] = [
  {
    title: "Bridal Mehndi",
    description:
      "Intricate full-hand and forearm bridal mehndi featuring detailed motifs, fine patterns, and graceful finishing crafted for your wedding day.",
    image: "/img/WhatsApp Image 2026-12-13 at 5.50.31 PM.jpeg",
    imageAlt:
      "Full-hand and forearm bridal mehndi design with bride and groom figures, swans, and palace domes",
    objectPosition: "object-center",
    href: "/bridal-mehndi-mathura",
    linkLabel: "Explore Bridal Mehndi in Mathura",
  },
  {
    title: "Engagement Mehndi",
    description:
      "Elegant floral, lotus, and mandala mehndi designs tailored for ring ceremonies, roka functions, and pre-wedding celebrations.",
    image: "/img/WhatsApp Image 2026-12-13 at 5.48.27 PM.jpeg",
    imageAlt:
      "Back-hand and forearm engagement mehndi design with lotus motifs, scalloped arches, and leafy finger patterns",
    objectPosition: "object-center",
    href: "/engagement-mehndi-mathura",
    linkLabel: "Explore Engagement Mehndi in Mathura",
  },
  {
    title: "Traditional Mehndi",
    description:
      "Classic Indian mehndi artistry featuring peacocks, elephants, palace domes, and heritage borders inspired by timeless wedding traditions.",
    image: "/img/WhatsApp Image 2026-12-13 at 5.48.46 PM.jpeg",
    imageAlt:
      "Traditional mehndi design on both arms featuring peacocks, palace domes, elephant motifs, and jaali patterns",
    objectPosition: "object-center",
  },
  {
    title: "Customized Portrait Mehndi",
    description:
      "Bespoke couple portraits, dulha-dulhan figures, initials, and personalized calligraphy designed to celebrate your story.",
    image: "/img/WhatsApp Image 2026-12-13 at 5.53.57 PM.jpeg",
    imageAlt:
      "Open-palm couple portrait mehndi design with lotus finger tips and patterned wrist cuff",
    objectPosition: "object-center",
    href: "/customized-mehndi-mathura",
    linkLabel: "Explore Customized & Portrait Mehndi",
  },
  {
    title: "Wedding & Special Occasion Mehndi",
    description:
      "Thoughtfully crafted mehndi for wedding ceremonies, family members, Haldi functions, and festive gatherings in Mathura.",
    image: "/img/WhatsApp Image 2026-12-13 at 5.50.33 PM.jpeg",
    imageAlt:
      "Woman displaying full-hand and forearm wedding mehndi featuring kalash, swan, and palace dome patterns",
    objectPosition: "object-[center_45%]",
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 md:py-32 bg-white relative">
      <div className="container mx-auto px-6 lg:px-12">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-20">
          <div className="flex items-center justify-center gap-3 mb-4">
            <span className="w-14 h-[1px] bg-gradient-to-r from-transparent to-[var(--color-gold)]"></span>
            <span className="w-1.5 h-1.5 rotate-45 bg-[var(--color-gold)]"></span>
            <span className="text-[var(--color-maroon)] font-semibold tracking-[0.22em] uppercase text-xs sm:text-sm">
              Our Expertise
            </span>
            <span className="w-1.5 h-1.5 rotate-45 bg-[var(--color-gold)]"></span>
            <span className="w-14 h-[1px] bg-gradient-to-l from-transparent to-[var(--color-gold)]"></span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-playfair font-bold text-gray-900 mb-6 leading-[1.15]">
            Luxury Mehndi{" "}
            <span className="text-gold-metallic italic pr-1">
              Services
            </span>
          </h2>

          <p className="text-gray-600 text-lg md:text-xl font-light leading-relaxed">
            From bridal artistry to traditional and customized designs,{" "}
            {BUSINESS_INFO.name} crafts bespoke mehndi for every celebration in{" "}
            {BUSINESS_INFO.address.city}.
          </p>
        </div>

        {/* Services Grid — centered wrap so 5 items balance cleanly on desktop */}
        <div className="flex flex-wrap justify-center gap-8 md:gap-9">
          {services.map((service, index) => {
            const whatsappHref = getWhatsAppLink(
              `Hi ${BUSINESS_INFO.name}, I would like to inquire about ${service.title} services and booking.`
            );

            return (
              <div
                key={service.title}
                className="group relative rounded-3xl overflow-hidden shadow-[0_10px_30px_rgba(90,18,18,0.06)] hover:shadow-[var(--shadow-luxury-hover)] transition-all duration-500 motion-reduce:transition-none bg-white border border-[var(--color-gold)]/25 hover:border-[var(--color-gold)]/75 flex flex-col w-full md:w-[calc(50%-1.125rem)] lg:w-[calc(33.333%-1.5rem)] hover:-translate-y-2 motion-reduce:hover:translate-y-0"
              >
                {/* Image Container */}
                <div className="relative h-64 sm:h-72 md:h-80 overflow-hidden w-full shrink-0 bg-[#1a0a0a]">
                  <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-black/5 to-transparent group-hover:opacity-75 transition-opacity duration-500 z-10" />
                  <Image
                    src={service.image}
                    alt={service.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className={`object-cover ${
                      service.objectPosition ?? "object-center"
                    } transform transition-transform duration-1000 motion-reduce:transition-none ease-out group-hover:scale-105 motion-reduce:group-hover:scale-100`}
                  />

                  {/* Number Badge */}
                  <span className="absolute top-4 left-4 z-20 px-3 py-1 rounded-full glass-dark text-[var(--color-gold-light)] font-playfair italic text-xs tracking-widest border border-[var(--color-gold)]/35">
                    0{index + 1}
                  </span>

                  {/* Decorative overlay border */}
                  <div className="absolute inset-4 border border-white/40 z-20 rounded-2xl pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </div>

                {/* Content */}
                <div className="p-6 sm:p-8 relative bg-gradient-to-b from-white to-[#FFFDF9] z-20 flex-grow flex flex-col items-center text-center">
                  {/* Gold accent line */}
                  <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-16 h-1 bg-gradient-to-r from-[var(--color-gold-dark)] via-[var(--color-gold)] to-[var(--color-gold-dark)] group-hover:w-32 transition-all duration-500 rounded-full" />

                  <h3 className="text-xl sm:text-2xl font-playfair font-bold text-gray-900 mb-3 group-hover:text-[var(--color-maroon)] transition-colors duration-300">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 text-sm sm:text-base font-light leading-relaxed flex-grow">
                    {service.description}
                  </p>

                  <div className="mt-6 sm:mt-7 flex flex-col items-center gap-3">
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-track={`whatsapp-service-${index + 1}`}
                      className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-[var(--color-cream)] border border-[var(--color-gold)]/45 text-xs sm:text-sm font-semibold text-[var(--color-maroon)] uppercase tracking-[0.12em] hover:bg-[var(--color-maroon)] hover:text-white hover:border-[var(--color-maroon)] transition-all duration-300 group/link shadow-xs min-h-[44px]"
                      aria-label={`Enquire about ${service.title} on WhatsApp`}
                    >
                      <WhatsAppIcon size={16} className="text-[#1EBE52]" />
                      <span>Inquire on WhatsApp</span>
                      <ArrowRight className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
                    </a>
                    {service.href && (
                      <Link
                        href={service.href}
                        className="text-xs sm:text-sm font-medium text-[var(--color-maroon)] hover:text-[var(--color-gold-dark)] underline underline-offset-4"
                      >
                        {service.linkLabel ?? `Explore ${service.title}`} →
                      </Link>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
