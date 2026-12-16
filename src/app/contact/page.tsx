import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import { BUSINESS_INFO } from "@/data/business";

export const metadata: Metadata = {
  title: "Contact & Booking",
  description: `Contact ${BUSINESS_INFO.name} at ${BUSINESS_INFO.phoneFormatted} or visit ${BUSINESS_INFO.address.full} to book bridal and occasion mehndi appointments.`,
  alternates: {
    canonical: "/contact",
  },
};

export default function ContactPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-between">
      <Navbar />
      <div className="w-full pt-16">
        <Contact />
      </div>
      <Footer />
    </main>
  );
}
