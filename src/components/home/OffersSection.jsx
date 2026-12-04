import Link from "next/link";
import { ArrowRight, Gift, Sparkles } from "lucide-react";

import OfferCard from "@/components/cards/OfferCard";
import offers from "@/data/offers";
import siteData, { getSiteData, getSpaDate } from "@/data/site";
import "@/styles/offer.css";
import { createTranslator, localizePath, translateContent } from "@/i18n";

function OfferCards({ locale = "en", limit, featuredOnly, showViewAll, phone, whatsapp }) {
  const t = createTranslator(locale);
  let eligibleOffers = offers.filter(
    (offer) => offer.active && (!featuredOnly || offer.featured)
  );

  if (eligibleOffers.some((offer) => offer.validUntil)) {
    const today = getSpaDate();

    eligibleOffers = eligibleOffers.filter(
      (offer) => !offer.validUntil || offer.validUntil >= today
    );
  }

  const displayedOffers = translateContent(locale, limit === null ? eligibleOffers : eligibleOffers.slice(0, limit));

  if (displayedOffers.length === 0) {
    return (
      <div className="offers-empty">
        <Gift size={45} aria-hidden="true" />
        <h3>{t("New Offers Coming Soon")}</h3>
        <p>{t("Contact {1} to enquire about our latest wellness packages.", getSiteData(locale).name)}</p>
        <Link href={localizePath("/contact", locale)} className="offers-view-btn">
          {t("Contact Us")}
          <ArrowRight size={18} aria-hidden="true" />
        </Link>
      </div>
    );
  }

  return (
    <>
      <div className="offers-grid">
        {displayedOffers.map((offer) => (
          <OfferCard locale={locale}
            key={offer.id}
            offer={offer}
            phone={phone}
            whatsapp={whatsapp}
          />
        ))}
      </div>

      {showViewAll && (
        <div className="offers-view-wrapper">
          <Link href={localizePath("/offers", locale)} className="offers-view-btn">
            {t("Explore All Offers")}
            <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
      )}
    </>
  );
}

export default function OffersSection({
  locale = "en",
  title = createTranslator(locale)("Luxury Experiences, Exclusive Offers"),
  subtitle = createTranslator(locale)("Discover our wellness packages at {1}.", getSiteData(locale).name),
  limit = 3,
  featuredOnly = true,
  showViewAll = true,
  phone = siteData.phone,
  whatsapp = siteData.whatsapp,
}) {
  const t = createTranslator(locale);
  return (
    <section
      id="offers"
      className="offers-section"
      aria-labelledby="offers-heading"
    >

      {/* Decorative Background */}

      <div
        className="offers-glow offers-glow-left"
        aria-hidden="true"
      />

      <div
        className="offers-glow offers-glow-right"
        aria-hidden="true"
      />

      <div className="offers-container">

        {/* Section Heading */}

        <div className="offers-heading">

          <div className="offers-subheading">

            <span />

            <Sparkles size={17} />

            <p>{t("Exclusive Wellness Packages")}</p>

            <span />

          </div>

          <h2 id="offers-heading">
            {title}
          </h2>

          <p className="offers-heading-description">
            {subtitle}
          </p>

          <div className="offers-heading-line" />

        </div>

        <OfferCards locale={locale}
          limit={limit}
          featuredOnly={featuredOnly}
          showViewAll={showViewAll}
          phone={phone}
          whatsapp={whatsapp}
        />

      </div>
    </section>
  );
}
