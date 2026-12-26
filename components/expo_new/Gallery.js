import React, { useMemo, useState, useRef } from "react";
import styles from "../../styles/expo_new/Gallery.module.css";
import Image from "next/image";
import { imageKitLoader, ImagePath } from "@/helper/Helper";
import Link from "next/link";

const FALLBACK_GALLERY = [
  {
    thumbnails: "/images/dubai-skyline-bg.jpg",
    title: "Dubai Property Expo Keynote & VIP Lounge",
    isLocal: true,
  },
  {
    thumbnails: "/images/dubai-frame-expo.jpg",
    title: "Private Investor Consultation",
    isLocal: true,
  },
  {
    thumbnails: "/images/banner.jpg",
    title: "Master Developer Showcase",
    isLocal: true,
  },
  {
    thumbnails: "/images/market-skyline.jpg",
    title: "Waterfront Residences Preview",
    isLocal: true,
  },
  {
    thumbnails: "/images/dubai-frame-expo.jpg",
    title: "Golden Visa Advisory Desk",
    isLocal: true,
  },
  {
    thumbnails: "/images/dubai-skyline-bg.jpg",
    title: "Global Investor Networking",
    isLocal: true,
  },
];

const Gallery = ({ data = [], section, event = [] }) => {
  const activeExpos = Array.isArray(event)
    ? event.filter((expo) => {
        const status = (expo.status || "").toUpperCase();
        return (
          status === "ACTIVE" ||
          (status === "UPCOMING" && Number(expo.default_status) === 1)
        );
      })
    : [];

  const description =
    ImagePath(section?.sectionSubHeading) ||
    "Browse stunning snapshots and exclusive property showcases from the Expo, capturing every memorable moment.";

  const slidesChunks = useMemo(() => {
    const validImages = Array.isArray(data)
      ? data.filter(
          (item) =>
            item &&
            item.thumbnails &&
            (!item.fileType ||
              item.fileType === "image" ||
              item.fileType === "undefined")
        )
      : [];

    const sourceList = validImages.length > 0 ? validImages : FALLBACK_GALLERY;

    const chunks = [];
    for (let i = 0; i < sourceList.length; i += 3) {
      chunks.push(sourceList.slice(i, i + 3));
    }
    return chunks;
  }, [data]);

  const totalSlides = slidesChunks.length;
  const [currentIndex, setCurrentIndex] = useState(0);
  const touchStartX = useRef(null);

  const safeIndex =
    totalSlides > 0 ? Math.min(currentIndex, totalSlides - 1) : 0;

  const handleNext = () => {
    if (totalSlides <= 1) return;
    setCurrentIndex((prev) => (prev + 1) % totalSlides);
  };

  const handlePrev = () => {
    if (totalSlides <= 1) return;
    setCurrentIndex((prev) => (prev - 1 + totalSlides) % totalSlides);
  };

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches?.[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null || totalSlides <= 1) return;
    const endX = e.changedTouches?.[0]?.clientX ?? touchStartX.current;
    const diff = touchStartX.current - endX;
    if (Math.abs(diff) > 45) {
      if (diff > 0) {
        handleNext();
      } else {
        handlePrev();
      }
    }
    touchStartX.current = null;
  };

  return (
    <section className={styles.gallerySection} id="gallery">
      <div className={styles.container}>
        <div className={styles.dFlex}>
          <div>
            <div className={styles.galleryKicker}>EXPO HIGHLIGHTS</div>
            <h2 className={styles.galleryHeading}>
              {section?.sectionHeading || (
                <>
                  Gallery of <em>Expo Moments</em> that Matter
                </>
              )}
            </h2>
            <p
              className={styles.lead}
              dangerouslySetInnerHTML={{ __html: description }}
            />
          </div>

          {activeExpos.length > 0 ? (
            <Link className={styles.btnClass} href="/expo-invitation">
              Grab FREE VIP Pass
            </Link>
          ) : (
            <Link className={`${styles.btn} ${styles.ghost}`} href="/contact-us">
              Talk to Us
            </Link>
          )}
        </div>
      </div>

      {/* ---------- SLIDER ---------- */}
      <div
        className={styles.gallerySlider}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <div
          className={styles.slides}
          style={{ transform: `translateX(-${safeIndex * 100}%)` }}
        >
          {slidesChunks.map((chunk, slideIndex) => {
            const hasSmall = chunk.length > 1;
            return (
              <div key={slideIndex} className={styles.gridSlide}>
                {/* BIG IMAGE */}
                <div className={styles.bigColumn}>
                  {chunk[0] && (
                    <div className={styles.imageCardBig}>
                      {chunk[0].isLocal ? (
                        <Image
                          src={chunk[0].thumbnails}
                          alt={chunk[0].title || "Gallery Image"}
                          fill
                          sizes="(max-width: 768px) 100vw, 60vw"
                          priority={slideIndex === 0}
                          className={styles.image}
                        />
                      ) : (
                        <Image
                          loader={imageKitLoader}
                          src={chunk[0].thumbnails}
                          alt={chunk[0].title || "Gallery Image"}
                          fill
                          sizes="(max-width: 768px) 100vw, 60vw"
                          priority={slideIndex === 0}
                          className={styles.image}
                        />
                      )}
                    </div>
                  )}
                </div>

                {/* SMALL IMAGES */}
                {hasSmall && (
                  <div className={styles.smallColumn}>
                    {chunk.slice(1).map((img, idx) => (
                      <div key={idx} className={styles.imageCardSmall}>
                        {img.isLocal ? (
                          <Image
                            src={img.thumbnails}
                            alt={img.title || "Gallery Image"}
                            fill
                            sizes="(max-width: 768px) 50vw, 25vw"
                            className={styles.image}
                          />
                        ) : (
                          <Image
                            loader={imageKitLoader}
                            src={img.thumbnails}
                            alt={img.title || "Gallery Image"}
                            fill
                            sizes="(max-width: 768px) 50vw, 25vw"
                            className={styles.image}
                          />
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* NAV ARROWS */}
        {totalSlides > 1 && (
          <>
            <button
              type="button"
              aria-label="Previous gallery slide"
              className={`${styles.arrow} ${styles.left}`}
              onClick={handlePrev}
            >
              <i className="fa-solid fa-arrow-left" />
            </button>
            <button
              type="button"
              aria-label="Next gallery slide"
              className={`${styles.arrow} ${styles.right}`}
              onClick={handleNext}
            >
              <i className="fa-solid fa-arrow-right" />
            </button>
          </>
        )}
      </div>

      {/* SLIDE DOTS */}
      {totalSlides > 1 && (
        <div className={styles.dotsBar}>
          {slidesChunks.map((_, idx) => (
            <button
              key={idx}
              type="button"
              aria-label={`Go to slide ${idx + 1}`}
              onClick={() => setCurrentIndex(idx)}
              className={`${styles.dot} ${
                idx === safeIndex ? styles.dotActive : ""
              }`}
            />
          ))}
        </div>
      )}
    </section>
  );
};

export default Gallery;
