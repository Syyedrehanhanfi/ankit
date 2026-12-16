import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";
import { BUSINESS_INFO } from "@/data/business";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description: `Answers to common questions about booking bridal, engagement, and customized mehndi appointments with ${BUSINESS_INFO.name} in ${BUSINESS_INFO.address.city}.`,
  alternates: {
    canonical: "/faq",
  },
};

export default function FAQPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-between">
      <Navbar />
      <div className="w-full pt-16">
        <FAQ />
      </div>
      <Footer />
    </main>
  );
}
