"use client";

import {
  useState,
  useRef,
  useEffect,
  useSyncExternalStore,
} from "react";
import Image from "next/image";
import Link from "next/link";

import { Swiper, SwiperSlide } from "swiper/react";

import {
  Autoplay,
  EffectFade,
  A11y,
  Keyboard,
} from "swiper/modules";

import { FaWhatsapp } from "react-icons/fa";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
} from "lucide-react";

import { getHeroData } from "@/data/hero";
import { getSiteData } from "@/data/site";

import "swiper/css";
import "swiper/css/effect-fade";

import "@/styles/hero.css";
import { createTranslator, localizePath } from "@/i18n";

const reducedMotionQuery = "(prefers-reduced-motion: reduce)";

function subscribeToMotionPreference(onChange) {
  const mediaQuery = window.matchMedia(reducedMotionQuery);
  mediaQuery.addEventListener("change", onChange);

  return () => mediaQuery.removeEventListener("change", onChange);
}

function getMotionPreference() {
  return window.matchMedia(reducedMotionQuery).matches;
}

function getServerMotionPreference() {
  return false;
}

function subscribeToClient() {
  return () => {};
}

function HeroContent({ locale = "en", slide, index }) {
  const t = createTranslator(locale);
  const siteData = getSiteData(locale);
  const whatsapp = siteData.whatsapp.replace(/\D/g, "");
  const bookingUrl = whatsapp
    ? `https://wa.me/${whatsapp}?text=${encodeURIComponent(siteData.messages.booking)}`
    : siteData.phone
      ? `tel:${siteData.phone}`
      : slide.primaryButton.href;
  const Heading = index === 0 ? "h1" : "h2";

  return (
    <div className="hero-content">
      <p className="hero-subtitle">{siteData.name}</p>
      <Heading className="hero-title">
        {slide.title}
        {slide.highlight && <> <span className="hero-highlight">{slide.highlight}</span></>}
      </Heading>

      {slide.description && <p className="hero-description">{slide.description}</p>}

      <div className="hero-buttons">
        <Link
          href={localizePath(bookingUrl, locale)}
          target={whatsapp ? "_blank" : undefined}
          rel={whatsapp ? "noopener noreferrer" : undefined}
          className="hero-primary-btn btn-primary"
        >
          {whatsapp || siteData.phone ? slide.primaryButton.label : t("Plan Your Visit")}
          {whatsapp ? (
            <FaWhatsapp size={18} aria-hidden="true" />
          ) : (
            <ArrowUpRight size={18} aria-hidden="true" />
          )}
        </Link>

        <Link href={localizePath(slide.secondaryButton.href, locale)} className="hero-secondary-btn">
          {slide.secondaryButton.label}
          <ArrowUpRight size={18} aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}

function HeroSlide({ locale = "en", slide, index, inactive }) {
  return (
    <div className="hero-slide" data-first-slide={index === 0 || undefined} inert={inactive}>
      <div className="hero-image-wrapper" aria-hidden="true">
        {slide.image && (
          <Image
            src={slide.image}
            alt=""
            fill
            sizes="100vw"
            preload={index === 0}
            className="hero-background-image"
          />
        )}
      </div>

      <div className="hero-frame" />

      <div className="hero-container">
        <HeroContent locale={locale} slide={slide} index={index} />
      </div>
    </div>
  );
}

// Main Hero Slider
export default function HeroSlider({ locale = "en", data = getHeroData(locale) }) {
  const t = createTranslator(locale);
  const siteData = getSiteData(locale);
  const swiperRef = useRef(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const [userPlayback, setUserPlayback] = useState(null);
  const isClient = useSyncExternalStore(subscribeToClient, () => true, () => false);
  const prefersReducedMotion = useSyncExternalStore(
    subscribeToMotionPreference,
    getMotionPreference,
    getServerMotionPreference
  );
  const { slides, autoplayDelay } = data;
  const hasMultipleSlides = slides.length > 1;
  const isPlaying = hasMultipleSlides && (userPlayback ?? !prefersReducedMotion);

  useEffect(() => {
    const swiper = swiperRef.current;
    if (!swiper || swiper.destroyed || swiper.autoplay.running === isPlaying) return;

    if (isPlaying) {
      swiper.autoplay.start();
    } else {
      swiper.autoplay.stop();
    }
  }, [isPlaying]);

  const toggleAutoplay = () => {
    setUserPlayback(!isPlaying);
  };

  return (
    <section
      className="spa-hero dark-section"
      aria-label={t("{1} introduction", siteData.name)}
      aria-roledescription={t("carousel")}
    >
      <div className="hero-slider-wrapper">
        {isClient ? (
          <Swiper
            modules={[Autoplay, EffectFade, A11y, Keyboard]}
            onSwiper={(swiper) => {
              swiperRef.current = swiper;
            }}
            onSlideChange={(swiper) => {
              setActiveIndex(swiper.realIndex);
            }}
            effect="fade"
            fadeEffect={{ crossFade: true }}
            speed={prefersReducedMotion ? 0 : 1200}
            loop={hasMultipleSlides}
            autoplay={{
              enabled: isPlaying,
              delay: autoplayDelay,
              disableOnInteraction: false,
              pauseOnMouseEnter: true,
            }}
            keyboard={{ enabled: hasMultipleSlides, onlyInViewport: true }}
            a11y={{
              enabled: true,
              prevSlideMessage: t("Previous slide"),
              nextSlideMessage: t("Next slide"),
              firstSlideMessage: t("This is the first slide"),
              lastSlideMessage: t("This is the last slide"),
            }}
            className="hero-swiper"
          >
            {slides.map((slide, index) => (
              <SwiperSlide key={slide.id}>
                <HeroSlide locale={locale} slide={slide} index={index} inactive={activeIndex !== index} />
              </SwiperSlide>
            ))}
          </Swiper>
        ) : (
          slides[0] && <HeroSlide locale={locale} slide={slides[0]} index={0} />
        )}

      
      </div>
    </section>
  );
}
