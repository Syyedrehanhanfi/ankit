import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import { BUSINESS_INFO } from "@/data/business";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/data/seo";

export const metadata: Metadata = buildPageMetadata({
  title: `Contact ${BUSINESS_INFO.name} in Krishna Nagar, ${BUSINESS_INFO.address.city}`,
  description: `Contact ${BUSINESS_INFO.name} in Krishna Nagar, ${BUSINESS_INFO.address.city} for bridal, engagement, traditional and customized mehndi bookings. Call or WhatsApp to enquire.`,
  canonicalPath: "/contact",
  absoluteTitle: true,
});

export default function ContactPage() {
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Contact & Booking", path: "/contact" },
  ]);

  return (
    <main className="flex min-h-screen flex-col items-center justify-between">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <Navbar />
      <div className="w-full pt-16">
        <Contact isStandalonePage />
      </div>
      <Footer />
    </main>
  );
}
