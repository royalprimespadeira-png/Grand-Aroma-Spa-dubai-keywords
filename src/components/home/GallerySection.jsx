"use client";

import {
  useState,
  useEffect,
  useRef,
} from "react";

import Image from "next/image";
import Link from "next/link";

import {
  Flower2,
  ArrowUpRight,
  X,
  ChevronLeft,
  ChevronRight,
  Images,
} from "lucide-react";

import GalleryCard from "@/components/cards/GalleryCard";
import galleryData from "@/data/gallery";

import "@/styles/gallery.css";
import { createTranslator, localizePath, translateContent } from "@/i18n";

// Reusable Gallery Filter
function GalleryFilter({
  locale = "en",
  categories,
  activeCategory,
  onChange,
}) {
  const t = createTranslator(locale);
  return (
    <div
      className="gallery-filters"
      role="group"
      aria-label={t("Filter gallery images")}
    >
      {categories.map((category) => (
        <button
          key={category.id}
          type="button"
          className={`gallery-filter-btn ${
            activeCategory === category.id
              ? "active"
              : ""
          }`}
          onClick={() => onChange(category.id)}
          aria-pressed={
            activeCategory === category.id
          }
        >
          {category.label}
        </button>
      ))}
    </div>
  );
}

// Reusable Full-Screen Lightbox
function GalleryLightbox({
  locale = "en",
  images,
  activeIndex,
  onClose,
  onChange,
}) {
  const t = createTranslator(locale);
  const dialogRef = useRef(null);
  const previousKey = locale === "ar" ? "ArrowRight" : "ArrowLeft";
  const nextKey = locale === "ar" ? "ArrowLeft" : "ArrowRight";

  const item = images[activeIndex];

  const previousImage = () => {
    onChange(
      (index) =>
        (index - 1 + images.length) % images.length
    );
  };

  const nextImage = () => {
    onChange(
      (index) => (index + 1) % images.length
    );
  };

  // Open native dialog and lock page scrolling
  useEffect(() => {
    const dialog = dialogRef.current;
    const previousOverflow =
      document.body.style.overflow;

    if (dialog && !dialog.open) {
      dialog.showModal();
    }

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow =
        previousOverflow;

      if (dialog?.open) {
        dialog.close();
      }
    };
  }, []);

  return (
    <dialog
      ref={dialogRef}
      className="gallery-lightbox"
      aria-label={t("Spa image gallery viewer")}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onKeyDown={(event) => {
        if (event.key === previousKey) {
          event.preventDefault();
          previousImage();
        } else if (event.key === nextKey) {
          event.preventDefault();
          nextImage();
        }
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="gallery-lightbox-inner">
        {/* Lightbox Header */}
        <div className="gallery-lightbox-header">
          <div className="gallery-lightbox-counter">
            <Images size={19} aria-hidden="true" />

            <span>
              {activeIndex + 1} / {images.length}
            </span>
          </div>

          <button
            type="button"
            className="gallery-lightbox-close"
            onClick={onClose}
            aria-label={t("Close image viewer")}
          >
            <X size={28} strokeWidth={1.5} />
          </button>
        </div>

        {/* Main Image */}
        <div className="gallery-lightbox-stage">
          <div
            className="gallery-lightbox-image"
            key={item.id}
          >
            <Image
              src={item.image}
              alt={item.alt}
              fill
              sizes="90vw"
              className="gallery-lightbox-photo"
            />
          </div>

          {images.length > 1 && (
            <>
              <button
                type="button"
                className="gallery-lightbox-arrow gallery-lightbox-prev"
                onClick={previousImage}
                aria-label={t("Previous image")}
              >
                <ChevronLeft
                  size={30}
                  strokeWidth={1.5}
                />
              </button>

              <button
                type="button"
                className="gallery-lightbox-arrow gallery-lightbox-next"
                onClick={nextImage}
                aria-label={t("Next image")}
              >
                <ChevronRight
                  size={30}
                  strokeWidth={1.5}
                />
              </button>
            </>
          )}
        </div>

        {/* Image Description */}
        <div
          className="gallery-lightbox-caption"
          aria-live="polite"
        >
          <h3>{item.title}</h3>
          {item.description && <p>{item.description}</p>}
        </div>

        {/* Thumbnail Navigation */}
        <div className="gallery-lightbox-thumbnails">
          {images.map((image, index) => (
            <button
              key={image.id}
              type="button"
              className={`gallery-thumbnail ${
                activeIndex === index
                  ? "active"
                  : ""
              }`}
              onClick={() => onChange(index)}
              aria-label={t("View {1}", image.title)}
              aria-current={
                activeIndex === index
                  ? "true"
                  : undefined
              }
            >
              <Image
                src={image.image}
                alt=""
                fill
                sizes="90px"
                className="gallery-thumbnail-image"
              />
            </button>
          ))}
        </div>
      </div>
    </dialog>
  );
}

// Main Gallery Section
export default function GallerySection({
  locale = "en",
  data = translateContent(locale, galleryData),
  showButton = true,
  limit = 7,
  headingLevel: Heading = "h2",
}) {
  const t = createTranslator(locale);
  const [activeCategory, setActiveCategory] =
    useState("all");

  const [activeIndex, setActiveIndex] =
    useState(null);

  const {
    subtitle,
    title,
    highlight,
    description,
    categories = [],
    images = [],
    button,
  } = data;

  const filteredImages =
    activeCategory === "all"
      ? images
      : images.filter(
          (item) =>
            item.category === activeCategory
        );

  const visibleImages =
    limit > 0
      ? filteredImages.slice(0, limit)
      : filteredImages;

  const openLightbox = (item) => {
    const index = visibleImages.findIndex(
      (image) => image.id === item.id
    );

    if (index !== -1) {
      setActiveIndex(index);
    }
  };

  const closeLightbox = () => {
    setActiveIndex(null);
  };

  const changeCategory = (category) => {
    setActiveCategory(category);
    setActiveIndex(null);
  };

  return (
    <section
      id="gallery"
      className="spa-gallery-section"
      aria-labelledby="gallery-heading"
    >
      {/* Decorative Flower */}
      <div
        className="gallery-decoration"
        aria-hidden="true"
      >
        <Flower2 size={500} strokeWidth={0.3} />
      </div>

      <div className="spa-gallery-container">
        {/* Section Heading */}
        <div className="gallery-section-heading">
          <div className="gallery-heading-icon">
            <Flower2 size={32} strokeWidth={1.2} aria-hidden="true" />
          </div>

          <div className="gallery-subtitle">
            <span className="gallery-gold-line" />

            {subtitle}

            <span className="gallery-gold-line" />
          </div>

          <Heading id="gallery-heading">
            {title}
            {highlight && <> <span>{highlight}</span></>}
          </Heading>

          <p>{description}</p>
        </div>

        {/* Category Filters */}
        {categories.length > 1 && (
          <GalleryFilter locale={locale}
            categories={categories}
            activeCategory={activeCategory}
            onChange={changeCategory}
          />
        )}

        {/* Gallery Grid */}
        <div
          className={`spa-gallery-grid ${
            activeCategory !== "all"
              ? "gallery-filtered-grid"
              : ""
          }`}
        >
          {visibleImages.map((item) => (
            <GalleryCard locale={locale}
              key={item.id}
              item={item}
              onOpen={openLightbox}
              categoryLabel={
                categories.find(
                  (category) =>
                    category.id === item.category
                )?.label || t("Gallery")
              }
            />
          ))}
        </div>

        {/* Empty State */}
        {visibleImages.length === 0 && (
          <div className="gallery-empty">
            <Images size={40} strokeWidth={1} aria-hidden="true" />

            <p>{t("No images available in this category.")}</p>
          </div>
        )}

        {/* Full Gallery Button */}
        {showButton && button && (
          <div className="gallery-bottom">
            <span className="gallery-bottom-line" />

            <Link
              href={localizePath(button.href, locale)}
              className="gallery-view-all"
            >
              {button.label}

              <ArrowUpRight size={19} />
            </Link>

            <span className="gallery-bottom-line" />
          </div>
        )}
      </div>

      {/* Image Lightbox */}
      {activeIndex !== null && visibleImages[activeIndex] && (
        <GalleryLightbox locale={locale}
          images={visibleImages}
          activeIndex={activeIndex}
          onClose={closeLightbox}
          onChange={setActiveIndex}
        />
      )}
    </section>
  );
}
