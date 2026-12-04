import GallerySection from "@/components/home/GallerySection";
import galleryData from "@/data/gallery";
import { getSiteData } from "@/data/site";
import { createPageMetadata, getLocationSuffix } from "@/data/seo";
import { createTranslator } from "@/i18n";

export function generateMetadata({ locale = "en" } = {}) {
  const t = createTranslator(locale);
  const siteData = getSiteData(locale);
  return createPageMetadata({
    locale,
    path: "/gallery",
    title: t("Spa Gallery") + getLocationSuffix(locale),
    description: t("Explore illustrative photos of Thai-inspired treatment spaces, massage, and aromatherapy from {1}{2}.", siteData.name, getLocationSuffix(locale)),
    keywords: [t("Thai spa gallery"), "spa treatment photos", "massage gallery"],
    image: galleryData.images[0].image,
    imageAlt: galleryData.images[0].alt,
  });
}

export default function GalleryPage({ locale = "en" } = {}) {
  return (
    <main>
      <GallerySection locale={locale}
        limit={0}
        showButton={false}
        headingLevel="h1"
      />
    </main>
  );
}
