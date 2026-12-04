"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { Phone, X } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";

import { getSiteData } from "@/data/site";
import "@/styles/offer-popup.css";
import { createTranslator } from "@/i18n";

const configuredPrice = Number(process.env.NEXT_PUBLIC_SPA_OFFER_PRICE_AED?.trim() || 99);
const hasOfferPrice = Number.isFinite(configuredPrice) && configuredPrice > 0;
const seenKey = `grand-aroma-spa.offer-${configuredPrice}.seen`;

export default function OfferPopup({ locale = "en" } = {}) {
  const t = createTranslator(locale);
  const dialogRef = useRef(null);
  const site = getSiteData(locale);
  const { name, phone, whatsapp } = site;
  const offerPrice = hasOfferPrice ? new Intl.NumberFormat(site.locale, {
    style: "currency",
    currency: site.currency,
    currencyDisplay: locale === "ar" ? "symbol" : "code",
    minimumFractionDigits: 0,
  }).format(configuredPrice) : "";
  const whatsappNumber = whatsapp.replace(/\D/g, "");
  const message = encodeURIComponent(
    t("Hello {1}, I am interested in the {2} spa offer. Please share the details and availability.", name, offerPrice)
  );

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const timer = window.setTimeout(() => {
      if (document.querySelector("dialog[open]")) return;

      try {
        if (window.sessionStorage.getItem(seenKey)) return;
      } catch {
        // The offer is still available when storage is blocked.
      }

      dialog.showModal();

      try {
        window.sessionStorage.setItem(seenKey, "true");
      } catch {
        // Closing the popup still works without storage.
      }
    }, 1200);

    return () => {
      window.clearTimeout(timer);
      if (dialog.open) dialog.close();
    };
  }, []);

  if (!offerPrice || (!phone && !whatsappNumber)) return null;

  return (
    <dialog
      ref={dialogRef}
      className="offer-popup"
      aria-labelledby="offer-popup-heading"
      aria-describedby="offer-popup-price"
      onClick={(event) => {
        if (event.target === event.currentTarget) event.currentTarget.close();
      }}
    >
      <div className="offer-popup-photo" aria-hidden="true">
        <Image
          src="/images/services/spa-hero.webp"
          alt=""
          fill
          sizes="(max-width: 32rem) calc(100vw - 1.75rem), 30rem"
        />
      </div>

      <button
        type="button"
        className="offer-popup-close"
        aria-label={t("Close spa offer")}
        onClick={() => dialogRef.current?.close()}
      >
        <X size={20} aria-hidden="true" />
      </button>

      <div className="offer-popup-content">
        <h2 id="offer-popup-heading">{name}</h2>
        <p id="offer-popup-price" className="offer-popup-price">
          <span>{t("Spa offer")}</span>
          <strong>{offerPrice}</strong>
        </p>

        {(phone || whatsappNumber) && (
          <div className="offer-popup-actions">
            {phone && (
              <a className="offer-popup-call btn-primary" href={`tel:${phone}`}>
                <Phone size={18} aria-hidden="true" />
                {t("Call")}
              </a>
            )}
            {whatsappNumber && (
              <a
                className="offer-popup-whatsapp"
                href={`https://wa.me/${whatsappNumber}?text=${message}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaWhatsapp size={20} aria-hidden="true" />
                {t("WhatsApp")}
              </a>
            )}
          </div>
        )}
      </div>
    </dialog>
  );
}
