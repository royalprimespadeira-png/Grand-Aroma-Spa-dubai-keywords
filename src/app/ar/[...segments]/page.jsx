import { notFound } from "next/navigation";

import AboutPage, { generateMetadata as getAboutMetadata } from "@/app/(english)/about/page";
import ContactPage, { generateMetadata as getContactMetadata } from "@/app/(english)/contact/page";
import DubaiSpaGuidePage, { generateMetadata as getGuideMetadata } from "@/app/(english)/dubai-spa-guide/page";
import GalleryPage, { generateMetadata as getGalleryMetadata } from "@/app/(english)/gallery/page";
import OffersPage, { generateMetadata as getOffersMetadata } from "@/app/(english)/offers/page";
import ServicesPage, { generateMetadata as getServicesMetadata } from "@/app/(english)/services/page";
import ServicePage, {
  generateMetadata as getServiceMetadata,
  generateStaticParams as getServiceParams,
} from "@/app/(english)/services/[slug]/page";

const pages = new Map([
  ["about", { Page: AboutPage, metadata: getAboutMetadata }],
  ["contact", { Page: ContactPage, metadata: getContactMetadata }],
  ["dubai-spa-guide", { Page: DubaiSpaGuidePage, metadata: getGuideMetadata }],
  ["gallery", { Page: GalleryPage, metadata: getGalleryMetadata }],
  ["offers", { Page: OffersPage, metadata: getOffersMetadata }],
  ["services", { Page: ServicesPage, metadata: getServicesMetadata }],
]);

export const dynamicParams = false;

export function generateStaticParams() {
  return [
    ...Array.from(pages.keys(), (page) => ({ segments: [page] })),
    ...getServiceParams().map(({ slug }) => ({ segments: ["services", slug] })),
  ];
}

async function resolvePage(params) {
  const { segments } = await params;
  if (segments.length === 2 && segments[0] === "services") {
    return { Page: ServicePage, metadata: getServiceMetadata, serviceParams: { slug: segments[1] } };
  }
  return pages.get(segments.join("/"));
}

export async function generateMetadata({ params }) {
  const page = await resolvePage(params);
  return page?.metadata({ locale: "ar", params: page.serviceParams });
}

export default async function ArabicPage({ params }) {
  const page = await resolvePage(params);
  if (!page) notFound();

  const { Page, serviceParams } = page;
  return <Page locale="ar" params={serviceParams} />;
}
