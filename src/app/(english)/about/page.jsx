import AboutSection from "@/components/home/AboutSection";
import { getSiteData } from "@/data/site";
import { createPageMetadata } from "@/data/seo";
import { createTranslator } from "@/i18n";

export function generateMetadata({ locale = "en" } = {}) {
  const t = createTranslator(locale);
  const siteData = getSiteData(locale);
  const title = t("About Our Luxury Day Spa in {1}", siteData.locality);
  const description =
    t("Learn about {1}, a Thai-inspired luxury day spa in {2} offering massage, facials and body treatments.", siteData.name, siteData.locality);
  return createPageMetadata({
    locale,
    path: "/about",
    title,
    description,
    keywords: [t("Thai spa"), "luxury spa", "day spa", siteData.locality],
    image: "/images/gallery/gallery-1.webp",
    imageAlt: t("Illustrative Thai-inspired treatment room"),
  });
}

export default function AboutPage({ locale = "en" } = {}) {
  return (
    <main>
      <AboutSection locale={locale} headingLevel="h1" />
    </main>
  );
}
