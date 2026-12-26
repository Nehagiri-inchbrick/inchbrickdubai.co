import React, { useCallback, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import styles from '@/styles/InvestmentOpportunities.module.css';
import { TOP_PROJECTS_DATA } from './investData';

/**
 * Single-project full-bleed showcase slider inside the container,
 * styled directly after the hero banner's glass frame and bottom dock.
 */
export default function TopProjects() {
  const { eyebrow, titleBefore, titleHighlight, projects } = TOP_PROJECTS_DATA;
  const [activeIndex, setActiveIndex] = useState(0);

  const total = projects.length;
  const current = projects[activeIndex];
  const prevProject = projects[activeIndex === 0 ? total - 1 : activeIndex - 1];
  const nextProject = projects[activeIndex === total - 1 ? 0 : activeIndex + 1];

  const handlePrev = useCallback(() => {
    setActiveIndex((prev) => (prev === 0 ? total - 1 : prev - 1));
  }, [total]);

  const handleNext = useCallback(() => {
    setActiveIndex((prev) => (prev === total - 1 ? 0 : prev + 1));
  }, [total]);

  return (
    <section className={styles.topProjectsSection} id="top-projects" aria-labelledby="top-projects-title">
      <div className={styles.wrap}>
        <header className={styles.topProjectsBar}>
          <div>
            <div className={styles.cityGrowthEyebrowWrap}>
              <span className={styles.cityGrowthRuleLine} aria-hidden="true" />
              <span className={styles.cityGrowthEyebrow}>{eyebrow}</span>
            </div>
            <h2 id="top-projects-title" className={styles.cityGrowthTitle}>
              {titleBefore} <em>{titleHighlight}</em>
            </h2>
          </div>

          <div className={styles.topProjectPagerDots} role="tablist" aria-label="Select featured Dubai project">
            {projects.map((p, idx) => (
              <button
                key={p.id}
                type="button"
                role="tab"
                aria-selected={idx === activeIndex}
                aria-label={`Show ${p.title}`}
                className={`${styles.topProjectDotBtn} ${idx === activeIndex ? styles.topProjectDotActive : ''}`}
                onClick={() => setActiveIndex(idx)}
              />
            ))}
          </div>
        </header>

        {/* Single Big Full-Image Banner Slider */}
        <div className={styles.topProjectStage}>
          <div className={styles.topProjectSlideTrack}>
            {projects.map((p, idx) => (
              <div
                key={p.id}
                className={`${styles.topProjectSlide} ${idx === activeIndex ? styles.topProjectSlideActive : ''}`}
                aria-hidden={idx !== activeIndex}
              >
                <Image
                  src={p.image}
                  alt={p.title}
                  fill
                  priority={idx === 0}
                  sizes="(max-width: 1320px) 100vw, 1240px"
                  className={styles.topProjectImg}
                />
                <div className={styles.topProjectWash} />
              </div>
            ))}
          </div>

          {/* Top Glass Badges */}
          <div className={styles.topProjectTopRow}>
            <span className={styles.topProjectTagPill}>
              <span className={styles.topProjectTagDot} aria-hidden="true" />
              {current.tag}
            </span>
            <span className={styles.topProjectCounterPill}>
              {String(activeIndex + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
            </span>
          </div>

          {/* Center Hero Content */}
          <div className={styles.topProjectCenter}>
            <p className={styles.topProjectMeta}>
              {current.developer} · {current.location}
            </p>
            <h3 className={styles.topProjectHeroTitle}>{current.title}</h3>
            <div className={styles.topProjectCtaRow}>
              <Link href={current.href} className={styles.topProjectBtnGold}>
                Explore Project
                <i className="fas fa-arrow-right" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Bottom Frosted Glass Dock matching Hero Banner */}
          <div className={styles.topProjectBottomDock}>
            <button
              type="button"
              className={styles.topProjectDockNav}
              onClick={handlePrev}
              aria-label={`Previous project: ${prevProject.title}`}
            >
              <span className={styles.topProjectDockCircle} aria-hidden="true">
                <i className="fas fa-arrow-left" />
              </span>
              <span className={styles.topProjectDockText}>
                <small>PREVIOUS</small>
                <strong>{prevProject.title}</strong>
              </span>
            </button>

            <div className={styles.topProjectDockStats}>
              <span className={styles.topProjectDockStat}>
                <i className="fas fa-coins" aria-hidden="true" />
                FROM {current.price}
              </span>
              <span className={styles.topProjectDockStat}>
                <i className="fas fa-file-invoice-dollar" aria-hidden="true" />
                {current.plan}
              </span>
              <span className={styles.topProjectDockStat}>
                <i className="fas fa-chart-line" aria-hidden="true" />
                {current.roi}
              </span>
            </div>

            <button
              type="button"
              className={`${styles.topProjectDockNav} ${styles.topProjectDockNavNext}`}
              onClick={handleNext}
              aria-label={`Next project: ${nextProject.title}`}
            >
              <span className={styles.topProjectDockText}>
                <small>NEXT</small>
                <strong>{nextProject.title}</strong>
              </span>
              <span className={styles.topProjectDockCircle} aria-hidden="true">
                <i className="fas fa-arrow-right" />
              </span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
