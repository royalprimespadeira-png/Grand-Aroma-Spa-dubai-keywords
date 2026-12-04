import Image from "next/image";
import Link from "next/link";
import { FaWhatsapp } from "react-icons/fa";
import { Clock3, Phone, Check } from "lucide-react";
import { getSiteData } from "@/data/site";
import { createTranslator, localizePath } from "@/i18n";

export default function ServiceCard({
  locale = "en",
  service,
  phone,
  whatsapp,
}) {
  const t = createTranslator(locale);
  const whatsappNumber = whatsapp?.replace(/\D/g, "");

  const message = encodeURIComponent(
    t("Hello {1}, I am interested in {2}. Please share the pricing and availability.", getSiteData(locale).name, service.name)
  );

  return (
    <article
      id={`service-${service.id}`}
      className="group flex h-full flex-col overflow-hidden
      scroll-mt-28
      rounded-2xl border border-line
      bg-background transition-[border-color,box-shadow] duration-300 hover:border-gold
      hover:shadow-(--shadow)"
    >
      {/* Service Image */}

      <div className="relative aspect-[3/2] overflow-hidden bg-emerald">
        {service.image && (
          <Image
            src={service.image}
            alt={service.alt || ""}
            fill
            sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, (max-width: 1320px) 33vw, 400px"
            className="object-cover object-top motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-105"
          />
        )}

        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t
          from-deep-emerald/25 via-transparent to-deep-emerald/20"
        />

        {/* Category */}

        <span
          className="absolute left-4 top-4 rounded-full
          border border-champagne/60 bg-deep-emerald/90
          px-4 py-2 text-xs font-medium tracking-wide
          text-champagne backdrop-blur-md"
        >
          {service.category}
        </span>
      </div>

      {/* Card Content */}

      <div className="flex flex-1 flex-col p-6">

        <h3
          className="mb-3 text-2xl font-semibold
          text-emerald"
        >
          {service.slug ? (
            <Link
              href={localizePath(`/services/${encodeURIComponent(service.slug)}`, locale)}
              className="rounded-sm hover:underline focus-visible:outline-2 focus-visible:outline-offset-4"
            >
              {service.name}
            </Link>
          ) : (
            service.name
          )}
        </h3>

        <p
          className="mb-4 border-b border-line pb-4
          text-sm leading-7 text-foreground"
        >
          {service.description}
        </p>

        {/* Duration and Price */}

        {(service.duration || service.price) && (
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            {service.duration && (
              <div className="flex items-center gap-2 text-sm text-emerald">
                <Clock3 size={17} aria-hidden="true" />
                {service.duration}
              </div>
            )}

            {service.price && (
              <span className="font-semibold text-gold-ink">{service.price}</span>
            )}
          </div>
        )}

        {/* Service Benefits */}

        {service.benefits?.length > 0 && (
          <ul className="mb-6 space-y-3">
            {service.benefits.map((benefit) => (
              <li key={benefit} className="flex items-center gap-3 text-sm text-foreground">
                <Check size={16} className="shrink-0 text-gold-ink" aria-hidden="true" />
                {benefit}
              </li>
            ))}
          </ul>
        )}

        {/* Booking Buttons */}

        <div className="mt-auto grid grid-cols-2 gap-3">

          {phone && (
            <a
              href={`tel:${phone}`}
              aria-label={t("Call to book {1}", service.name)}
              className="flex items-center justify-center
              btn-primary gap-2 rounded-lg px-3 py-3
              text-sm font-semibold"
            >
              <Phone size={17} />
              {t("Call Now")}
            </a>
          )}

          {whatsappNumber && (
            <a
              href={`https://wa.me/${whatsappNumber}?text=${message}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t("Book {1} on WhatsApp", service.name)}
              className="flex items-center justify-center
              btn-whatsapp gap-2 rounded-lg px-3 py-3
              text-sm font-semibold"
            >
              <FaWhatsapp size={17} aria-hidden="true" />
              {t("WhatsApp")}
            </a>
          )}

          {!phone && !whatsappNumber && (
            <Link href={localizePath("/contact", locale)} className="btn-primary col-span-2 rounded-lg px-3 py-3 text-center text-sm font-semibold">
              {t("Visit the Spa")}
            </Link>
          )}

        </div>
      </div>
    </article>
  );
}
