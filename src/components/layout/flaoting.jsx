import { Phone } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";

import { getSiteData } from "@/data/site";
import "@/styles/floating-contact.css";
import { createTranslator } from "@/i18n";

export default function FloatingContact({ locale = "en" } = {}) {
  const t = createTranslator(locale);
  const { name, phone, whatsapp, messages } = getSiteData(locale);
  const whatsappNumber = whatsapp.replace(/\D/g, "");

  if (!phone && !whatsappNumber) return null;

  return (
    <nav className="floating-contact" aria-label={t("Quick contact")}>
      {phone && (
        <a
          href={`tel:${phone}`}
          className="floating-contact-link floating-contact-call"
          aria-label={t("Call {1}", name)}
        >
          <span className="floating-contact-icon" aria-hidden="true">
            <Phone size={19} />
          </span>
          <span className="floating-contact-label">{t("Call")}</span>
        </a>
      )}

      {whatsappNumber && (
        <a
          href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(messages.booking)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="floating-contact-link floating-contact-whatsapp"
          aria-label={t("Message {1} on WhatsApp", name)}
        >
          <span className="floating-contact-icon" aria-hidden="true">
            <FaWhatsapp size={23} />
          </span>
          <span className="floating-contact-label">{t("WhatsApp")}</span>
        </a>
      )}
    </nav>
  );
}
