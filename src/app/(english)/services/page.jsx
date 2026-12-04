import Image from "next/image";
import Link from "next/link";

import { FaWhatsapp } from "react-icons/fa";
import {
  ChevronRight,
  Phone,
  Sparkles,
} from "lucide-react";

import ServicesSection from "@/components/home/ServicesSection";
import { getSiteData } from "@/data/site";
import { createPageMetadata, getLocationSuffix } from "@/data/seo";
import { createTranslator, localizePath } from "@/i18n";

const bannerImage = "/images/services/spa-hero.webp";

function getPageCopy(locale) {
  const t = createTranslator(locale);
  const siteData = getSiteData(locale);
  const location = getLocationSuffix(locale);
  const title = t("Thai Massage & Spa Services{1}", location);
  const description =
    t("Explore traditional Thai massage, deep tissue massage, full-body massage, facials and treatments for two at {1} in {2}.", siteData.name, siteData.locality);
  return { title, description };
}

export function generateMetadata({ locale = "en" } = {}) {
  const { title, description } = getPageCopy(locale);
  return createPageMetadata({
    locale,
    path: "/services",
    title,
    description,
    keywords: ["massage services", "full body massage", "Thai massage", "deep tissue massage", "Swedish massage", "foot reflexology", "massage in Deira"],
    image: bannerImage,
    imageAlt: "Warmly lit spa treatment room",
  });
}

export default function ServicesPage({ locale = "en" } = {}) {
  const t = createTranslator(locale);
  const siteData = getSiteData(locale);
  const { title, description } = getPageCopy(locale);
  const { phone } = siteData;
  const whatsapp = siteData.whatsapp.replace(/\D/g, "");

  const message = encodeURIComponent(
    siteData.messages.whatsapp
  );

  return (
    <main className="bg-background">

      {/* Page Banner */}

      <section
        className="dark-section relative flex min-h-[420px]
        items-center justify-center overflow-hidden
        bg-gradient-to-br from-emerald via-deep-emerald
        to-deep-emerald md:min-h-[500px]"
      >
        <Image
          src={bannerImage}
          alt=""
          fill
          preload
          sizes="100vw"
          className="object-cover"
        />

        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b
          from-deep-emerald/65 via-deep-emerald/85 to-deep-emerald"
        />

        <div
          className="relative z-10 mx-auto
          max-w-4xl px-5 py-24 text-center"
        >

          <span
            className="mb-5 inline-flex items-center
            gap-2 text-xs uppercase
            tracking-[0.3em] text-champagne"
          >
            <Sparkles size={16} />
            {siteData.name}
          </span>

          <h1
            className="mb-5 text-5xl font-semibold
            text-champagne md:text-7xl"
          >
            {title}
          </h1>

          <p
            className="mx-auto mb-8 max-w-2xl
            text-base leading-8 text-ivory
            md:text-lg"
          >
            {description}
          </p>

          {/* Breadcrumb */}

          <nav
            aria-label={t("Breadcrumb")}
            className="flex items-center justify-center
            gap-3 text-sm"
          >
            <Link
              href={localizePath("/", locale)}
              className="text-muted-ivory
              transition hover:text-champagne"
            >
              {t("Home")}
            </Link>

            <ChevronRight
              size={15}
              className="text-champagne"
            />

            <span
              aria-current="page"
              className="text-champagne"
            >
              {t("Services")}
            </span>
          </nav>
        </div>
      </section>

      {/* All Services */}

      <ServicesSection locale={locale}
        title={t("Body Massage and Wellness Treatments")}
        subtitle={t("Choose a treatment at our {1} massage spa, from hot stone and aromatherapy massage to body scrubs and facials.", siteData.locality)}
        featuredOnly={false}
        limit={null}
        showViewAll={false}
      />

      {/* Booking CTA */}

      <section className="px-5 py-16 lg:py-24">

        <div
          className="dark-section relative mx-auto max-w-6xl
          overflow-hidden rounded-3xl
          border border-champagne/40 px-6 py-16
          text-center md:px-12"
        >

          <div
            aria-hidden="true"
            className="absolute left-1/2 top-0
            h-48 w-96 -translate-x-1/2
            bg-gold/10 blur-[100px]"
          />

          <div className="relative">

            <span
              className="text-xs uppercase
              tracking-[0.25em] text-champagne"
            >
              {t("Your Wellness Journey Begins Here")}
            </span>

            <h2
              className="mb-5 mt-4 text-4xl
              font-semibold text-champagne
              md:text-5xl"
            >
              {t("Ready to Relax & Rejuvenate?")}
            </h2>

            <p
              className="mx-auto mb-8 max-w-xl
              leading-8 text-muted-ivory"
            >
              {t("Find {1} in {2} and check the address and appointment information before you visit.", siteData.name, siteData.locality)}
            </p>

            <div
              className="flex flex-wrap
              justify-center gap-4"
            >

              {phone && (
                <a
                  href={`tel:${phone}`}
                  className="inline-flex items-center
                  btn-primary gap-3 rounded-lg px-8 py-4 font-semibold"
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
                  className="inline-flex items-center
                  btn-whatsapp gap-3 rounded-lg px-8 py-4 font-semibold"
                >
                  <FaWhatsapp size={19} aria-hidden="true" />
                  {t("WhatsApp Booking")}
                </a>
              )}

              {!phone && !whatsapp && (
                <Link href={localizePath("/contact", locale)} className="btn-primary rounded-lg px-8 py-4 font-semibold">
                  {t("Address & Directions")}
                </Link>
              )}

            </div>

          </div>
        </div>
      </section>

    </main>
  );
}
