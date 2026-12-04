import { MapPin } from "lucide-react";

import { getSiteData } from "@/data/site";
import { createTranslator } from "@/i18n";

export default function LocationSection({ locale = "en" } = {}) {
  const t = createTranslator(locale);
  const { address, name, googleMaps } = getSiteData(locale);
  const embedUrl = googleMaps.embedUrl || `https://maps.google.com/maps?${new URLSearchParams({
    q: getSiteData("en").address,
    hl: locale,
    output: "embed",
  })}`;

  return (
    <section
      id="location"
      aria-labelledby="location-heading"
      className="scroll-mt-28 border-t border-line bg-beige px-5 py-16 sm:px-8 lg:py-24"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-5">
          <div>
            <h2 id="location-heading" className="text-4xl font-semibold text-emerald md:text-5xl">
              {t("Find {1}", name)}
            </h2>
            <address className="mt-3 leading-relaxed not-italic">{address}</address>
          </div>

          <a
            href={googleMaps.directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary inline-flex min-h-12 items-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold"
          >
            <MapPin size={18} aria-hidden="true" />
            {t("Open in Google Maps")}
          </a>
        </div>

        <iframe
          className="block h-[320px] w-full rounded-2xl border border-line bg-background sm:h-[420px]"
          src={embedUrl}
          title={t("{1} location on Google Maps", name)}
          loading="lazy"
          allowFullScreen
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
    </section>
  );
}
