import HomePage, { generateMetadata as getMetadata } from "@/app/(english)/page";

export function generateMetadata() {
  return getMetadata({ locale: "ar" });
}

export default function ArabicHomePage() {
  return <HomePage locale="ar" />;
}
