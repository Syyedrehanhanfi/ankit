export interface BusinessInfo {
  name: string;
  shortName: string;
  tagline: string;
  phone: string;
  phoneFormatted: string;
  phoneInternational: string;
  whatsappNumber: string;
  address: {
    plusCode: string;
    street: string;
    city: string;
    state: string;
    postalCode: string;
    country: string;
    countryCode: string;
    full: string;
  };
  whatsappDefaultMessage: string;
  googleMapsUrl: string;
  websiteUrl: string;
  instagram: string | null;
  email: string | null;
  logo: {
    src: string;
    alt: string;
  };
}

export const BUSINESS_INFO: BusinessInfo = {
  name: "Ankit Mehandi Artist",
  shortName: "Ankit",
  tagline: "Mehandi Artist",
  phone: "9548864672",
  phoneFormatted: "+91 95488 64672",
  phoneInternational: "+919548864672",
  whatsappNumber: "919548864672",
  address: {
    plusCode: "GM25+5W2",
    street: "Main Market, Krishna Nagar",
    city: "Mathura",
    state: "Uttar Pradesh",
    postalCode: "281001",
    country: "India",
    countryCode: "IN",
    full: "GM25+5W2, Main Market, Krishna Nagar, Mathura, Uttar Pradesh – 281001, India",
  },
  whatsappDefaultMessage:
    "Hi Ankit Mehandi Artist, I would like to inquire about mehndi services and booking.",
  googleMapsUrl:
    "https://www.google.com/maps/search/?api=1&query=GM25%2B5W2%2C+Main+Market%2C+Krishna+Nagar%2C+Mathura%2C+Uttar+Pradesh+281001%2C+India",
  // Placeholder domain until the production domain is finalized
  websiteUrl: "https://www.ankitmehandiartist.com",
  instagram: null,
  email: null,
  logo: {
    src: "/logo/logo.jpeg",
    alt: "Ankit Mehandi Artist Logo",
  },
};

/** Returns a formatted tel: URI for the business contact number. */
export function getTelLink(phone: string = BUSINESS_INFO.phoneInternational): string {
  return `tel:${phone}`;
}

/** Returns a WhatsApp wa.me URI with an optional pre-filled inquiry message. */
export function getWhatsAppLink(
  message: string = BUSINESS_INFO.whatsappDefaultMessage
): string {
  return `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(
    message
  )}`;
}

export const TEL_LINK = getTelLink();
export const WHATSAPP_LINK = getWhatsAppLink();
