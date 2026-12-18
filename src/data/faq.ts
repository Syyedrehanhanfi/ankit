import { BUSINESS_INFO } from "@/data/business";

export interface FAQItem {
  question: string;
  answer: string;
}

export const FAQS: FAQItem[] = [
  {
    question: "How can I book a mehndi appointment?",
    answer: `You can book an appointment by calling ${BUSINESS_INFO.phoneFormatted} or messaging ${BUSINESS_INFO.name} on WhatsApp. Share your event date, occasion, and preferred design style to check availability and confirm your slot.`,
  },
  {
    question: "How early should I book bridal mehndi?",
    answer:
      "We recommend reaching out as soon as your wedding date is finalized—especially during busy wedding seasons—so your preferred date and time slot can be reserved in advance.",
  },
  {
    question: "Do you provide engagement mehndi?",
    answer:
      "Yes, engagement mehndi designs are available, including floral, lotus, and mandala patterns suited for ring ceremonies and pre-wedding functions.",
  },
  {
    question: "Can I request customized bridal designs?",
    answer:
      "Yes, you can share inspiration references or request customized elements such as couple portraits, initials, or traditional wedding motifs. Please message on WhatsApp to discuss your custom design preferences.",
  },
  {
    question: "How can I know the pricing?",
    answer: `Pricing depends on the design intricacy, coverage area, and event requirements. Please contact ${BUSINESS_INFO.name} directly on WhatsApp or by phone at ${BUSINESS_INFO.phoneFormatted} for a personalized quote.`,
  },
  {
    question: `Where is ${BUSINESS_INFO.name} located?`,
    answer: `${BUSINESS_INFO.name} is located at ${BUSINESS_INFO.address.full}. You can click "Get Directions" in the Contact section to view the location on Google Maps.`,
  },
  {
    question: "How can I contact you?",
    answer: `You can call ${BUSINESS_INFO.phoneFormatted} directly or send a WhatsApp inquiry anytime using the buttons on this website for bookings and design questions.`,
  },
  {
    question: "Are appointment timings flexible?",
    answer: `Appointment timings are scheduled according to availability and the time needed for your selected mehndi design. Please contact ${BUSINESS_INFO.name} directly to coordinate a convenient date and time.`,
  },
];
