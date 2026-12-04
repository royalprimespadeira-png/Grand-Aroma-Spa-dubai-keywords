import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { FaWhatsapp } from "react-icons/fa";
import {
  Phone,
  Clock3,
  ChevronRight,
  CheckCircle2,
  Sparkles,
  ArrowLeft,
  ArrowRight,
  ShieldCheck,
  HeartHandshake,
  Flower2,
} from "lucide-react";

import services from "@/data/services";
import { getSiteData } from "@/data/site";
import ServiceCard from "@/components/cards/ServiceCard";
import { createPageMetadata, getLocationSuffix, getSiteUrl } from "@/data/seo";
import { createTranslator, localizePath, translateContent } from "@/i18n";

const legacyServiceSlugs = new Map([
  ["B2B Massage", "body-to-body-massage"],
  ["Sandwich Massage", "sandwich-massage"],
]);

export const dynamicParams = false;

// Generate static pages for all services

export function generateStaticParams() {
  return [...services.map(({ slug }) => slug), ...legacyServiceSlugs.keys()]
    .map((slug) => ({ slug }));
}

// Find service by slug

function getService(slug) {
  try {
    const decodedSlug = decodeURIComponent(slug);
    const canonicalSlug = legacyServiceSlugs.get(decodedSlug) ?? decodedSlug;
    return services.find((service) => service.slug === canonicalSlug);
  } catch {
    return undefined;
  }
}

// Dynamic SEO Metadata

export async function generateMetadata({ params, locale = "en" }) {
  const t = createTranslator(locale);
  const siteData = getSiteData(locale);
  const { name: siteName } = siteData;
  const { slug } = await params;
  const service = translateContent(locale, getService(slug));

  if (!service) {
    return { title: t("Service Not Found"), robots: { index: false, follow: false } };
  }

  const location = getLocationSuffix(locale);

  return createPageMetadata({
    locale,
    path: `/services/${encodeURIComponent(service.slug)}`,
    title: `${service.name}${location}`,
    description: t("Explore {1} at {2} in {3}. {4}", service.name, siteName, siteData.locality, service.description),
    keywords: [service.name, ...(service.keywords ?? []), "spa appointment"],
    image: service.image,
    imageAlt: service.alt,
  });
}

// Reusable Booking Buttons

function BookingButtons({ locale, serviceName }) {
  const t = createTranslator(locale);
  const { name: siteName, phone, whatsapp } = getSiteData(locale);
  const whatsappNumber = whatsapp.replace(/\D/g, "");

  const message = encodeURIComponent(
    t("Hello {1}, I would like to book {2}. Please share the pricing and available appointment timings.", siteName, serviceName)
  );

  return (
    <div className="flex flex-wrap gap-4">

      {phone && (
        <a
          href={`tel:${phone}`}
          className="inline-flex flex-1 items-center
          justify-center gap-3 rounded-lg
          btn-primary px-6 py-4 font-semibold"
        >
          <Phone size={19} />
          {t("Call Now")}
        </a>
      )}

      {whatsappNumber && (
        <a
          href={`https://wa.me/${whatsappNumber}?text=${message}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex flex-1 items-center
          justify-center gap-3 rounded-lg
          btn-whatsapp px-6 py-4 font-semibold"
        >
          <FaWhatsapp size={19} aria-hidden="true" />
          {t("WhatsApp")}
        </a>
      )}

      {!phone && !whatsappNumber && (
        <Link
          href={localizePath("/contact", locale)}
          className="btn-primary rounded-lg px-6 py-4 font-semibold"
        >
          {t("Address & Directions")}
        </Link>
      )}

    </div>
  );
}

// Features Data

const features = [
  {
    id: 1,
    icon: Flower2,
    title: "Peaceful Environment",
    description:
      "A calming wellness experience focused on relaxation.",
  },
  {
    id: 2,
    icon: HeartHandshake,
    title: "Personalized Care",
    description:
      "Discuss your massage preferences before your session.",
  },
  {
    id: 3,
    icon: ShieldCheck,
    title: "Comfort First",
    description:
      "Choose a massage experience that suits your comfort level.",
  },
];

// Main Service Page

export default async function ServiceDetailsPage({ params, locale = "en" }) {
  const t = createTranslator(locale);
  const siteData = getSiteData(locale);
  const { name: siteName, siteUrl, city, phone, whatsapp } = siteData;
  const { slug } = await params;

  const service = translateContent(locale, getService(slug));

  if (!service) {
    notFound();
  }

  if (slug !== service.slug) {
    const href = localizePath(`/services/${encodeURIComponent(service.slug)}/`, locale);

    return (
      <main>
        <meta httpEquiv="refresh" content={`0;url=${href}`} />
        <p>{t("Continue to")} <Link href={href}>{service.name}</Link>.</p>
      </main>
    );
  }

  // Related Services

  const relatedServices = translateContent(locale, services
    .filter((item) => item.slug !== service.slug)
    .slice(0, 3));

  // Frequently Asked Questions

  const faqs = [
    {
      question: t("What is {1}?", service.name),
      answer: service.description,
    },
    {
      question: t("How long does {1} take?", service.name),
      answer: service.duration
        ? t("The listed session duration is {1}. Please confirm available timings before booking.", service.duration)
        : t("Please contact us to enquire about session durations."),
    },
    {
      question: t("What is the price of {1}?", service.name),
      answer: service.price
        ? t("The listed price is {1}. Please confirm the current price before booking.", service.price)
        : t("Contact us for current pricing and available packages."),
    },
    {
      question: t("How can I book an appointment?"),
      answer:
        t("See the contact page for appointment information and directions to our Deira spa."),
    },
  ];

  // Service Structured Data

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.name,
    description: service.description,
    serviceType: service.name,

    provider: {
      "@type": "DaySpa",
      name: siteName,

      ...(siteUrl && {
        "@id": getSiteUrl("/#spa"),
        url: getSiteUrl("/"),
      }),

      ...(phone && {
        telephone: phone,
      }),
    },

    ...(city && { areaServed: { "@type": "City", name: city } }),

    ...(siteUrl && {
      url: new URL(
        localizePath(`/services/${service.slug}`, locale),
        siteUrl
      ).href,

      image: new URL(service.image, siteUrl).href,
    }),
  };

  const breadcrumbSchema = siteUrl
    ? {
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
            name: t("Services"),
            item: new URL(localizePath("/services", locale), siteUrl).href,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: service.name,
            item: new URL(
              localizePath(`/services/${service.slug}`, locale),
              siteUrl
            ).href,
          },
        ],
      }
    : null;

  return (
    <main className="overflow-hidden bg-background">

      {/* SEO Structured Data */}

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(serviceSchema)
            .replace(/</g, "\\u003c"),
        }}
      />

      {breadcrumbSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(breadcrumbSchema)
              .replace(/</g, "\\u003c"),
          }}
        />
      )}

      {/* Hero Banner */}

      <section
        className="dark-section relative flex min-h-[450px]
        items-center justify-center md:min-h-[550px]"
      >
        <Image
          src={service.image}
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
          max-w-5xl px-5 py-24 text-center"
        >
          <div
            className="mb-5 flex items-center
            justify-center gap-3"
          >
            <span className="h-px w-10 bg-gold" />

            <Sparkles
              size={18}
              className="text-champagne"
            />

            <span
              className="text-xs uppercase
              tracking-[0.3em] text-champagne"
            >
              {service.category}
            </span>

            <span className="h-px w-10 bg-gold" />
          </div>

          <h1
            className="mb-6 text-5xl font-semibold
            leading-tight text-champagne
            md:text-6xl lg:text-7xl"
          >
            {service.name}
          </h1>

          <p
            className="mx-auto mb-8 max-w-2xl
            text-base leading-8 text-ivory
            md:text-lg"
          >
            {service.description}
          </p>

          {/* Breadcrumb Navigation */}

          <nav
            aria-label={t("Breadcrumb")}
            className="flex flex-wrap items-center
            justify-center gap-2 text-sm"
          >
            <Link
              href={localizePath("/", locale)}
              className="text-muted-ivory
              hover:text-champagne"
            >
              {t("Home")}
            </Link>

            <ChevronRight
              size={15}
              className="text-champagne"
            />

            <Link
              href={localizePath("/services", locale)}
              className="text-muted-ivory
              hover:text-champagne"
            >
              {t("Services")}
            </Link>

            <ChevronRight
              size={15}
              className="text-champagne"
            />

            <span
              aria-current="page"
              className="text-champagne"
            >
              {service.name}
            </span>
          </nav>

        </div>
      </section>

      {/* Main Service Details */}

      <section className="py-16 lg:py-24">

        <div
          className="mx-auto grid max-w-[1320px]
          items-start gap-12 px-5 sm:px-8
          lg:grid-cols-[1.2fr_0.8fr] lg:px-10"
        >

          {/* Left Service Content */}

          <div>

            <div
              className="relative mb-10 h-[350px]
              overflow-hidden rounded-3xl
              border border-line
              sm:h-[450px]"
            >
              <Image
                src={service.image}
                alt={service.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 60vw"
                className="object-cover"
              />

              <div
                className="absolute bottom-0 left-0
                right-0 bg-gradient-to-t
                from-deep-emerald/90 to-transparent p-6"
              >
                <span
                  className="text-sm uppercase
                  tracking-[0.2em] text-champagne"
                >
                  {siteName}
                </span>
              </div>
            </div>

            <span
              className="text-xs uppercase
              tracking-[0.25em] text-gold-ink"
            >
              {t("Discover Your Wellness Experience")}
            </span>

            <h2
              className="mb-6 mt-4 text-4xl
              font-semibold text-emerald
              md:text-5xl"
            >
              {t("About {1}", service.name)}
            </h2>

            <p
              className="mb-6 text-base leading-8
              text-foreground"
            >
              {service.longDescription ||
                service.description}
            </p>

            <p
              className="mb-10 text-base
              leading-8 text-foreground"
            >
              {t("Take a break from your everyday routine and discover a wellness experience focused on comfort and relaxation. Contact our team to discuss your preferences, session options and appointment availability.")}
            </p>

            {/* Service Benefits */}

            {service.benefits?.length > 0 && (
              <div
                className="rounded-2xl border
                border-line
                bg-beige p-6 md:p-8"
              >
                <h2
                  className="mb-6 text-3xl
                  font-semibold text-emerald"
                >
                  {t("Treatment Highlights")}
                </h2>

                <div className="grid gap-5 sm:grid-cols-2">

                  {service.benefits.map((benefit) => (
                    <div
                      key={benefit}
                      className="flex items-center
                      gap-3 text-foreground"
                    >
                      <CheckCircle2
                        size={21}
                        className="shrink-0
                        text-gold-ink"
                      />

                      <span>{benefit}</span>
                    </div>
                  ))}

                </div>
              </div>
            )}

          </div>

          {/* Right Booking Card */}

          <aside className="lg:sticky lg:top-28">

            <div
              className="relative overflow-hidden
              rounded-3xl border border-line
              bg-white p-6 md:p-8"
            >

              <div
                className="pointer-events-none
                absolute right-0 top-0 h-48 w-48
                rounded-full bg-gold/10
                blur-[80px]"
              />

              <div className="relative">

                <span
                  className="text-xs uppercase
                  tracking-[0.25em] text-gold-ink"
                >
                  {t("Book Your Experience")}
                </span>

                <h2
                  className="mb-3 mt-4 text-3xl
                  font-semibold text-emerald"
                >
                  {service.name}
                </h2>

                <p
                  className="mb-7 text-sm leading-7
                  text-foreground"
                >
                  {t("Make time for yourself. Request your preferred appointment today.")}
                </p>

                {/* Duration */}

                {service.duration && (
                  <div
                    className="mb-5 flex items-center
                    justify-between border-b
                    border-line pb-5"
                  >
                    <span
                      className="flex items-center
                      gap-3 text-foreground"
                    >
                      <Clock3
                        size={20}
                        className="text-gold-ink"
                      />
                      {t("Duration")}
                    </span>

                    <span className="text-emerald">
                      {service.duration}
                    </span>
                  </div>
                )}

                {/* Price */}

                <div
                  className="mb-7 rounded-xl
                  border border-line
                  bg-background p-5"
                >
                  <p
                    className="mb-2 text-sm
                    text-foreground"
                  >
                    {t("Session Price")}
                  </p>

                  <p
                    className="text-3xl font-semibold
                    text-emerald"
                  >
                    {service.price || t("Enquire Now")}
                  </p>
                </div>

                {/* Booking Buttons */}

                <BookingButtons locale={locale}
                  serviceName={service.name}
                />

                <p
                  className="mt-5 text-center
                  text-xs leading-6 text-foreground"
                >
                  {t("Appointments are subject to availability and confirmation.")}
                </p>

                <div
                  className="my-7 h-px
                  bg-gold/20"
                />

                <Link
                  href={localizePath("/services", locale)}
                  className="inline-flex items-center
                  gap-3 text-sm text-gold-ink
                  transition hover:text-emerald"
                >
                  <ArrowLeft size={17} />
                  {t("Explore Other Services")}
                </Link>

              </div>
            </div>
          </aside>

        </div>
      </section>

      {/* Why Choose Us */}

      <section
        className="border-y border-line
        bg-beige py-16 lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-5">

          <div className="mb-12 text-center">

            <span
              className="text-xs uppercase
              tracking-[0.25em] text-gold-ink"
            >
              {t("The {1} Experience", siteName)}
            </span>

            <h2
              className="mt-4 text-4xl
              font-semibold text-emerald
              md:text-5xl"
            >
              {t("Your Comfort Comes First")}
            </h2>

          </div>

          <div className="grid gap-6 md:grid-cols-3">

            {features.map((feature) => {
              const Icon = feature.icon;

              return (
                <article
                  key={feature.id}
                  className="rounded-2xl border
                  border-line
                  bg-white p-8 text-center
                  transition duration-300
                  hover:border-gold"
                >
                  <div
                    className="mx-auto mb-6 flex
                    h-16 w-16 items-center
                    justify-center rounded-full
                    border border-line
                    bg-gold/5"
                  >
                    <Icon
                      size={30}
                      className="text-gold-ink"
                    />
                  </div>

                  <h3
                    className="mb-4 text-2xl
                    text-emerald"
                  >
                  {t(feature.title)}
                  </h3>

                  <p
                    className="text-sm leading-7
                    text-foreground"
                  >
                  {t(feature.description)}
                  </p>
                </article>
              );
            })}

          </div>
        </div>
      </section>

      {/* FAQ Section */}

      <section className="py-16 lg:py-24">

        <div className="mx-auto max-w-4xl px-5">

          <div className="mb-12 text-center">
            <span
              className="text-xs uppercase
              tracking-[0.25em] text-gold-ink"
            >
              {t("Everything You Need To Know")}
            </span>

            <h2
              className="mt-4 text-4xl
              font-semibold text-emerald
              md:text-5xl"
            >
              {t("Frequently Asked Questions")}
            </h2>
          </div>

          <div className="space-y-4">

            {faqs.map((faq) => (
              <details
                key={faq.question}
                className="group rounded-xl
                border border-line
                bg-white p-5 md:p-6"
              >
                <summary
                  className="flex cursor-pointer
                  list-none items-center
                  justify-between gap-4
                  font-medium text-emerald
                  [&::-webkit-details-marker]:hidden"
                >
                  {faq.question}

                  <ChevronRight
                    size={20}
                    className="shrink-0
                    text-gold-ink transition-transform
                    group-open:rotate-90"
                  />
                </summary>

                <p
                  className="mt-5 border-t
                  border-line pt-5
                  text-sm leading-7 text-foreground"
                >
                  {faq.answer}
                </p>
              </details>
            ))}

          </div>
        </div>
      </section>

      {/* Related Services */}

      <section
        className="bg-beige py-16 lg:py-24"
      >
        <div
          className="mx-auto max-w-[1320px]
          px-5 sm:px-8 lg:px-10"
        >
          <div className="mb-12 text-center">

            <span
              className="text-xs uppercase
              tracking-[0.25em] text-gold-ink"
            >
              {t("Explore More Experiences")}
            </span>

            <h2
              className="mb-5 mt-4 text-4xl
              font-semibold text-emerald
              md:text-5xl"
            >
              {t("Related Spa Services")}
            </h2>

            <p className="text-foreground">
              {t("Discover more massage and relaxation experiences at {1}.", siteName)}
            </p>
          </div>

          <div
            className="grid grid-cols-1 gap-7
            md:grid-cols-2 lg:grid-cols-3"
          >
            {relatedServices.map((item) => (
              <ServiceCard locale={locale}
                key={item.id}
                service={item}
                phone={phone}
                whatsapp={whatsapp}
              />
            ))}
          </div>

          <div className="mt-12 text-center">

            <Link
              href={localizePath("/services", locale)}
              className="inline-flex items-center
              btn-primary gap-3 rounded-lg px-8 py-4 font-semibold"
            >
              {t("View All Services")}
              <ArrowRight size={18} />
            </Link>

          </div>
        </div>
      </section>

      {/* Final Booking CTA */}

      <section className="px-5 py-16 lg:py-24">

        <div
          className="dark-section mx-auto max-w-6xl rounded-3xl
          border border-champagne/40
          px-6 py-16 text-center"
        >
          <Sparkles
            size={32}
            className="mx-auto mb-5 text-champagne"
          />

          <h2
            className="mb-5 text-4xl
            font-semibold text-champagne
            md:text-5xl"
          >
            {t("Your Moment of Relaxation Awaits")}
          </h2>

          <p
            className="mx-auto mb-8 max-w-xl
            leading-8 text-muted-ivory"
          >
            {t("Discover {1} at {2}. Contact us to request your next wellness experience.", service.name, siteName)}
          </p>

          <div className="mx-auto max-w-md">
            <BookingButtons locale={locale}
              serviceName={service.name}
            />
          </div>

        </div>
      </section>

    </main>
  );
}
