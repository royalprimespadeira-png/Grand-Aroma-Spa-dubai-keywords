import siteData, { getSiteData } from "./site";
import { createTranslator, translateContent } from "@/i18n";

const aboutData = {
  subtitle: `About ${siteData.name}`,

  title: "A Sanctuary of Peace, Luxury &",

  highlight: "Timeless Wellness.",

  description: [
    `${siteData.name} is a Thai-inspired luxury day spa in ${siteData.locality}. Visit us on ${siteData.streetAddress} for massage, body treatments and facials.`,

    "Discover soothing massage therapies, calming surroundings and personalized wellness experiences that help you relax your body, refresh your mind and restore your inner balance.",
  ],

  images: {
    main: {
      src: "/images/gallery/gallery-1.webp",
      alt: "Illustrative Thai spa treatment room with a linen-covered massage table",
    },

    secondary: {
      src: "/images/gallery/gallery-2.webp",
      alt: "Illustration of a therapist giving a traditional Thai massage",
    },
  },

  badge: {
    title: "The Art of Wellness",
    subtitle: "Relax • Restore • Rejuvenate",
  },

  features: [
    {
      id: 1,
      icon: "flower",
      title: "Authentic Thai Therapies",
    },
    {
      id: 2,
      icon: "sparkles",
      title: "Premium Spa Environment",
    },
    {
      id: 3,
      icon: "heart",
      title: "Personalized Wellness Care",
    },
    {
      id: 4,
      icon: "shield",
      title: "Comfort & Hygiene",
    },
  ],

  buttons: {
    primary: {
      label: "Discover Our Story",
      href: "/about",
    },

    secondary: {
      label: "Explore Services",
      href: "/services",
    },
  },

  philosophy: [
    {
      id: 1,
      icon: "flower",
      title: "Relax",
      description: "Escape the stress of everyday life.",
    },
    {
      id: 2,
      icon: "heart",
      title: "Restore",
      description: "Reconnect with your inner balance.",
    },
    {
      id: 3,
      icon: "sparkles",
      title: "Rejuvenate",
      description: "Refresh your body, mind and spirit.",
    },
  ],
};

export function getAboutData(locale) {
  const data = translateContent(locale, aboutData);
  if (locale === "ar") {
    const { name, locality, streetAddress } = getSiteData(locale);
    const t = createTranslator(locale);
    data.subtitle = t("About {1}", name);
    data.description[0] = t(
      "{1} is a Thai-inspired luxury day spa in {2}. Visit us on {3} for massage, body treatments and facials.",
      name, locality, streetAddress,
    );
  }
  return data;
}

export default aboutData;
