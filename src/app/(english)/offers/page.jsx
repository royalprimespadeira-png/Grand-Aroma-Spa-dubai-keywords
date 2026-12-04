import Link from "next/link";

import { FaWhatsapp } from "react-icons/fa";
import {
  ChevronRight,
  Sparkles,
  Phone,
  Gift,
  ShieldCheck,
  CalendarCheck,
  Flower2,
} from "lucide-react";

import OffersSection from "@/components/home/OffersSection";
import offers from "@/data/offers";
import { getSiteData } from "@/data/site";
import { createPageMetadata, getLocationSuffix } from "@/data/seo";
import { createTranslator, localizePath, translateContent } from "@/i18n";

// SEO Metadata

function getPageCopy(locale) {
  const t = createTranslator(locale);
  const siteData = getSiteData(locale);
  const location = getLocationSuffix(locale);
  const title = t("Spa Deals & Couples Massage Packages{1}", location);
  const description =
    t("Explore spa deals, couples massage packages and membership offers at {1} in {2}. Check what each package includes before booking.", siteData.name, siteData.locality);
  return { title, description };
}

export function generateMetadata({ locale = "en" } = {}) {
  const { title, description } = getPageCopy(locale);
  return createPageMetadata({
    locale,
    path: "/offers",
    title,
    description,
    keywords: ["spa deals", "massage offers", "couples spa packages", "couples massage", "massage packages in Deira"],
    image: offers[0]?.image,
    imageAlt: offers[0]?.imageAlt,
  });
}


// Offer Benefits Data

const offerBenefits = [
  {
    id: 1,
    icon: Gift,
    title: "Exclusive Packages",
    description:
      "Explore special wellness packages and seasonal promotions.",
  },
  {
    id: 2,
    icon: Flower2,
    title: "Relaxing Experiences",
    description:
      "Discover Thai-inspired massage and personalized wellness treatments.",
  },
  {
    id: 3,
    icon: ShieldCheck,
    title: "Comfort First",
    description:
      "Choose treatments according to your relaxation and comfort preferences.",
  },
  {
    id: 4,
    icon: CalendarCheck,
    title: "Deira Location",
    description: "Find the spa on {1} in {2}.",
  },
];


// Frequently Asked Questions

const faqs = [
  {
    question: "How can I book a spa offer?",
    answer:
      "Choose a package and check the contact page for appointment information and directions.",
  },
  {
    question: "Are all spa offers available every day?",
    answer:
      "Offer availability depends on the package terms and appointment availability. Please confirm before booking.",
  },
  {
    question: "Can I combine multiple offers?",
    answer:
      "Please contact our team to confirm whether multiple offers can be combined.",
  },
  {
    question: "Do I need an advance appointment?",
    answer:
      "Advance appointment enquiries are recommended so the team can confirm your preferred session time.",
  },
];


// Main Offers Page

export default function OffersPage({ locale = "en" } = {}) {
  const t = createTranslator(locale);
  const siteData = getSiteData(locale);
  const { title, description } = getPageCopy(locale);
  const { name: siteName, siteUrl } = siteData;
  const { phone } = siteData;
  const whatsapp = siteData.whatsapp.replace(/\D/g, "");

  const message = encodeURIComponent(
    t("Hello {1}, I would like to know about your current spa offers and wellness packages.", siteData.name)
  );

  return (
    <main className="offers-page">

      {/* Breadcrumb Structured Data */}

      {siteUrl && (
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
                  item: new URL(localizePath("/", locale), siteUrl).href,
                },
                {
                  "@type": "ListItem",
                  position: 2,
                  name: t("Offers"),
                  item: new URL(localizePath("/offers", locale), siteUrl).href,
                },
              ],
            }).replace(/</g, "\\u003c"),
          }}
        />
      )}

      {/* Hero Banner */}

      <section className="offers-page-banner dark-section">

        <div className="offers-banner-overlay" />

        <div className="offers-banner-content">

          <div className="offers-subheading">

            <span />

            <Sparkles size={18} />

            <p>{siteData.name}</p>

            <span />

          </div>

          <h1>{title}</h1>

          <p className="offers-banner-description">
            {description}
          </p>

          {/* Breadcrumb */}

          <nav
            className="offers-breadcrumb"
            aria-label={t("Breadcrumb")}
          >

            <Link href={localizePath("/", locale)}>{t("Home")}</Link>

            <ChevronRight size={16} />

            <span aria-current="page">{t("Offers")}</span>

          </nav>

        </div>
      </section>

      {/* All Active Offers */}

      <OffersSection locale={locale}
        title={t("Spa Membership and Couples Massage Offers")}
        subtitle={t("Review the inclusions, terms and appointment availability for each spa package before booking.")}
        limit={null}
        featuredOnly={false}
        showViewAll={false}
      />

      {/* Why Choose Our Offers */}

      <section className="offers-benefits-section">

        <div className="offers-container">

          <div className="offers-heading">

            <div className="offers-subheading">
              <span />
              <p>{t("The {1} Experience", siteData.name)}</p>
              <span />
            </div>

            <h2>{t("More Than Just Relaxation")}</h2>

            <p className="offers-heading-description">
              {t("Discover thoughtful wellness experiences with convenient appointment enquiries.")}
            </p>

          </div>

          <div className="offers-benefits-grid">

            {offerBenefits.map((benefit) => {
              const Icon = benefit.icon;

              return (
                <article
                  key={benefit.id}
                  className="offers-benefit-card"
                >

                  <div className="offers-benefit-icon">
                    <Icon size={30} />
                  </div>

                  <h3>{t(benefit.title)}</h3>

                  <p>{t(benefit.description, siteData.streetAddress, siteData.locality)}</p>

                </article>
              );
            })}

          </div>
        </div>
      </section>

      {/* FAQ Section */}

      <section className="offers-faq-section">

        <div className="offers-faq-container">

          <div className="offers-heading">

            <div className="offers-subheading">
              <span />
              <p>{t("Need More Information?")}</p>
              <span />
            </div>

            <h2>{t("Frequently Asked Questions")}</h2>

          </div>

          <div className="offers-faq-list">

            {translateContent(locale, faqs).map((faq) => (

              <details
                key={faq.question}
                className="offers-faq-item"
              >

                <summary>

                  {faq.question}

                  <ChevronRight size={20} />

                </summary>

                <p>{faq.answer}</p>

              </details>

            ))}

          </div>
        </div>
      </section>

      {/* Final Booking CTA */}

      <section className="offers-cta-section">

        <div className="offers-cta dark-section">

          <Sparkles size={35} />

          <span>{t("Your Wellness Journey Starts Here")}</span>

          <h2>{t("Ready for Your Moment of Relaxation?")}</h2>

          <p>
            {t("Contact {1} to discover our latest wellness packages and request your preferred appointment.", siteData.name)}
          </p>

          <div className="offers-cta-buttons">

            {phone && (
              <a
                href={`tel:${phone}`}
                className="offer-call-btn btn-primary"
              >
                <Phone size={19} />
                {t("Call Now")}
              </a>
            )}

            {whatsapp && (
              <a
                href={`https://wa.me/${whatsapp}?text=${message}`}
                target="_blank"
                rel="noopener noreferrer"
                className="offer-whatsapp-btn"
              >
                <FaWhatsapp size={19} aria-hidden="true" />
                {t("WhatsApp Booking")}
              </a>
            )}

            {!phone && !whatsapp && (
              <Link
                href={localizePath("/contact", locale)}
                className="offer-call-btn btn-primary"
              >
                {t("Address & Directions")}
              </Link>
            )}

          </div>

        </div>
      </section>

    </main>
  );
}
