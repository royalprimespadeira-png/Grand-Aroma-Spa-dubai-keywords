"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { FaWhatsapp } from "react-icons/fa";
import {
  Menu,
  X,
  Phone,
  ArrowUpRight,
} from "lucide-react";

import navigationData from "@/data/navigation";
import { getSiteData } from "@/data/site";
import "@/styles/navbar.css";
import { createTranslator, localizePath, translateContent } from "@/i18n";

const languages = [
  { code: "en", label: "English" },
  { code: "ar", label: "العربية" },
];

// Reusable navigation link
function NavLink({ locale = "en", item, pathname, onClick }) {
  const isActive =
    item.href === "/"
      ? pathname === "/"
      : pathname === item.href ||
        pathname.startsWith(`${item.href}/`);

  return (
    <Link
      href={localizePath(item.href, locale)}
      onClick={onClick}
      aria-current={isActive ? "page" : undefined}
      className={`spa-nav-link ${isActive ? "active" : ""}`}
    >
      {item.label}
    </Link>
  );
}

// Reusable booking button
function BookButton({ locale = "en", onClick }) {
  const t = createTranslator(locale);
  const siteData = getSiteData(locale);
  const whatsappNumber = siteData.whatsapp.replace(/\D/g, "");
  const { label, fallbackHref } = navigationData.booking;
  const bookingUrl = whatsappNumber
    ? `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(siteData.messages.booking)}`
    : siteData.phone
      ? `tel:${siteData.phone}`
      : localizePath(fallbackHref, locale);

  return (
    <a
      href={bookingUrl}
      target={whatsappNumber ? "_blank" : undefined}
      rel={whatsappNumber ? "noopener noreferrer" : undefined}
      className="spa-book-button btn-primary"
      onClick={onClick}
    >
      <span>{whatsappNumber || siteData.phone ? t(label) : t("Visit the Spa")}</span>
      {whatsappNumber ? (
        <FaWhatsapp size={18} aria-hidden="true" />
      ) : (
        <ArrowUpRight size={18} aria-hidden="true" />
      )}
    </a>
  );
}

export default function Navbar({ locale = "en" } = {}) {
  const t = createTranslator(locale);
  const [openPathname, setOpenPathname] = useState(null);
  const [scrolled, setScrolled] = useState(false);

  const pathname = localizePath(usePathname().replace(/\/$/, "") || "/", "en");
  const isOpen = openPathname === pathname;

  const { brand, links } = translateContent(locale, navigationData);
  const { phone, whatsapp } = getSiteData(locale);
  const whatsappNumber = whatsapp.replace(/\D/g, "");

  const closeMenu = () => setOpenPathname(null);

  // Navbar background on scroll
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Close menu using Escape key
  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setOpenPathname(null);
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, []);

  return (
    <header
      className={`spa-navbar ${scrolled ? "scrolled" : ""}`}
    >
      <div className="spa-nav-container">
        {/* Brand Logo */}
        <Link
          href={localizePath(brand.href, locale)}
          className="spa-brand"
          onClick={closeMenu}
          aria-label={t("{1} home", brand.name)}
        >
          <Image
            src={brand.logo}
            alt=""
            width={900}
            height={190}
            className="spa-logo"
            priority
          />
        </Link>

        {/* Desktop Navigation */}
        <nav
          className="spa-desktop-nav"
          aria-label={t("Main navigation")}
        >
          {links.map((item) => (
            <NavLink locale={locale}
              key={item.id}
              item={item}
              pathname={pathname}
            />
          ))}
        </nav>

        {/* Desktop Actions */}
        <div className="spa-desktop-actions">
          {phone && (
            <a
              href={`tel:${phone}`}
              className="spa-call-icon"
              aria-label={t("Call {1}", brand.name)}
            >
              <Phone size={19} />
            </a>
          )}

          <BookButton locale={locale} />
        </div>

        <div className="spa-nav-controls">
          <div className="spa-language-switch" role="group" aria-label={t("Choose language")} dir="ltr">
            {languages.map(({ code, label }) => (
              <Link
                key={code}
                href={localizePath(pathname, code)}
                hrefLang={code}
                lang={code}
                aria-current={locale === code ? "true" : undefined}
                className="spa-language-option"
                onClick={closeMenu}
              >
                {label}
              </Link>
            ))}
          </div>

          <button
            type="button"
            className="spa-mobile-toggle"
            onClick={() => setOpenPathname(isOpen ? null : pathname)}
            aria-label={isOpen ? t("Close menu") : t("Open menu")}
            aria-expanded={isOpen}
            aria-controls="spa-mobile-menu"
          >
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Overlay */}
      {isOpen && (
        <div
          className="spa-mobile-overlay"
          onClick={closeMenu}
          aria-hidden="true"
        />
      )}

      {/* Mobile Navigation */}
      <div
        id="spa-mobile-menu"
        className={`spa-mobile-menu ${isOpen ? "open" : ""}`}
        inert={!isOpen}
      >
        <div className="spa-mobile-inner">
          <nav aria-label={t("Mobile navigation")}>
            {links.map((item) => (
              <NavLink locale={locale}
                key={item.id}
                item={item}
                pathname={pathname}
                onClick={closeMenu}
              />
            ))}
          </nav>

          <div className="spa-mobile-actions">
            <BookButton locale={locale} onClick={closeMenu} />

            {phone && (
              <a
                href={`tel:${phone}`}
                className="spa-mobile-call"
              >
                <Phone size={18} />
                {t("Call Us")}
              </a>
            )}

            {whatsappNumber && (
              <a
                href={`https://wa.me/${whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="spa-mobile-whatsapp"
              >
                <FaWhatsapp size={18} aria-hidden="true" />
                {t("WhatsApp")}
              </a>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
