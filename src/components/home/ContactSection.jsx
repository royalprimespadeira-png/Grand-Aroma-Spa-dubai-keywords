"use client";

import { useState } from "react";
import Link from "next/link";

import { FaWhatsapp } from "react-icons/fa";
import {
  MapPin,
  Phone,
  Mail,
  Clock3,
  CalendarDays,
  Sparkles,
  Navigation,
} from "lucide-react";

import { formatContactNumber, getSiteData, getSpaDate } from "@/data/site";
import services from "@/data/services";
import "@/styles/contact.css";
import { createTranslator, localizePath, translateContent } from "@/i18n";

const initialFormData = {
  name: "",
  phone: "",
  service: "",
  date: "",
  time: "",
  message: "",
};

function normalizePhoneNumber(value) {
  const arabicDigits = "٠١٢٣٤٥٦٧٨٩۰۱۲۳۴۵۶۷۸۹";
  return value.replace(/[٠-٩۰-۹]/g, (digit) => String(arabicDigits.indexOf(digit) % 10));
}

export default function ContactSection({
  locale = "en",
  site = getSiteData(locale),
  title = getSiteData(locale).contact.title,
  subtitle = getSiteData(locale).contact.subtitle,
  showMap = true,
  showHeading = true,
  serviceList = translateContent(locale, services),
}) {
  const t = createTranslator(locale);
  const [formData, setFormData] = useState(initialFormData);

  const [error, setError] = useState("");

  const whatsappNumber = site.whatsapp?.replace(/\D/g, "");

  // Handle input changes

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));

    setError("");
  };

  // Handle appointment submission

  const handleSubmit = (event) => {
    event.preventDefault();

    setError("");

    if (!whatsappNumber) {
      setError(t("WhatsApp booking is currently unavailable."));
      return;
    }

    if (!formData.name.trim()) {
      setError(t("Please enter your full name."));
      return;
    }

    const customerPhone = normalizePhoneNumber(formData.phone);

    if (!/^\d{7,15}$/.test(customerPhone.replace(/\D/g, ""))) {
      setError(t("Please enter a valid mobile number."));
      return;
    }

    if (!formData.service) {
      setError(t("Please select a spa service."));
      return;
    }

    if (!formData.date || !formData.time) {
      setError(t("Please select your preferred date and time."));
      return;
    }

    if (formData.date < getSpaDate()) {
      setError(t("Please select a current or future date."));
      return;
    }

    const appointmentDate = new Date(`${formData.date}T${formData.time}+04:00`);

    if (!Number.isFinite(appointmentDate.getTime()) || appointmentDate <= new Date()) {
      setError(t("Please select a future appointment time."));
      return;
    }

    const bookingMessage = t(
      "Hello {1},\n\nI would like to request a spa appointment.\n\n*Appointment Details*\n\nName: {2}\nMobile Number: {3}\nService: {4}\nPreferred Date: {5}\nPreferred Time (Dubai): {6}\n\nAdditional Message:\n{7}\n\nPlease confirm availability and pricing.\n\nThank you.",
      site.name, formData.name.trim(), customerPhone, formData.service, formData.date,
      formData.time, formData.message || t("No additional message"),
    );

    const whatsappUrl =
      `https://wa.me/${whatsappNumber}?text=` +
      encodeURIComponent(bookingMessage);

    window.location.assign(whatsappUrl);
  };

  // Contact information array

  const contactItems = [
    {
      id: 1,
      icon: MapPin,
      title: t("Visit Our Spa"),
      description: site.address,
      href: site.googleMaps?.directionsUrl,
      external: true,
    },
    {
      id: 2,
      icon: Phone,
      title: t("Call Us"),
      description: formatContactNumber(site.phone),
      href: site.phone ? `tel:${site.phone}` : "",
    },
    {
      id: 6,
      icon: Phone,
      title: t("Alternate Phone"),
      description: site.alternatePhone !== site.phone ? formatContactNumber(site.alternatePhone) : "",
      href: site.alternatePhone ? `tel:${site.alternatePhone}` : "",
    },
    {
      id: 3,
      icon: FaWhatsapp,
      title: t("WhatsApp"),
      description: formatContactNumber(site.whatsapp),
      href: whatsappNumber
        ? `https://wa.me/${whatsappNumber}`
        : "",
      external: true,
    },
    {
      id: 4,
      icon: Mail,
      title: t("Email Address"),
      description: site.email,
      href: site.email ? `mailto:${site.email}` : "",
    },
    {
      id: 5,
      icon: Clock3,
      title: t("Opening Hours"),
      description: site.openingHours,
      href: "",
    },
  ].filter((item) => item.description);

  return (
    <section
      id="contact"
      className="contact-section"
    >
      {/* Background Decoration */}

      <div
        className="contact-glow contact-glow-left"
        aria-hidden="true"
      />

      <div
        className="contact-glow contact-glow-right"
        aria-hidden="true"
      />

      <div className="contact-container">

        {/* Section Heading */}

        {showHeading && (
          <div className="contact-heading">

            <div className="contact-subheading">

              <span />

              <Sparkles size={17} aria-hidden="true" />

              <p>{t("Connect With Us")}</p>

              <span />

            </div>

            <h2>{title}</h2>

            <p className="contact-heading-description">
              {subtitle}
            </p>

          </div>
        )}

        <div className="contact-grid">

          {/* Left Contact Information */}

          <div className="contact-info">

            <h2>{t("Address and Directions")}</h2>

            <p className="contact-info-description">
              {t("Find the spa and check the contact details below before your visit.")}
            </p>

            {!contactItems.length && !site.googleMaps?.directionsUrl && !site.googleMaps?.embedUrl && (
              <p className="contact-info-status">{t("Contact details are currently unavailable.")}</p>
            )}

            {contactItems.length > 0 && <div className="contact-info-list">

              {contactItems.map((item) => {
                  const Icon = item.icon;

                  return (
                    <div
                      key={item.id}
                      className="contact-info-item"
                    >

                      <div className="contact-info-icon">
                        <Icon size={23} aria-hidden="true" />
                      </div>

                      <div className="contact-info-text">

                        <h3>{item.title}</h3>

                        {item.href ? (
                          <a
                            href={item.href}
                            target={
                              item.external
                                ? "_blank"
                                : undefined
                            }
                            rel={
                              item.external
                                ? "noopener noreferrer"
                                : undefined
                            }
                          >
                            <bdi>{item.description}</bdi>
                          </a>
                        ) : (
                          <p>{item.description}</p>
                        )}

                      </div>

                    </div>
                  );
                })}

            </div>}

            {/* Contact Buttons */}

            {(site.phone || whatsappNumber) && <div className="contact-info-buttons">

              {site.phone && (
                <a
                  href={`tel:${site.phone}`}
                  className="contact-call-btn btn-primary"
                >
                  <Phone size={18} aria-hidden="true" />
                  {t("Call Now")}
                </a>
              )}

              {whatsappNumber && (
                <a
                  href={`https://wa.me/${whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-whatsapp-btn"
                >
                  <FaWhatsapp size={18} aria-hidden="true" />
                  {t("WhatsApp")}
                </a>
              )}

            </div>}

            {/* Get Directions */}

            {site.googleMaps?.directionsUrl && (
              <a
                href={site.googleMaps.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-direction-btn"
              >
                <Navigation size={18} aria-hidden="true" />
                {t("Get Directions")}
              </a>
            )}

          </div>

          {/* Right Booking Form */}

          {whatsappNumber ? (
            <div className="contact-form-card">

              <div className="contact-form-heading">

                <div className="contact-form-icon">
                  <CalendarDays size={28} aria-hidden="true" />
                </div>

                <h2 id="contact-booking-heading">{t("Book Your Session")}</h2>

              </div>

              <p className="contact-form-description" id="contact-form-status">
                {t("Request an appointment through WhatsApp. Select your preferred date and time in Dubai.")}
              </p>

              <form
                className="contact-form"
                onSubmit={handleSubmit}
                aria-labelledby="contact-booking-heading"
                aria-describedby="contact-form-status"
              >
                <fieldset className="contact-form-fields">
                  <legend className="sr-only">{t("Appointment details")}</legend>

                  {/* Full Name */}

                  <div className="contact-field">

                    <label htmlFor="contact-name">
                      {t("Full Name *")}
                    </label>

                    <input
                      id="contact-name"
                      dir="auto"
                      type="text"
                      name="name"
                      placeholder={t("Enter your full name")}
                      value={formData.name}
                      onChange={handleChange}
                      autoComplete="name"
                      maxLength={100}
                      required
                    />

                  </div>

                  {/* Mobile Number */}

                  <div className="contact-field">

                    <label htmlFor="contact-phone">
                      {t("Mobile Number *")}
                    </label>

                    <input
                      id="contact-phone"
                      dir="ltr"
                      type="tel"
                      name="phone"
                      placeholder={t("Enter your mobile number")}
                      value={formData.phone}
                      onChange={handleChange}
                      autoComplete="tel"
                      maxLength={20}
                      required
                    />

                  </div>

                  {/* Select Service */}

                  <div className="contact-field">

                    <label htmlFor="contact-service">
                      {t("Select Service *")}
                    </label>

                    <select
                      id="contact-service"
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      required
                    >
                      <option value="">
                        {t("Choose a spa treatment")}
                      </option>

                      {serviceList.map((service) => (
                        <option
                          key={service.id}
                          value={service.name}
                        >
                          {service.name}
                        </option>
                      ))}

                      <option value={t("Other Enquiry")}>
                        {t("Other Enquiry")}
                      </option>

                    </select>

                  </div>

                  {/* Date and Time */}

                  <div className="contact-form-row">

                    <div className="contact-field">

                      <label htmlFor="contact-date">
                        {t("Preferred Date *")}
                      </label>

                      <input
                        id="contact-date"
                        type="date"
                        name="date"
                        onFocus={(event) => {
                          event.currentTarget.min = getSpaDate();
                        }}
                        value={formData.date}
                        onChange={handleChange}
                        required
                      />

                    </div>

                    <div className="contact-field">

                      <label htmlFor="contact-time">
                        {t("Preferred Time *")}
                      </label>

                      <input
                        id="contact-time"
                        type="time"
                        name="time"
                        value={formData.time}
                        onChange={handleChange}
                        required
                      />

                    </div>

                  </div>

                  {/* Additional Message */}

                  <div className="contact-field">

                    <label htmlFor="contact-message">
                      {t("Additional Message")}
                    </label>

                    <textarea
                      id="contact-message"
                      dir="auto"
                      name="message"
                      placeholder={t("Tell us about your preferences...")}
                      rows={4}
                      maxLength={1000}
                      value={formData.message}
                      onChange={handleChange}
                    />

                  </div>

                  {/* Validation Error */}

                  {error && (
                    <p
                      className="contact-form-error"
                      role="alert"
                    >
                      {error}
                    </p>
                  )}

                  {/* Submit Button */}

                  <button
                    type="submit"
                    className="contact-submit-btn btn-primary"
                  >
                    <FaWhatsapp size={20} aria-hidden="true" />
                    {t("Book via WhatsApp")}
                  </button>
                </fieldset>

                <p className="contact-form-note">
                  {t("Your appointment request is subject to availability and confirmation by our team.")}
                </p>

              </form>
            </div>
          ) : (
            <div className="contact-form-card">
              <div className="contact-form-heading">
                <div className="contact-form-icon">
                  <MapPin size={28} aria-hidden="true" />
                </div>
                <h2>{t("Plan Your Spa Visit")}</h2>
              </div>
              <p className="contact-form-description">
                {t("Compare full-body massage, facials and packages for two before you visit. The Dubai spa guide has directions from nearby areas and appointment tips.")}
              </p>
              <Link href={localizePath("/dubai-spa-guide", locale)} className="contact-direction-btn">
                <Navigation size={18} aria-hidden="true" />
                {t("View Dubai Spa Guide")}
              </Link>
            </div>
          )}

        </div>

        {/* Google Maps */}

        {showMap && site.googleMaps?.embedUrl && (

          <div className="contact-map-section">

            <div className="contact-map-heading">

              <span className="contact-small-label">
                {t("Visit Our Wellness Destination")}
              </span>

              <h2>{t("Find {1}", site.name)}</h2>

              <p>
                {t("Get directions to our spa and discover your next relaxation experience.")}
              </p>

            </div>

            <div className="contact-map">

              <iframe
                src={site.googleMaps.embedUrl}
                title={t("{1} location on Google Maps", site.name)}
                width="100%"
                height="420"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />

            </div>

          </div>

        )}

      </div>
    </section>
  );
}
