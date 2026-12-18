import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";
import { BUSINESS_INFO } from "@/data/business";
import { FAQS } from "@/data/faq";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/data/seo";

export const metadata: Metadata = buildPageMetadata({
  title: `Mehndi Booking FAQs in ${BUSINESS_INFO.address.city}`,
  description: `Find answers to common questions about bridal mehndi, engagement designs, customized mehndi and booking with ${BUSINESS_INFO.name} in ${BUSINESS_INFO.address.city}.`,
  canonicalPath: "/faq",
});

export default function FAQPage() {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Frequently Asked Questions", path: "/faq" },
  ]);

  return (
    <main className="flex min-h-screen flex-col items-center justify-between">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <Navbar />
      <div className="w-full pt-16">
        <FAQ isStandalonePage />
      </div>
      <Footer />
    </main>
  );
}
