import siteData, { getSiteData } from "@/data/site";
import { createTranslator, translateContent } from "@/i18n";

const faqs = [
  {
    question: "How do I book a spa appointment?",
    answer:
      "Choose a treatment and share your preferred date and time with our team. We can confirm availability and pricing.",
    link: { href: "#contact", label: "Request an appointment" },
  },
  {
    question: "Where is the spa located?",
    answer: `${siteData.name} is at ${siteData.address}.`,
    link: { href: "/contact", label: "Get directions" },
  },
  {
    question: "What massages and spa treatments do you offer?",
    answer:
      "Our treatments include Thai massage, deep tissue massage, Luxury Aromatherapy Massage, Four Hands Massage, facials, Moroccan Royal Bath, and Turkish Hammam.",
    link: { href: "/services", label: "Browse all treatments" },
  },
  {
    question: "Do you offer spa treatments for two?",
    answer:
      "The Couple Signature Spa Ritual is designed for two guests. Ask what the ritual includes and whether your treatments can run at the same time.",
    link: { href: "/services/couple-signature-spa-ritual", label: "Explore the Couple Signature Spa Ritual" },
  },
  {
    question: "How can I check treatment prices and current offers?",
    answer:
      "Browse the offers page for current promotions. For an individual treatment, contact the spa to confirm the price and session length.",
    link: { href: "/offers", label: "View current offers" },
  },
];

export function getFaqs(locale) {
  const questions = translateContent(locale, faqs);
  if (locale === "ar") {
    const { name, address } = getSiteData(locale);
    questions[1].answer = createTranslator(locale)("{1} is at {2}.", name, address);
  }
  return questions;
}

export default faqs;
