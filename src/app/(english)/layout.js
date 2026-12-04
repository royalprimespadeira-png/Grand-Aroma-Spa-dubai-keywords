import SiteLayout, { getSiteMetadata } from "@/components/layout/SiteLayout";

export const metadata = getSiteMetadata("en");

export default function EnglishLayout({ children }) {
  return <SiteLayout locale="en">{children}</SiteLayout>;
}
