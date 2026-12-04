import Link from "next/link";

import HeroSlider from "@/components/home/HeroSlider";
import AboutSection from "@/components/home/AboutSection";
import ServicesSection from "@/components/home/ServicesSection";
import OffersSection from "@/components/home/OffersSection";
import GallerySection from "@/components/home/GallerySection";
import FAQSection from "@/components/home/FAQSection";
import ContactSection from "@/components/home/ContactSection";
import LocationSection from "@/components/home/LocationSection";

import heroData from "@/data/hero";
import { getSiteData } from "@/data/site";
import { createPageMetadata, getLocalBusinessSchema } from "@/data/seo";
import { createTranslator, localizePath } from "@/i18n";
import "@/styles/home.css";


// ==========================================
// HOME PAGE SEO METADATA
// ==========================================

export function generateMetadata({ locale = "en" } = {}) {
  const t = createTranslator(locale);
  const siteData = getSiteData(locale);
  return createPageMetadata({
    locale,
    path: "/",
    title: t("Massage & Day Spa in {1}", siteData.locality),
    description: siteData.description,
    keywords: ["massage spa", "day spa", "full body massage", t("Thai massage"), "couples spa packages", siteData.locality],
    image: heroData.slides[0].image,
    imageAlt: heroData.slides[0].alt,
  });
}


// ==========================================
// MAIN HOME PAGE
// ==========================================

export default function HomePage({ locale = "en" } = {}) {
  const t = createTranslator(locale);
  const siteData = getSiteData(locale);
  return (
    <main className="spa-home min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(getLocalBusinessSchema(locale)).replace(/</g, "\\u003c"),
        }}
      />

      {/* =================================
          HERO SLIDER
      ================================= */}

      <HeroSlider locale={locale} />


      {/* =================================
          ABOUT SECTION
      ================================= */}

      <AboutSection locale={locale} />


      {/* =================================
          PREMIUM SPA SERVICES
      ================================= */}

      <ServicesSection locale={locale}
        title={t("Full-Body Massage and Spa Treatments")}
        subtitle={t("Explore full-body massage, body treatments and facials at {1} in {2}.", siteData.name, siteData.locality)}
        limit={9}
        showViewAll={true}
        phone={siteData.phone}
        whatsapp={siteData.whatsapp}
      />


      {/* =================================
          EXCLUSIVE SPA OFFERS
      ================================= */}

      <OffersSection locale={locale}
        title={t("Couples Spa Packages and Massage Offers")}
        subtitle={t("Browse massage offers, spa membership and treatments for two in {1}.", siteData.locality)}
        limit={3}
        featuredOnly={true}
        showViewAll={true}
        phone={siteData.phone}
        whatsapp={siteData.whatsapp}
      />


      <GallerySection locale={locale} />

      <FAQSection locale={locale} />


      {/* =================================
          CONTACT & APPOINTMENT BOOKING
      ================================= */}

      <ContactSection locale={locale} showMap={false} />

      <LocationSection locale={locale} />

      <div className="border-t border-line bg-beige px-5 py-8 text-center">
        <Link href={localizePath("/dubai-spa-guide", locale)} className="font-semibold text-emerald underline underline-offset-4">
          {t("Plan your visit to our Dubai spa")}
        </Link>
      </div>

    </main>
  );
}
