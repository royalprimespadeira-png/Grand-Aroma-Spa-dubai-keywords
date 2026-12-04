import { createTranslator, translateContent } from "@/i18n";

function publicUrl(value) {
  try {
    const url = new URL(value);
    return url.protocol === "https:" || url.protocol === "http:" ? url.href : "";
  } catch {
    return "";
  }
}

const dubaiMapQuery = "Al Riqqa Road - 24C Muraqqabat Street - Deira - Dubai - United Arab Emirates";
const dubaiAddress = dubaiMapQuery.replaceAll(" - ", ", ");
const name = "Grand Aroma Spa";
const bookingNumber = "+971526773245";
const timeZone = "Asia/Dubai";

export function formatContactNumber(number) {
  return number?.replace(/^(\+971)(\d{1,2})(\d{3})(\d{4})$/, "$1 $2 $3 $4");
}

const dateFormatter = new Intl.DateTimeFormat("en-CA", {
  timeZone,
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});

export function getSpaDate(date = new Date()) {
  return dateFormatter.format(date);
}

const city = process.env.NEXT_PUBLIC_CITY?.trim() || "Dubai";
const area = process.env.NEXT_PUBLIC_AREA?.trim() || (city === "Dubai" ? "Deira" : "");
const state = process.env.NEXT_PUBLIC_STATE?.trim() || city;
const country = process.env.NEXT_PUBLIC_COUNTRY?.trim() || "AE";
const countryName = country === "AE" ? "United Arab Emirates" : country;
const postalCode = process.env.NEXT_PUBLIC_POSTAL_CODE?.trim() || "";
const customAddress = process.env.NEXT_PUBLIC_ADDRESS?.trim();
const streetAddress =
  process.env.NEXT_PUBLIC_STREET_ADDRESS?.trim() || customAddress || "Al Riqqa Road, 24C Muraqqabat Street";
const address = customAddress ||
  [streetAddress, area, city, state !== city && state, postalCode, countryName].filter(Boolean).join(", ");
const locality = [area, city].filter(Boolean).join(", ");

const siteData = {
  name,

  shortName: name,

  tagline: "Experience the Art of Relaxation",

  description:
    `${name} is a massage and day spa in ${locality}. Explore full-body massage, Thai massage, facials, and couples spa packages.`,

  logo: "/images/logo/1.png",

  // Website Information

  siteUrl: publicUrl(process.env.NEXT_PUBLIC_SITE_URL),
  locale: "en-AE",
  currency: "AED",
  timeZone,

  // Contact Information

  phone: process.env.NEXT_PUBLIC_PHONE?.trim() || bookingNumber,

  alternatePhone: process.env.NEXT_PUBLIC_ALTERNATE_PHONE?.trim() || "",

  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP?.trim() || bookingNumber,

  email: process.env.NEXT_PUBLIC_EMAIL?.trim() || "",

  address,
  streetAddress,
  area,
  city,
  locality,
  state,
  country,
  postalCode,

  openingHours: process.env.NEXT_PUBLIC_HOURS?.trim() || process.env.NEXT_PUBLIC_OPENING_HOURS?.trim() || "",

  // Google Maps

  googleMaps: {
    directionsUrl:
      publicUrl(process.env.NEXT_PUBLIC_MAP_URL) ||
      publicUrl(process.env.NEXT_PUBLIC_MAP_DIRECTIONS_URL) ||
      (address === dubaiAddress
        ? `https://www.google.com/maps?q=${encodeURIComponent(dubaiMapQuery)}`
        : `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(address)}`),

    embedUrl:
      publicUrl(process.env.NEXT_PUBLIC_MAP_EMBED) ||
      publicUrl(process.env.NEXT_PUBLIC_MAP_EMBED_URL),
  },

  // Social Media Links

  socialLinks: {
    instagram: publicUrl(process.env.NEXT_PUBLIC_INSTAGRAM_URL),
    facebook: publicUrl(process.env.NEXT_PUBLIC_FACEBOOK_URL),
    youtube: publicUrl(process.env.NEXT_PUBLIC_YOUTUBE_URL),
    linkedin: publicUrl(process.env.NEXT_PUBLIC_LINKEDIN_URL),
  },

  // Website Navigation

  navigation: [
    {
      id: 1,
      name: "Home",
      href: "/",
    },
    {
      id: 2,
      name: "About",
      href: "/about",
    },
    {
      id: 3,
      name: "Services",
      href: "/services",
    },
    {
      id: 4,
      name: "Offers",
      href: "/offers",
    },
    {
      id: 5,
      name: "Gallery",
      href: "/gallery",
    },
    {
      id: 6,
      name: "Contact",
      href: "/contact",
    },
    {
      id: 7,
      name: "Dubai Spa Guide",
      href: "/dubai-spa-guide",
    },
  ],

  // Contact Section

  contact: {
    title: `Visit Our Spa in ${locality}`,

    subtitle:
      `Find ${name} at ${streetAddress} in ${locality}.`,

    banner: "/images/services/spa-hero.webp",
  },

  // Footer Information

  footer: {
    description:
      `${name} is a day spa in ${locality} offering Thai-inspired massage, facials and spa treatments for two.`,

    cta: {
      label: "Your Wellness Journey Starts Here",

      title: "Your Moment of Relaxation Awaits",

      description:
        `Explore our treatments and ask about appointment availability at ${name}.`,
    },

    quickLinksTitle: "Quick Links",

    servicesTitle: "Our Services",

    contactTitle: "Contact Us",

    serviceLimit: 6,

    legalLinks: [],

    copyright: "All Rights Reserved.",
  },

  // Default Booking Messages

  messages: {
    whatsapp:
      `Hello ${name}, I would like to know more about your massage services and available appointments.`,

    booking:
      `Hello ${name}, I would like to book a spa session. Please share pricing and availability.`,
  },
};

const arabicSite = translateContent("ar", siteData);
const t = createTranslator("ar");
const arabicLocality = [arabicSite.area, arabicSite.city].filter(Boolean).join("، ");

arabicSite.locale = "ar-AE";
arabicSite.locality = arabicLocality;
arabicSite.address = customAddress ||
  [arabicSite.streetAddress, arabicSite.area, arabicSite.city, state !== city && arabicSite.state,
    postalCode, t(countryName)].filter(Boolean).join("، ");
arabicSite.description = t(
  "{1} is a massage and day spa in {2}. Explore full-body massage, Thai massage, facials, and couples spa packages.",
  arabicSite.name, arabicLocality,
);
arabicSite.contact.title = t("Visit Our Spa in {1}", arabicLocality);
arabicSite.contact.subtitle = t("Find {1} at {2} in {3}.", arabicSite.name, arabicSite.streetAddress, arabicLocality);
arabicSite.footer.description = t(
  "{1} is a day spa in {2} offering Thai-inspired massage, facials and spa treatments for two.",
  arabicSite.name, arabicLocality,
);
arabicSite.footer.cta.description = t("Explore our treatments and ask about appointment availability at {1}.", arabicSite.name);
arabicSite.messages.whatsapp = t("Hello {1}, I would like to know more about your massage services and available appointments.", arabicSite.name);
arabicSite.messages.booking = t("Hello {1}, I would like to book a spa session. Please share pricing and availability.", arabicSite.name);

export function getSiteData(locale) {
  return locale === "ar" ? arabicSite : siteData;
}

export default siteData;
