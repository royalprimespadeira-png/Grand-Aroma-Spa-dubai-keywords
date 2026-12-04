import Image from "next/image";
import Link from "next/link";
import { FaWhatsapp } from "react-icons/fa";
import { CalendarDays, Check, Clock3, Phone } from "lucide-react";
import siteData, { getSiteData } from "@/data/site";
import { createTranslator, localizePath } from "@/i18n";

export default function OfferCard({
  locale = "en",
  offer,
  phone = siteData.phone,
  whatsapp = siteData.whatsapp,
}) {
  const t = createTranslator(locale);
  const site = getSiteData(locale);
  const hasOfferPrice =
    Number.isFinite(offer.offerPrice) && offer.offerPrice >= 0;
  const hasOriginalPrice =
    Number.isFinite(offer.originalPrice) && offer.originalPrice > 0;
  const savings =
    hasOfferPrice && hasOriginalPrice
      ? Math.max(0, offer.originalPrice - offer.offerPrice)
      : 0;
  const discount = savings > 0
    ? Math.round((savings / offer.originalPrice) * 100)
    : 0;

  const discountLabel = discount > 0 ? t("{1}% off", discount) : offer.discountLabel;

  const formatPrice = (price) =>
    new Intl.NumberFormat(site.locale, {
      style: "currency",
      currency: offer.currency || site.currency,
      currencyDisplay: "code",
    }).format(price);

  const phoneNumber = phone?.trim();
  const whatsappNumber = whatsapp?.replace(/\D/g, "");
  const message = encodeURIComponent(
    [
      t("Hello {1}, I am interested in your {2}.", site.name, offer.title),
      offer.duration && t("Duration: {1}", offer.duration),
      hasOfferPrice && t("Offer Price: {1}", formatPrice(offer.offerPrice)),
      t("Please confirm availability and booking details."),
    ]
      .filter(Boolean)
      .join("\n\n")
  );
  const bookingActions = [
    {
      label: t("Call"),
      ariaLabel: t("Call to book {1}", offer.title),
      className: "offer-call-btn btn-primary",
      href: phoneNumber && `tel:${phoneNumber}`,
      icon: Phone,
    },
    {
      label: t("WhatsApp"),
      ariaLabel: t("Book {1} on WhatsApp", offer.title),
      className: "offer-whatsapp-btn",
      href: whatsappNumber && `https://wa.me/${whatsappNumber}?text=${message}`,
      icon: FaWhatsapp,
      external: true,
    },
  ].filter(({ href }) => href);

  const validUntilDate = offer.validUntil
    ? new Date(`${offer.validUntil}T00:00:00+04:00`)
    : null;
  const validUntilLabel =
    validUntilDate && !Number.isNaN(validUntilDate.getTime())
      ? validUntilDate.toLocaleDateString(site.locale, {
          timeZone: site.timeZone,
          day: "numeric",
          month: "long",
          year: "numeric",
        })
      : null;
  const hasDetails =
    offer.poster || offer.description || offer.features?.length || hasOfferPrice || validUntilLabel;

  return (
    <article className="offer-card">
      <div className={`offer-card-image${offer.poster ? " offer-card-poster" : ""}`}>
        {offer.image && (
          <Image
            src={offer.image}
            alt={offer.imageAlt || ""}
            fill
            sizes="(max-width: 679px) 92vw, (max-width: 959px) 46vw, 400px"
            className="offer-card-photo"
          />
        )}
        {!offer.poster && <div className="offer-image-overlay" aria-hidden="true" />}

        {offer.category && (
          <span className="offer-category">{offer.category}</span>
        )}

        {discountLabel && (
          <span className="offer-discount">{discountLabel}</span>
        )}

        {!offer.poster && (
          <div className="offer-card-caption">
            <h3 className="offer-card-title">{offer.title}</h3>
            {offer.duration && (
              <span className="offer-duration">
                <Clock3 size={15} aria-hidden="true" />
                {offer.duration}
              </span>
            )}
          </div>
        )}
      </div>

      {hasDetails && (
        <div className="offer-card-content">
          {offer.poster && <h3 className="offer-card-title">{offer.title}</h3>}
          {offer.description && <p className="offer-description">{offer.description}</p>}

          {offer.features?.length > 0 && (
            <ul className="offer-features">
              {offer.features.map((feature) => (
                <li key={feature}>
                  <Check size={16} aria-hidden="true" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          )}

          {hasOfferPrice && (
            <div className="offer-pricing">
              <div>
                <span className="offer-price-label">{t("Special Offer Price")}</span>
                <div className="offer-price-row">
                  <span className="offer-current-price">{formatPrice(offer.offerPrice)}</span>
                  {savings > 0 && (
                    <del className="offer-original-price">{formatPrice(offer.originalPrice)}</del>
                  )}
                </div>
              </div>
              {savings > 0 && (
                <span className="offer-saving">{t("Save") + " "}{formatPrice(savings)}</span>
              )}
            </div>
          )}

          {validUntilLabel && (
            <div className="offer-validity">
              <CalendarDays size={16} aria-hidden="true" />
              <span>{t("Valid until") + " "}{validUntilLabel}</span>
            </div>
          )}
        </div>
      )}

      <div className="offer-card-buttons">
        {bookingActions.length > 0 ? (
          bookingActions.map(({ label, ariaLabel, className, href, icon: Icon, external }) => (
            <a
              key={label}
              href={href}
              className={className}
              aria-label={ariaLabel}
              target={external ? "_blank" : undefined}
              rel={external ? "noopener noreferrer" : undefined}
            >
              <Icon size={17} aria-hidden="true" />
              {label}
            </a>
          ))
        ) : (
          <Link href={localizePath("/contact", locale)} className="offer-call-btn btn-primary">{t("Visit the Spa")}</Link>
        )}
      </div>
    </article>
  );
}
