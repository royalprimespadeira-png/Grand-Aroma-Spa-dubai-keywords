import "@/app/globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import FloatingContact from "@/components/layout/flaoting";
import OfferPopup from "@/components/layout/offerpopup";
import { getSiteData } from "@/data/site";
import { getLocalKeywords } from "@/data/seo";

export function getSiteMetadata(locale) {
  const site = getSiteData(locale);
  return {
    ...(site.siteUrl && { metadataBase: new URL(site.siteUrl) }),
    title: {
      default: `${site.name} | ${site.tagline}`,
      template: `%s | ${site.name}`,
    },
    description: site.description,
    keywords: getLocalKeywords(["Thai spa", "Thai massage", "wellness spa", "massage therapy"], locale),
    openGraph: {
      type: "website",
      siteName: site.name,
      description: site.description,
    },
    twitter: {
      card: "summary_large_image",
      description: site.description,
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        "max-image-preview": "large",
      },
    },
  };
}

export default function SiteLayout({ children, locale }) {
  const site = getSiteData(locale);
  return (
    <html lang={site.locale} dir={locale === "ar" ? "rtl" : "ltr"} className="h-full antialiased">
      <body className="flex min-h-full flex-col">
        <Navbar locale={locale} />
        {children}
        <Footer locale={locale} />
        <FloatingContact locale={locale} />
        <OfferPopup locale={locale} />
      </body>
    </html>
  );
}
