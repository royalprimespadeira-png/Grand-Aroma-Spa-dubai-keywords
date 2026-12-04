import siteData from "./site";

const navigationData = {
  brand: {
    name: siteData.name,
    logo: siteData.logo,
    href: "/",
  },

  links: [
    {
      id: 1,
      label: "Home",
      href: "/",
    },
    {
      id: 2,
      label: "About",
      href: "/about",
    },
    {
      id: 3,
      label: "Services",
      href: "/services",
    },
    {
      id: 4,
      label: "Offers",
      href: "/offers",
    },
    {
      id: 5,
      label: "Gallery",
      href: "/gallery",
    },
    {
      id: 6,
      label: "Contact",
      href: "/contact",
    },
  ],

  booking: {
    label: "Book Now",
    fallbackHref: "/contact",
  },
};

export default navigationData;
