import Image from "next/image";
import Link from "next/link";

import { FaWhatsapp } from "react-icons/fa";
import {
  ChevronRight,
  Sparkles,
  Phone,
  MapPin,
} from "lucide-react";

import ContactSection from "@/components/home/ContactSection";

import { getSiteData } from "@/data/site";
import { createPageMetadata } from "@/data/seo";
import { createTranslator, localizePath, translateContent } from "@/i18n";

const defaultSite = getSiteData("en");
const whatsappNumber = defaultSite.whatsapp.replace(/\D/g, "");
const hasBookingContact = Boolean(whatsappNumber || defaultSite.phone || defaultSite.alternatePhone || defaultSite.email);

// SEO Metadata

export function generateMetadata({ locale = "en" } = {}) {
  const t = createTranslator(locale);
  const siteData = getSiteData(locale);
  const title = t("Contact & Directions to Our Spa in {1}", siteData.locality);
  const description =
    t("Find {1} at {2}. Get directions to our Deira massage center and check appointment information.", siteData.name, siteData.address);
  return createPageMetadata({
    locale,
    path: "/contact",
    title,
    description,
    keywords: ["massage center", "massage booking", t("spa in Deira"), siteData.streetAddress, siteData.locality],
    image: siteData.contact.banner,
    imageAlt: t("Warmly lit spa treatment room"),
  });
}


// Frequently Asked Questions

const faqs = [
  {
    id: 1,
    question: "How can I book an appointment?",
    answer: whatsappNumber
      ? "Complete the appointment enquiry form on this page to send a request via WhatsApp."
      : hasBookingContact
        ? "Use the contact details above to ask about availability and request an appointment."
        : "Our spa address and directions are listed above. Online booking details are pending.",
  },
  {
    id: 2,
    question: "Can I book a same-day or walk-in massage in Deira?",
    answer:
      "Check opening hours and appointment availability before travelling for a same-day session or walk-in massage.",
  },
  {
    id: 3,
    question: "How can I check massage prices?",
    answer:
      "Visit our services and offers pages or contact our team for current treatment prices and packages.",
  },
  {
    id: 4,
    question: "Do I need to book in advance?",
    answer:
      "Advance appointment enquiries are recommended so our team can confirm your preferred session.",
  },
];


// Main Contact Page

export default function ContactPage({ locale = "en" } = {}) {
  const t = createTranslator(locale);
  const siteData = getSiteData(locale);
  const hasContactActions =
    siteData.phone || whatsappNumber || siteData.googleMaps.directionsUrl;

  const bookingMessage = encodeURIComponent(
    t("Hello {1}, I would like to enquire about a spa appointment.", siteData.name)
  );

  return (
    <main className="contact-page">

      {/* Breadcrumb Structured Data */}

      {siteData.siteUrl && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",

              "@type": "BreadcrumbList",

              itemListElement: [
                {
                  "@type": "ListItem",

                  position: 1,

                  name: t("Home"),

                  item: new URL(
                    localizePath("/", locale),
                    siteData.siteUrl
                  ).href,
                },

                {
                  "@type": "ListItem",

                  position: 2,

                  name: t("Contact"),

                  item: new URL(
                    localizePath("/contact", locale),
                    siteData.siteUrl
                  ).href,
                },
              ],
            }).replace(/</g, "\\u003c"),
          }}
        />
      )}

      {/* Contact Hero Banner */}

      <section className="contact-page-banner dark-section">

        <Image
          src={siteData.contact.banner}
          alt=""
          fill
          preload
          sizes="100vw"
          className="contact-banner-image"
        />

        <div className="contact-banner-overlay" aria-hidden="true" />

        <div className="contact-banner-content">

          <div className="contact-subheading">

            <span />

            <Sparkles size={18} aria-hidden="true" />

            <p>{siteData.name}</p>

            <span />

          </div>

          <h1>{t("Visit Our Spa in {1}", siteData.locality)}</h1>

          <p className="contact-banner-description">
            {t("Find our massage center on {1}. Get directions and check appointment information before you visit.", siteData.streetAddress)}
          </p>

          <nav
            className="contact-breadcrumb"
            aria-label={t("Breadcrumb")}
          >

            <Link href={localizePath("/", locale)}>{t("Home")}</Link>

            <ChevronRight size={16} aria-hidden="true" />

            <span aria-current="page">
              {t("Contact")}
            </span>

          </nav>

        </div>

      </section>

      {/* Main Contact Section */}

      <ContactSection locale={locale} />

      {/* FAQ Section */}

      <section className="contact-faq-section">

        <div className="contact-faq-container">

          <div className="contact-heading">

            <div className="contact-subheading">

              <span />

              <p>{t("Need More Information?")}</p>

              <span />

            </div>

            <h2>{t("Frequently Asked Questions")}</h2>

          </div>

          <div className="contact-faq-list">

            {translateContent(locale, faqs).map((faq) => (

              <details
                key={faq.id}
                className="contact-faq-item"
              >

                <summary>

                  {faq.question}

                  <ChevronRight size={20} aria-hidden="true" />

                </summary>

                <p>{faq.answer}</p>

              </details>

            ))}

          </div>

        </div>

      </section>

      {/* Final CTA */}

      {hasContactActions && (
        <section className="contact-cta-section">
          <div className="contact-cta dark-section">
            <h2>{t("Your Moment of Relaxation Awaits")}</h2>
            <p>
              {t("Take a break from your busy routine and discover a peaceful wellness experience at {1}.", siteData.name)}
            </p>

            <div className="contact-cta-buttons">
              {siteData.phone && (
                <a href={`tel:${siteData.phone}`} className="contact-call-btn btn-primary">
                  <Phone size={19} aria-hidden="true" />
                  {t("Call Now")}
                </a>
              )}

              {whatsappNumber && (
                <a
                  href={`https://wa.me/${whatsappNumber}?text=${bookingMessage}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-whatsapp-btn"
                >
                  <FaWhatsapp size={19} aria-hidden="true" />
                  {t("WhatsApp Booking")}
                </a>
              )}

              {siteData.googleMaps.directionsUrl && (
                <a
                  href={siteData.googleMaps.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-direction-btn"
                >
                  <MapPin size={19} aria-hidden="true" />
                  {t("Get Directions")}
                </a>
              )}
            </div>
          </div>
        </section>
      )}

    </main>
  );
}
