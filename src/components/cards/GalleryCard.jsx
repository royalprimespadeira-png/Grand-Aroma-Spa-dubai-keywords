import Image from "next/image";
import { Maximize2, ArrowUpRight } from "lucide-react";
import { createTranslator } from "@/i18n";

export default function GalleryCard({
  locale = "en",
  item,
  onOpen,
  categoryLabel,
}) {
  const t = createTranslator(locale);
  return (
    <article
      className={`spa-gallery-card gallery-size-${
        item.size || "normal"
      }`}
    >
      <button
        type="button"
        className="gallery-card-button"
        onClick={() => onOpen(item)}
        aria-label={t("View {1} in full screen", item.title)}
      >
        {/* Gallery Image */}
        <div className="gallery-image-wrapper">
          <Image
            src={item.image}
            alt={item.alt}
            fill
            loading="lazy"
            sizes="
              (max-width: 600px) 100vw,
              (max-width: 1024px) 50vw,
              33vw
            "
            className="gallery-card-image"
          />
        </div>

        {/* Dark Overlay */}
        <div className="gallery-card-overlay" />

        {/* Golden Frame */}
        <div
          className="gallery-card-frame"
          aria-hidden="true"
        />

        {/* Category Label */}
        <span className="gallery-card-category">
          {categoryLabel}
        </span>

        {/* Expand Icon */}
        <span className="gallery-expand-icon">
          <Maximize2 size={21} strokeWidth={1.5} />
        </span>

        {/* Image Content */}
        <div className="gallery-card-content">
          <div>
            <h3>{item.title}</h3>

            <p>{item.description}</p>
          </div>

          <ArrowUpRight
            size={22}
            className="gallery-card-arrow"
            aria-hidden="true"
          />
        </div>
      </button>
    </article>
  );
}