import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";

import ServiceCard from "@/components/cards/ServiceCard";
import services from "@/data/services";
import siteData from "@/data/site";
import { createTranslator, localizePath, translateContent } from "@/i18n";

export default function ServicesSection({
  locale = "en",
  title = createTranslator(locale)("Experience True Relaxation"),
  subtitle = createTranslator(locale)("Discover our carefully curated collection of Thai-inspired massage and wellness therapies."),
  limit = 6,
  featuredOnly = true,
  showViewAll = true,
  phone = siteData.phone,
  whatsapp = siteData.whatsapp,
}) {
  const t = createTranslator(locale);
  // Filter featured services

  const filteredServices = featuredOnly
    ? services.filter((service) => service.featured)
    : services;

  // Limit the number of services

  const displayedServices = translateContent(
    locale, limit === null
      ? filteredServices
      : filteredServices.slice(0, limit),
  );

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="relative overflow-hidden
      border-y border-line bg-beige py-20 lg:py-28"
    >
      {/* Background Decoration */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute
        left-0 top-0 h-96 w-96 rounded-full
        bg-gold/5 blur-[120px]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute
        bottom-0 right-0 h-96 w-96 rounded-full
        bg-gold/5 blur-[120px]"
      />

      <div
        className="services-container relative mx-auto max-w-[1320px]
        px-5 sm:px-8 lg:px-10"
      >
        {/* Section Heading */}

        <div className="mx-auto mb-14 max-w-3xl text-center">

          <div
            className="mb-5 flex items-center
            justify-center gap-3"
          >
            <span className="h-px w-10 bg-gold" />

            <Sparkles
              size={16}
              className="text-gold-ink"
            />

            <span
              className="text-xs font-semibold
              uppercase tracking-[0.25em]
              text-gold-ink"
            >
              {t("Our Signature Treatments")}
            </span>

            <span className="h-px w-10 bg-gold" />
          </div>

          <h2
            id="services-heading"
            className="services-heading mb-5 text-4xl font-semibold
            leading-tight text-balance text-emerald
            md:text-5xl lg:text-6xl"
          >
            {title}
          </h2>

          <p
            className="text-base leading-8
            text-foreground md:text-lg"
          >
            {subtitle}
          </p>

          <div
            className="mx-auto mt-6 h-[2px] w-20
            bg-gradient-to-r from-transparent
            via-gold to-transparent"
          />

        </div>

        {/* Services Grid */}

        <div
          className="grid grid-cols-1 gap-7
          md:grid-cols-2 lg:grid-cols-3"
        >
          {displayedServices.map((service) => (
            <ServiceCard locale={locale}
              key={service.id}
              service={service}
              phone={phone}
              whatsapp={whatsapp}
            />
          ))}
        </div>

        {/* View All Services Button */}

        {showViewAll && (
          <div className="mt-14 flex justify-center">

            <Link
              href={localizePath("/services", locale)}
              className="group inline-flex items-center
              btn-primary gap-3 rounded-lg px-8 py-4 font-semibold"
            >
              {t("Explore All Services")}
              <ArrowRight
                size={18}
                className="transition-transform
                group-hover:translate-x-1"
              />
            </Link>

          </div>
        )}
      </div>
    </section>
  );
}
