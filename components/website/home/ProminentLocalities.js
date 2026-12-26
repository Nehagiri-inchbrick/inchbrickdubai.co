import React, { useState, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { imageKitLoader } from '@/helper/Helper';
import styles from '../../../styles/PrimeAreas.module.css';

const areas = [
  { name: 'Downtown Dubai', tag: 'Iconic', price: '1.6M', count: '1,240+', image: '/images/banners-home.png' },
  { name: 'Dubai Marina', tag: 'Waterfront', price: '1.2M', count: '980+', image: '/images/baystar-g-5.jpg' },
  { name: 'Palm Jumeirah', tag: 'Prestige', price: '3.5M', count: '420+', image: '/images/villa.webp' },
  { name: 'Business Bay', tag: 'Investor Pick', price: '950K', count: '860+', image: '/images/apartment.webp' },
  { name: 'Jumeirah Village Circle', tag: 'High Yield', price: '650K', count: '1,100+', image: '/images/townhouse.avif' },
  { name: 'Dubai Hills Estate', tag: 'Family', price: '1.4M', count: '540+', image: '/images/villa2.jpg' },
  { name: 'Dubai Creek Harbour', tag: 'Emerging', price: '1.3M', count: '380+', image: '/images/banner.jpg' },
  { name: 'MBR City', tag: 'Luxury', price: '1.8M', count: '460+', image: '/images/villa.webp' },
  { name: 'Jumeirah', tag: 'Beachside', price: '2.9M', count: '210+', image: '/images/baystar-g-5.jpg' },
  { name: 'Dubai South', tag: 'Growth', price: '550K', count: '320+', image: '/images/apartment.webp' },
];

const CARDS_PER_SLIDE = 3;

const findApiMatch = (data, areaName) => {
  if (!Array.isArray(data)) return null;
  const key = areaName.toLowerCase();
  return data.find((item) => item?.name && key.includes(item.name.toLowerCase())) || null;
};

const ProminentLocalities = ({ data }) => {
  const [index, setIndex] = useState(0);
  const [mobileIdx, setMobileIdx] = useState(0);
  const mobileRailRef = useRef(null);
  const totalSlides = Math.ceil(areas.length / CARDS_PER_SLIDE);

  const prev = () => setIndex((i) => (i - 1 + totalSlides) % totalSlides);
  const next = () => setIndex((i) => (i + 1) % totalSlides);

  const visibleAreas = areas.slice(index * CARDS_PER_SLIDE, index * CARDS_PER_SLIDE + CARDS_PER_SLIDE);

  const handleMobileScroll = () => {
    const el = mobileRailRef.current;
    if (!el || !el.children.length) return;
    const scrollLeft = el.scrollLeft;
    let closest = 0;
    let minDiff = Infinity;
    Array.from(el.children).forEach((child, idx) => {
      const diff = Math.abs(child.offsetLeft - el.offsetLeft - scrollLeft);
      if (diff < minDiff) {
        minDiff = diff;
        closest = idx;
      }
    });
    if (closest !== mobileIdx) setMobileIdx(closest);
  };

  const scrollToMobileCard = (idx) => {
    const el = mobileRailRef.current;
    if (!el || !el.children[idx]) return;
    el.scrollTo({ left: el.children[idx].offsetLeft - el.offsetLeft, behavior: 'smooth' });
    setMobileIdx(idx);
  };

  return (
    <section className={styles.section}>
      <div className={styles.wrap}>
        {/* Header row */}
        <div className={styles.header}>
          <div>
            <span className={styles.eyebrow}>PRIME NEIGHBOURHOODS</span>
            <h2 className={styles.title}>
              Where Dubai Loves <span>to Live &amp; Invest.</span>
            </h2>
          </div>
          <div className={styles.headerRight}>
            <Link href="/location-in-dubai" className={styles.viewAll}>
              Explore all communities <i className="fas fa-arrow-right" aria-hidden="true" />
            </Link>
            {/* Arrow controls */}
            <div className={styles.arrows}>
              <button
                className={styles.arrowBtn}
                onClick={prev}
                aria-label="Previous areas"
              >
                <i className="fas fa-arrow-left" aria-hidden="true" />
              </button>
              <span className={styles.slideCount}>
                {String(index + 1).padStart(2, '0')} / {String(totalSlides).padStart(2, '0')}
              </span>
              <button
                className={styles.arrowBtn}
                onClick={next}
                aria-label="Next areas"
              >
                <i className="fas fa-arrow-right" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* 3-column grid */}
        <div className={styles.sliderGrid}>
          {visibleAreas.map((area) => {
            const match = findApiMatch(data, area.name);
            const href = match?.slug ? `/location-in-dubai/${match.slug}` : '/location-in-dubai';

            return (
              <Link href={href} className={styles.card} key={area.name}>
                {match?.thumbnail ? (
                  <Image
                    loader={imageKitLoader}
                    src={match.thumbnail}
                    alt={area.name}
                    fill
                    sizes="(max-width: 767px) 100vw, (max-width: 1100px) 50vw, 33vw"
                    className={styles.image}
                  />
                ) : (
                  <Image
                    src={area.image}
                    alt={area.name}
                    fill
                    sizes="(max-width: 767px) 100vw, (max-width: 1100px) 50vw, 33vw"
                    className={styles.image}
                  />
                )}
                <span className={styles.shade} />
                <span className={styles.tag}>{area.tag}</span>
                <span className={styles.info}>
                  <span className={styles.name}>{area.name}</span>
                  <span className={styles.meta}>
                    <span>From AED {area.price}</span>
                    <span>{area.count} listings</span>
                  </span>
                </span>
              </Link>
            );
          })}
        </div>

        {/* Mobile single-card draggable snap slider (<= 767px) */}
        <div
          ref={mobileRailRef}
          onScroll={handleMobileScroll}
          className={styles.mobileDragSlider}
        >
          {areas.map((area) => {
            const match = findApiMatch(data, area.name);
            const href = match?.slug ? `/location-in-dubai/${match.slug}` : '/location-in-dubai';

            return (
              <Link href={href} className={`${styles.card} ${styles.mobileCard}`} key={`mob-${area.name}`}>
                {match?.thumbnail ? (
                  <Image
                    loader={imageKitLoader}
                    src={match.thumbnail}
                    alt={area.name}
                    fill
                    sizes="84vw"
                    className={styles.image}
                  />
                ) : (
                  <Image
                    src={area.image}
                    alt={area.name}
                    fill
                    sizes="84vw"
                    className={styles.image}
                  />
                )}
                <span className={styles.shade} />
                <span className={styles.tag}>{area.tag}</span>
                <span className={styles.info}>
                  <span className={styles.name}>{area.name}</span>
                  <span className={styles.meta}>
                    <span>From AED {area.price}</span>
                    <span>{area.count} listings</span>
                  </span>
                </span>
              </Link>
            );
          })}
        </div>

        <div className={styles.mobileDots}>
          {areas.map((area, i) => (
            <button
              key={`mob-dot-${area.name}`}
              type="button"
              className={`${styles.dot} ${i === mobileIdx ? styles.dotActive : ''}`}
              onClick={() => scrollToMobileCard(i)}
              aria-label={`Slide ${i + 1}`}
            />
          ))}
        </div>

        {/* Dot indicators */}
        <div className={styles.dots}>
          {Array.from({ length: totalSlides }).map((_, i) => (
            <button
              key={i}
              className={`${styles.dot} ${i === index ? styles.dotActive : ''}`}
              onClick={() => setIndex(i)}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProminentLocalities;
