import siteData, { getSiteData } from "@/data/site";
import { createTranslator, localizePath } from "@/i18n";

export function getLocationSuffix(locale = "en") {
  const site = getSiteData(locale);
  const location = site.city || site.state;
  return location ? createTranslator(locale)(" in {1}", location) : "";
}

export function getLocalKeywords(keywords = [], locale = "en") {
  const site = getSiteData(locale);
  const location = site.city || site.state;
  const t = createTranslator(locale);
  const terms = keywords
    .filter((keyword) => typeof keyword === "string")
    .map((keyword) => keyword.trim())
    .filter(Boolean)
    .map((term) => t(term));
  const localized = location
    ? terms
        .filter((keyword) => !keyword.toLowerCase().includes(location.toLowerCase()))
        .map((keyword) => `${keyword}${getLocationSuffix(locale)}`)
    : [];

  return [...new Set([site.name, ...terms, ...localized])];
}

export function getSiteUrl(path) {
  return siteData.siteUrl && path ? new URL(path, siteData.siteUrl).href : undefined;
}

export function getPageUrl(path) {
  return getSiteUrl(path.endsWith("/") ? path : `${path}/`);
}

export function createPageMetadata({ path, locale = "en", title, description, keywords, image, imageAlt }) {
  const site = getSiteData(locale);
  const t = createTranslator(locale);
  const canonical = getPageUrl(localizePath(path, locale));
  const imageUrl = getSiteUrl(image);
  const shareTitle = `${title} | ${site.name}`;
  const images = imageUrl ? [{ url: imageUrl, alt: imageAlt && t(imageAlt) }] : undefined;

  return {
    title: { absolute: shareTitle },
    description,
    keywords: getLocalKeywords(keywords, locale),
    ...(canonical && {
      alternates: {
        canonical,
        languages: {
          en: getPageUrl(localizePath(path, "en")),
          ar: getPageUrl(localizePath(path, "ar")),
          "x-default": getPageUrl(localizePath(path, "en")),
        },
      },
    }),
    openGraph: {
      title: shareTitle,
      description,
      type: "website",
      locale: site.locale.replace("-", "_"),
      alternateLocale: getSiteData(locale === "ar" ? "en" : "ar").locale.replace("-", "_"),
      siteName: site.name,
      ...(canonical && { url: canonical }),
      ...(images && { images }),
    },
    twitter: {
      card: imageUrl ? "summary_large_image" : "summary",
      title: shareTitle,
      description,
      ...(images && { images }),
    },
  };
}

export const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "DaySpa",
  "@id": getSiteUrl("/#spa"),
  name: siteData.name,
  description: siteData.description,
  url: getSiteUrl("/"),
  logo: getSiteUrl(siteData.logo),
  image: getSiteUrl(siteData.contact.banner),
  telephone: siteData.phone || undefined,
  email: siteData.email || undefined,
  hasMap: siteData.googleMaps.directionsUrl,
  address: {
    "@type": "PostalAddress",
    streetAddress: siteData.streetAddress,
    addressLocality: siteData.city,
    addressRegion: siteData.state,
    postalCode: siteData.postalCode || undefined,
    addressCountry: siteData.country,
  },
  sameAs: Object.values(siteData.socialLinks).filter(Boolean),
};

export function getLocalBusinessSchema(locale) {
  if (locale !== "ar") return localBusinessSchema;
  const site = getSiteData(locale);
  return {
    ...localBusinessSchema,
    name: site.name,
    description: site.description,
    address: {
      ...localBusinessSchema.address,
      streetAddress: site.streetAddress,
      addressLocality: site.city,
      addressRegion: site.state,
    },
  };
}
