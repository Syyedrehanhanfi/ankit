import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import FloatingWidgets from "@/components/FloatingWidgets";
import { BUSINESS_INFO } from "@/data/business";
import {
  DEFAULT_OG_IMAGE,
  OG_IMAGE_PATH,
  buildLocalBusinessJsonLd,
} from "@/data/seo";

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

const HOME_URL = `${BUSINESS_INFO.websiteUrl}/`;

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
  openGraph: {
    title: `${BUSINESS_INFO.name} | Bridal & Occasion Mehndi in ${BUSINESS_INFO.address.city}`,
    description: `Celebrate your special occasions with bridal, engagement, traditional, and customized mehndi designs by ${BUSINESS_INFO.name} in ${BUSINESS_INFO.address.city}.`,
    url: HOME_URL,
    siteName: BUSINESS_INFO.name,
    images: [DEFAULT_OG_IMAGE],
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
  const jsonLd = buildLocalBusinessJsonLd();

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
        <div className="min-h-screen flex-1">{children}</div>
        <FloatingWidgets />
      </body>
    </html>
  );
}
