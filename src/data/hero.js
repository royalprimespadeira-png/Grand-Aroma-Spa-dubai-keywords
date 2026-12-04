import siteData, { getSiteData } from "./site";
import { createTranslator, translateContent } from "@/i18n";

const heroData = {
  autoplayDelay: 6500,

  slides: [
    {
      id: 1,
      image: "/images/hero/4.png",
      alt: "Illustrative spa treatment room with warm lighting and a linen-covered massage table",
      title: "Best Spa in  Deira ",

      description: `Discover massage, aromatherapy and spa treatments at ${siteData.name} in ${siteData.locality}.`,
      primaryButton: { label: "Book Your Experience", href: "/contact" },
      secondaryButton: { label: "Explore Our Services", href: "/services" },
    },
    {
      id: 2,
      image: "/images/hero/5.png",
      alt: "New Staff Available",
      title: "New Staff Available",
     
      description: "Explore Thai massage, deep tissue massage and other treatments.",
      primaryButton: { label: "Book Your Session", href: "/contact" },
      secondaryButton: { label: "Discover Treatments", href: "/services" },
    },

  ],
};

export function getHeroData(locale) {
  const data = translateContent(locale, heroData);
  if (locale === "ar") {
    const { name, locality } = getSiteData(locale);
    data.slides[0].description = createTranslator(locale)(
      "Discover massage, aromatherapy and spa treatments at {1} in {2}.", name, locality,
    );
  }
  return data;
}

export default heroData;
