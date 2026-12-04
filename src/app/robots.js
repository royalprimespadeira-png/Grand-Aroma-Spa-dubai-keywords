import { getSiteUrl } from "@/data/seo";

export const dynamic = "force-static";

export default function robots() {
  const sitemap = getSiteUrl("/sitemap.xml");

  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    ...(sitemap && { sitemap }),
  };
}
