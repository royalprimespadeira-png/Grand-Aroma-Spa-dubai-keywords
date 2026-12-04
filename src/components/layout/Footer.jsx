import Image from "next/image";
import Link from "next/link";
import { FaWhatsapp } from "react-icons/fa";
import {
  BriefcaseBusiness,
  Camera,
  ChevronRight,
  Clock3,
  Mail,
  MapPin,
  Navigation,
  Phone,
  Play,
  Sparkles,
  Users,
} from "lucide-react";

import { formatContactNumber, getSiteData } from "@/data/site";
import services from "@/data/services";
import "@/styles/footer.css";
import { createTranslator, localizePath, translateContent } from "@/i18n";

function FooterLinks({ locale = "en", title, links }) {
  return (
    <nav className="footer-column" aria-label={title}>
      <h3 className="footer-column-title">{title}</h3>
      <div className="footer-title-line" aria-hidden="true" />
      <ul className="footer-links">
        {links.map((link) => (
          <li key={link.id ?? link.href}>
            <Link href={localizePath(link.href, locale)}>
              <ChevronRight size={15} aria-hidden="true" />
              <span>{link.label ?? link.name}</span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

function SocialLinks({ locale = "en", links, whatsapp }) {
  const t = createTranslator(locale);
  const activeSocials = [
    { name: t("Instagram"), icon: Camera, href: links?.instagram },
    { name: t("Facebook"), icon: Users, href: links?.facebook },
    { name: t("YouTube"), icon: Play, href: links?.youtube },
    { name: t("LinkedIn"), icon: BriefcaseBusiness, href: links?.linkedin },
    { name: t("WhatsApp"), icon: FaWhatsapp, href: whatsapp && `https://wa.me/${whatsapp}` },
  ].filter(({ href }) => href);

  if (activeSocials.length === 0) return null;

  return (
    <div className="footer-social-section">
      <h4>{t("Follow Us")}</h4>
      <div className="footer-social-links">
        {activeSocials.map(({ name, href, icon: Icon }) => (
          <a
            key={name}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={name}
            title={name}
            className="footer-social-icon"
          >
            <Icon size={19} aria-hidden="true" />
          </a>
        ))}
      </div>
    </div>
  );
}

function FooterBookingButtons({ locale = "en", phone, whatsapp, message }) {
  const t = createTranslator(locale);
  return (
    <div className="footer-booking-buttons">
      {phone && (
        <a href={`tel:${phone}`} className="footer-call-btn btn-primary">
          <Phone size={18} aria-hidden="true" />
          {t("Call Now")}
        </a>
      )}
      {whatsapp && (
        <a
          href={`https://wa.me/${whatsapp}?text=${encodeURIComponent(message)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="footer-whatsapp-btn"
        >
          <FaWhatsapp size={19} aria-hidden="true" />
          {t("WhatsApp Booking")}
        </a>
      )}
      {!phone && !whatsapp && (
        <Link href={localizePath("/contact", locale)} className="footer-call-btn btn-primary">
          {t("Address & Directions")}
        </Link>
      )}
    </div>
  );
}

function FooterContactItem({ icon: Icon, title, value, href, external }) {
  return (
    <li className="footer-contact-item">
      <div className="footer-contact-icon">
        <Icon size={19} aria-hidden="true" />
      </div>
      <div className="footer-contact-text">
        <h4>{title}</h4>
        {href ? (
          <a
            href={href}
            target={external ? "_blank" : undefined}
            rel={external ? "noopener noreferrer" : undefined}
          >
            <bdi>{value}</bdi>
          </a>
        ) : (
          <p>{value}</p>
        )}
      </div>
    </li>
  );
}

export default function Footer({
  locale = "en",
  site = getSiteData(locale),
  serviceList = translateContent(locale, services),
  showCTA = true,
}) {
  const t = createTranslator(locale);
  const siteData = getSiteData(locale);
  const currentYear = new Date().getFullYear();
  const footer = site.footer ?? siteData.footer;
  const whatsappNumber = site.whatsapp?.replace(/\D/g, "");
  const directionsUrl = site.googleMaps?.directionsUrl;
  const footerServices = serviceList
    .slice(0, footer.serviceLimit ?? siteData.footer.serviceLimit)
    .map((service) => ({
      id: service.id,
      name: service.name,
      href: service.slug
        ? `/services/${encodeURIComponent(service.slug)}`
        : `/services#service-${service.id}`,
    }));

  const contactItems = [
    { icon: MapPin, title: t("Visit Our Spa"), value: site.address, href: directionsUrl, external: true },
    { icon: Phone, title: t("Call Us"), value: formatContactNumber(site.phone), href: site.phone && `tel:${site.phone}` },
    {
      icon: Phone,
      title: t("Alternate Phone"),
      value: site.alternatePhone !== site.phone && formatContactNumber(site.alternatePhone),
      href: site.alternatePhone && `tel:${site.alternatePhone}`,
    },
    {
      icon: FaWhatsapp,
      title: t("WhatsApp"),
      value: whatsappNumber && formatContactNumber(site.whatsapp),
      href: whatsappNumber && `https://wa.me/${whatsappNumber}`,
      external: true,
    },
    { icon: Mail, title: t("Email Us"), value: site.email, href: site.email && `mailto:${site.email}` },
    { icon: Clock3, title: t("Opening Hours"), value: site.openingHours },
  ].filter(({ value }) => value);

  return (
    <footer className="spa-footer dark-section">
      <div className="footer-glow footer-glow-left" aria-hidden="true" />
      <div className="footer-glow footer-glow-right" aria-hidden="true" />

      <div className="footer-container">
        {showCTA && footer.cta && (
          <section className="footer-cta" aria-labelledby="footer-booking-heading">
            <div className="footer-cta-content">
              {footer.cta.label && (
                <div className="footer-cta-label">{footer.cta.label}</div>
              )}
              <h2 id="footer-booking-heading">{footer.cta.title}</h2>
              <p>{footer.cta.description}</p>
            </div>
            <FooterBookingButtons locale={locale}
              phone={site.phone}
              whatsapp={whatsappNumber}
              message={site.messages?.booking || siteData.messages.booking}
            />
          </section>
        )}

        <div className="footer-grid">
          <div className="footer-brand">
            <Link href={localizePath("/", locale)} className="footer-logo-link" aria-label={t("{1} homepage", site.name)}>
              {site.logo ? (
                <Image
                  src={site.logo}
                  alt=""
                  width={900}
                  height={190}
                  className="footer-logo"
                />
              ) : (
                <span className="footer-wordmark">{site.name}</span>
              )}
            </Link>

            {site.tagline && <span className="footer-tagline">{site.tagline}</span>}
            <p className="footer-brand-description">{footer.description}</p>
            <SocialLinks locale={locale} links={site.socialLinks} whatsapp={whatsappNumber} />
          </div>

          <FooterLinks locale={locale} title={footer.quickLinksTitle} links={site.navigation ?? siteData.navigation} />
          <FooterLinks locale={locale} title={footer.servicesTitle} links={footerServices} />

          <div className="footer-column">
            <h3 className="footer-column-title">{footer.contactTitle}</h3>
            <div className="footer-title-line" aria-hidden="true" />

            {contactItems.length > 0 && (
              <ul className="footer-contact-list">
                {contactItems.map((item) => <FooterContactItem key={item.title} {...item} />)}
              </ul>
            )}
            {directionsUrl && (
              <a
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="footer-direction-btn"
              >
                <Navigation size={16} aria-hidden="true" />
                {t("Get Directions")}
              </a>
            )}
            {contactItems.length === 0 && !directionsUrl && (
              <Link href={localizePath("/contact", locale)} className="footer-contact-fallback">{t("Contact page")}</Link>
            )}
          </div>
        </div>

        <div className="footer-divider" aria-hidden="true">
          <span />
          <Sparkles size={19} />
          <span />
        </div>

        <div className="footer-bottom">
          <p className="footer-copyright">
            © {currentYear} <Link href={localizePath("/", locale)}>{site.name}</Link>. {footer.copyright}
          </p>
          {footer.legalLinks?.length > 0 && (
            <nav className="footer-legal-links" aria-label={t("Legal")}>
              {footer.legalLinks.map((link) => (
                <Link key={link.id ?? link.href} href={localizePath(link.href, locale)}>{link.name}</Link>
              ))}
            </nav>
          )}
        </div>
      </div>
    </footer>
  );
}
