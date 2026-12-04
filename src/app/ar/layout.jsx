import SiteLayout, { getSiteMetadata } from "@/components/layout/SiteLayout";

export const metadata = getSiteMetadata("ar");

export default function ArabicLayout({ children }) {
  return <SiteLayout locale="ar">{children}</SiteLayout>;
}
