import React, { useCallback, useState } from 'react';
import Image from 'next/image';
import styles from '@/styles/InvestmentOpportunities.module.css';
import CityGrowth from './CityGrowth';
import TopProjects from './TopProjects';
import MarketGrowth from './MarketGrowth';
import WhyDubaiSection from './WhyDubaiSection';
import InvestorsPick from './InvestorsPick';
import CityComparison from './CityComparison';
import { INVESTOR_BANNER_SLIDES } from './investData';

function Hero() {
  const [activeSlide, setActiveSlide] = useState(0);
  const slides = INVESTOR_BANNER_SLIDES;
  const current = slides[activeSlide];

  const handlePrev = useCallback(() => {
    setActiveSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  }, [slides.length]);

  const handleNext = useCallback(() => {
    setActiveSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  }, [slides.length]);

  return (
    <section className={styles.heroSection} data-hero aria-labelledby="inv-hero-title">
      <div className={styles.heroFrameWrap}>
        <div className={styles.heroGlassFrame}>
          {/* Background slides */}
          <div className={styles.heroSlideTrack}>
            {slides.map((s, idx) => (
              <div
                key={s.id}
                className={`${styles.heroSlide} ${idx === activeSlide ? styles.heroSlideActive : ''}`}
                aria-hidden={idx !== activeSlide}
              >
                <Image
                  src={s.image}
                  alt={s.title}
                  fill
                  priority={idx === 0}
                  className={styles.heroSlideImg}
                />
                <div className={styles.heroSlideWash} />
              </div>
            ))}
          </div>

          {/* Right vertical text */}
          <div className={styles.bannerScrollHint} aria-hidden="true">
            <span>SCROLL TO EXPLORE OPPORTUNITIES</span>
          </div>

          {/* Center property hero text */}
          <div className={styles.bannerCenterContent}>
            {current.tag && <p className={styles.bannerTagline}>{current.tag}</p>}
            <h1 id="inv-hero-title" className={styles.bannerTitle}>
              {current.title}
            </h1>
            <p className={styles.bannerSubtitle}>{current.subtitle}</p>
          </div>

          {/* Floating glass dock at bottom */}
          <div className={styles.bannerBottomDock}>
            <button
              type="button"
              onClick={handlePrev}
              className={styles.dockNavBtn}
              aria-label={`Previous: ${current.prevTitle}`}
            >
              <span className={styles.dockArrowCircle}>
                <i className="fas fa-chevron-left" />
              </span>
              <span className={styles.dockNavInfo}>
                <small>{current.prevLabel}</small>
                <strong>{current.prevTitle}</strong>
              </span>
            </button>

            <div className={styles.dockStatsList}>
              {current.stats.map((stat, i) => (
                <div key={i} className={styles.dockStatItem}>
                  {stat.icon && <i className={stat.icon} aria-hidden="true" />}
                  <span>{stat.label}</span>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={handleNext}
              className={`${styles.dockNavBtn} ${styles.dockNavBtnNext}`}
              aria-label={`Next: ${current.nextTitle}`}
            >
              <span className={styles.dockNavInfo}>
                <small>{current.nextLabel}</small>
                <strong>{current.nextTitle}</strong>
              </span>
              <span className={styles.dockArrowCircle}>
                <i className="fas fa-chevron-right" />
              </span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function InvestHub() {
  return (
    <div className={styles.page}>
      <Hero />
      <CityGrowth />
      <TopProjects />
      <MarketGrowth />
      <WhyDubaiSection />
      <InvestorsPick />
      <CityComparison />
    </div>
  );
}
