import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import FloatingWidgets from "@/components/FloatingWidgets";
import IntroDoorAnimation from "@/components/IntroDoorAnimation";
import { BUSINESS_INFO } from "@/data/business";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const OG_IMAGE_PATH = "/img/WhatsApp Image 2026-12-13 at 5.53.57 PM.jpeg";
const OG_IMAGE_URL = `${BUSINESS_INFO.websiteUrl}/img/WhatsApp%20Image%202026-12-13%20at%205.53.57%20PM.jpeg`;

export const metadata: Metadata = {
  metadataBase: new URL(BUSINESS_INFO.websiteUrl),
  title: {
    default: `${BUSINESS_INFO.name} | Bridal & Occasion Mehndi in ${BUSINESS_INFO.address.city}`,
    template: `%s | ${BUSINESS_INFO.name}`,
  },
  description: `Bridal, engagement, traditional, and customized portrait mehndi designs by ${BUSINESS_INFO.name} in ${BUSINESS_INFO.address.street}, ${BUSINESS_INFO.address.city}, ${BUSINESS_INFO.address.state}.`,
  keywords: [
    BUSINESS_INFO.name,
    `Mehndi Artist in ${BUSINESS_INFO.address.city}`,
    `Bridal Mehndi ${BUSINESS_INFO.address.city}`,
    `Engagement Mehndi ${BUSINESS_INFO.address.city}`,
    "Traditional Mehndi Designs",
    "Customized Portrait Mehndi",
    "Krishna Nagar Mathura Mehndi Artist",
  ],
  authors: [{ name: BUSINESS_INFO.name }],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: `${BUSINESS_INFO.name} | Bridal & Occasion Mehndi in ${BUSINESS_INFO.address.city}`,
    description: `Celebrate your special occasions with bridal, engagement, traditional, and customized mehndi designs by ${BUSINESS_INFO.name} in ${BUSINESS_INFO.address.city}.`,
    url: BUSINESS_INFO.websiteUrl,
    siteName: BUSINESS_INFO.name,
    images: [
      {
        url: OG_IMAGE_PATH,
        width: 1600,
        height: 1200,
        alt: `Bridal mehndi design by ${BUSINESS_INFO.name} in ${BUSINESS_INFO.address.city}`,
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${BUSINESS_INFO.name} | Bridal & Occasion Mehndi in ${BUSINESS_INFO.address.city}`,
    description: `Bridal, engagement, traditional, and customized portrait mehndi designs by ${BUSINESS_INFO.name} in ${BUSINESS_INFO.address.city}, ${BUSINESS_INFO.address.state}.`,
    images: [OG_IMAGE_PATH],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: BUSINESS_INFO.name,
    image: OG_IMAGE_URL,
    logo: `${BUSINESS_INFO.websiteUrl}${BUSINESS_INFO.logo.src}`,
    "@id": BUSINESS_INFO.websiteUrl,
    url: BUSINESS_INFO.websiteUrl,
    telephone: BUSINESS_INFO.phoneInternational,
    hasMap: BUSINESS_INFO.googleMapsUrl,
    address: {
      "@type": "PostalAddress",
      streetAddress: `${BUSINESS_INFO.address.plusCode}, ${BUSINESS_INFO.address.street}`,
      addressLocality: BUSINESS_INFO.address.city,
      addressRegion: BUSINESS_INFO.address.state,
      postalCode: BUSINESS_INFO.address.postalCode,
      addressCountry: BUSINESS_INFO.address.countryCode,
    },
  };

  return (
    <html
      lang="en"
      className={`${inter.variable} ${playfair.variable} h-full antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full w-full overflow-x-hidden flex flex-col font-sans">
        <IntroDoorAnimation />
        <div className="min-h-screen flex-1">{children}</div>
        <FloatingWidgets />
      </body>
    </html>
  );
}
