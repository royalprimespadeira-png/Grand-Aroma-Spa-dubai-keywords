import services from "@/data/services";
import { getPageUrl } from "@/data/seo";
import siteData from "@/data/site";
import { localizePath } from "@/i18n";

export const dynamic = "force-static";

const publicRoutes = ["/", "/about", "/services", "/offers", "/gallery", "/contact", "/dubai-spa-guide"];

export default function sitemap() {
  if (!siteData.siteUrl) {
    return [];
  }

  const serviceRoutes = services
    .filter(({ slug }) => slug)
    .map(({ slug }) => `/services/${encodeURIComponent(slug)}`);

  return [...publicRoutes, ...serviceRoutes].flatMap((path) => {
    const languages = {
      en: getPageUrl(path),
      ar: getPageUrl(localizePath(path, "ar")),
    };
    return Object.values(languages).map((url) => ({ url, alternates: { languages } }));
  });
}
