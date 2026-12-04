import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";

import { getSiteData } from "@/data/site";
import { createPageMetadata } from "@/data/seo";
import { createTranslator, localizePath, translateContent } from "@/i18n";

export function generateMetadata({ locale = "en" } = {}) {
  const t = createTranslator(locale);
  const siteData = getSiteData(locale);
  return createPageMetadata({
    locale,
    path: "/dubai-spa-guide",
    title: t("Massage in Dubai and Directions to Our Deira Spa"),
    description: t("Find Grand Aroma Spa on Al Riqqa Road in Deira, Dubai. Get directions from across Dubai and learn what to check before booking a spa treatment."),
    keywords: [t("day spa in Dubai"), t("Deira massage"), t("Al Riqqa Road spa"), t("Muraqqabat Street"), "spa booking guide"],
    image: siteData.contact.banner,
    imageAlt: t("Illustrative spa treatment room"),
  });
}

const startingAreas = [
  "Deira",
  "Bur Dubai",
  "Dubai Marina",
  "Business Bay",
  "Downtown Dubai",
  "Jumeirah",
  "Palm Jumeirah",
  "Barsha Heights",
  "Al Barsha",
  "Jumeirah Lakes Towers (JLT)",
  "DIFC",
];

function directionsFrom(area) {
  const params = new URLSearchParams({
    api: "1",
    origin: `${area}, Dubai`,
    destination: getSiteData("en").address,
  });

  return `https://www.google.com/maps/dir/?${params}`;
}

const bookingQuestions = [
  {
    question: "How do I find a massage centre or spa near me?",
    answer: "Start with the exact street address and journey time, then compare the service list, price and appointment options. Our day spa is on Al Riqqa Road in Deira. Use the directions above to plan your route.",
  },
  {
    question: "How do I choose the best spa in Dubai for my visit?",
    answer: "Shortlist massage places based on your preferred treatment, journey time and budget. Check what the price covers and whether you can request a particular therapist or pressure level.",
  },
  {
    question: "What should I check for a walk-in or late-night massage in Dubai?",
    answer: "Confirm that the spa accepts walk-ins and has a slot available. If you need a late-night or 24-hour massage, check the current opening hours and last appointment time before travelling.",
  },
  {
    question: "How do I book a home or hotel room massage in Dubai?",
    answer: "For massage at home or a mobile spa visit, ask the provider whether they cover your address and charge for travel or setup. For a hotel room massage, confirm that your hotel permits outside therapists and ask about guest access.",
  },
  {
    question: "What should I ask about couples spa packages?",
    answer: "Check which treatments are included and whether the two appointments can run at the same time. Ask separately about a private jacuzzi or a room for two if those amenities matter to you.",
  },
  {
    question: "What should I check when choosing a hammam spa or specialty massage?",
    answer: "For a Moroccan bath, Moroccan hammam or Turkish hammam, check what the bath ritual includes and how long it lasts. Ask your provider about availability and therapist experience if you’re looking for Balinese massage, Russian massage, four-hands massage, prenatal massage or lymphatic drainage massage.",
  },
  {
    question: "What is included in a spa day pass or hotel spa package?",
    answer: "When comparing a luxury day spa or a five-star hotel spa, check whether a day pass includes facility access, a treatment or both. For a ladies-only spa or a gents massage appointment, confirm access policies and therapist preferences when booking.",
  },
  {
    question: "What should I check before buying spa vouchers or a package?",
    answer: "Ask about expiry dates, booking restrictions and whether the offer applies to your chosen treatment. If you want a massage and facial package, check that both treatments are included and how much time to allow.",
  },
];

export default function DubaiSpaGuidePage({ locale = "en" } = {}) {
  const t = createTranslator(locale);
  const siteData = getSiteData(locale);
  return (
    <main className="bg-background">
      <header className="dark-section px-5 py-20 text-center sm:py-24">
        <div className="mx-auto max-w-3xl">
          <p className="mb-4 text-sm font-semibold text-champagne">{siteData.locality}</p>
          <h1 className="text-balance text-5xl font-semibold leading-none sm:text-7xl">
            {t("Plan a Massage in Dubai")}
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed">
            {t("Get directions to {1} and find out what to check when comparing full-body massage, spa offers and appointments for two.", siteData.name)}
          </p>
        </div>
      </header>

      <section className="mx-auto max-w-5xl px-5 py-16 sm:px-8" aria-labelledby="dubai-directions">
        <h2 id="dubai-directions" className="text-3xl font-semibold sm:text-4xl">
          {t("Directions to our spa in {1}", siteData.locality)}
        </h2>
        <address className="mt-4 leading-relaxed not-italic">{siteData.address}</address>
        <a
          href={siteData.googleMaps.directionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-primary mt-5 inline-flex items-center gap-2 rounded-md px-5 py-3 text-sm font-semibold"
        >
          <MapPin size={17} aria-hidden="true" />
          {t("Open in Google Maps")}
        </a>
        <h3 className="mt-10 text-xl font-semibold">{t("Get directions from your neighbourhood")}</h3>
        <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {startingAreas.map((area) => (
            <li key={area}>
              <a
                href={directionsFrom(area)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-3 rounded-lg border border-line bg-white px-4 py-3 font-semibold text-emerald hover:border-gold"
                aria-label={t("Directions from {1} to {2}", t(area), siteData.name)}
              >
                {t(area)}
                <ArrowUpRight size={16} aria-hidden="true" className="shrink-0 text-gold-ink" />
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section className="border-y border-line bg-beige px-5 py-16 sm:px-8" aria-labelledby="compare-treatments">
        <div className="mx-auto max-w-5xl">
          <h2 id="compare-treatments" className="text-3xl font-semibold sm:text-4xl">
            {t("Compare massages and spa packages")}
          </h2>
          <p className="mt-4 max-w-3xl leading-relaxed">
            {t("Browse Thai massage, deep tissue massage, Swedish massage, aromatherapy massage, hot stone massage and sports massage in our treatment list. For a focused treatment, explore foot reflexology or head and shoulder massage. If your priority is a head, shoulder and back massage, check which areas the session covers. For a visit for two, compare our couple massage packages and current spa deals.")}
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href={localizePath("/services", locale)} className="btn-primary rounded-md px-5 py-3 text-sm font-semibold">
              {t("Explore Spa Treatments")}
            </Link>
            <Link href={localizePath("/offers", locale)} className="rounded-md border border-gold px-5 py-3 text-sm font-semibold text-emerald hover:bg-background">
              {t("See Spa Offers")}
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-5 py-16 sm:px-8" aria-labelledby="dubai-booking-questions">
        <h2 id="dubai-booking-questions" className="text-3xl font-semibold sm:text-4xl">
          {t("Questions to ask before booking")}
        </h2>
        <div className="mt-6 space-y-3">
          {translateContent(locale, bookingQuestions).map(({ question, answer }) => (
            <details key={question} className="rounded-lg border border-line bg-white p-5">
              <summary className="cursor-pointer font-semibold text-emerald">{question}</summary>
              <p className="mt-3 leading-relaxed">{answer}</p>
            </details>
          ))}
        </div>
      </section>
    </main>
  );
}
