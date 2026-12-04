import Image from "next/image";
import Link from "next/link";

import {
  Flower2,
  Sparkles,
  HeartHandshake,
  ShieldCheck,
  ArrowUpRight,
  ArrowRight,
} from "lucide-react";

import { getAboutData } from "@/data/about";
import "@/styles/about.css";
import { createTranslator, localizePath } from "@/i18n";

const icons = {
  flower: Flower2,
  sparkles: Sparkles,
  heart: HeartHandshake,
  shield: ShieldCheck,
};

// Reusable About Feature Component
function AboutFeature({ feature }) {
  const Icon = icons[feature.icon] || Flower2;

  return (
    <div className="about-feature">
      <div className="about-feature-icon">
        <Icon
          size={22}
          strokeWidth={1.5}
          aria-hidden="true"
        />
      </div>

      <span>{feature.title}</span>
    </div>
  );
}

// Reusable Philosophy Card
function PhilosophyCard({ item }) {
  const Icon = icons[item.icon] || Flower2;

  return (
    <article className="about-philosophy-card">
      <div className="about-philosophy-icon">
        <Icon
          size={30}
          strokeWidth={1.3}
          aria-hidden="true"
        />
      </div>

      <h3>{item.title}</h3>

      <p>{item.description}</p>
    </article>
  );
}

// Main About Section
export default function AboutSection({
  locale = "en",
  data = getAboutData(locale),
  headingLevel = "h2",
}) {
  const t = createTranslator(locale);
  const {
    subtitle,
    title,
    highlight,
    description,
    images,
    badge,
    features,
    buttons,
    philosophy,
  } = data;
  const Heading = headingLevel;

  return (
    <section
      className="spa-about-section"
      id="about"
      aria-labelledby="about-heading"
    >
      {/* Decorative Background */}
      <div className="about-decoration" aria-hidden="true">
        <Flower2 size={450} strokeWidth={0.3} />
      </div>

      <div className="spa-about-container">
        <div className="about-main-grid">

          {/* Left Side - Images */}
          <div className="about-visual">

            <div className="about-image-frame" aria-hidden="true" />

            <div className="about-main-image">
              {images?.main && (
                <Image
                  src={images.main.src}
                  alt={images.main.alt}
                  fill
                  sizes="(max-width: 768px) 75vw, (max-width: 1200px) 38vw, 520px"
                  className="about-photo"
                />
              )}
            </div>

            <div className="about-secondary-image">
              {images?.secondary && (
                <Image
                  src={images.secondary.src}
                  alt={images.secondary.alt}
                  fill
                  sizes="(max-width: 768px) 42vw, 290px"
                  className="about-photo"
                />
              )}
            </div>

            {/* Golden Wellness Badge */}
            <div className="about-badge">
              <Flower2
                size={35}
                strokeWidth={1.2}
                aria-hidden="true"
              />

              <strong>{badge.title}</strong>

              <span>{badge.subtitle}</span>
            </div>

            <span className="about-image-caption">
              {t("Illustrative spa photography")}
            </span>
          </div>

          {/* Right Side - Content */}
          <div className="about-content">

            <div className="about-subtitle">
              <span className="about-gold-line" />

              {subtitle}
            </div>

            <Heading
              className="about-heading"
              id="about-heading"
            >
              {title}

              <span>{highlight}</span>
            </Heading>

            <div className="about-description">
              {description.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            {/* Dynamic Features */}
            <div className="about-features-grid">
              {features.map((feature) => (
                <AboutFeature
                  key={feature.id}
                  feature={feature}
                />
              ))}
            </div>

            {/* Buttons */}
            <div className="about-buttons">
              <Link
                href={localizePath(buttons.primary.href, locale)}
                className="about-primary-btn"
              >
                {buttons.primary.label}
                <ArrowUpRight size={18} />
              </Link>

              <Link
                href={localizePath(buttons.secondary.href, locale)}
                className="about-secondary-btn"
              >
                {buttons.secondary.label}
                <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </div>

        {/* Wellness Philosophy */}
        <div className="about-philosophy-grid">
          {philosophy.map((item) => (
            <PhilosophyCard
              key={item.id}
              item={item}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
