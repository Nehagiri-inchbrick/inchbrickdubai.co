import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import styles from '@/styles/InvestmentOpportunities.module.css';

const WHY_DUBAI_STATS = [
  { icon: 'fas fa-chart-line', value: '6% – 9%', label: 'RENTAL YIELDS' },
  { icon: 'fas fa-percent', value: '0% Tax', label: 'PROPERTY & GAINS' },
  { icon: 'far fa-id-card', value: '10-Year', label: 'GOLDEN VISA' },
  { icon: 'fas fa-shield-alt', value: '100%', label: 'FOREIGN FREEHOLD' },
];

/**
 * Full-bleed "Why Dubai" showcase matching the centered luxury midnight-gold
 * editorial layout with vertical-divided stats and glowing gold pill CTA.
 */
export default function WhyDubaiSection() {
  return (
    <section className={styles.whyFullSection} id="why-dubai" aria-labelledby="why-dubai-full-title">
      <Image
        src="/images/hero-residence-night.jpg"
        alt="Dubai luxury skyline at night"
        fill
        sizes="100vw"
        className={styles.whyFullBgImg}
      />
      <div className={styles.whyFullWash} aria-hidden="true" />

      <div className={`${styles.wrap} ${styles.whyFullInner}`}>
        <header className={styles.whyFullHeader}>
          <div className={styles.whyFullEyebrowWrap}>
            <span className={styles.whyFullRule} aria-hidden="true" />
            <span className={styles.whyFullEyebrow}>GLOBAL WEALTH DESTINATION</span>
            <span className={styles.whyFullRule} aria-hidden="true" />
          </div>
          <h2 id="why-dubai-full-title" className={styles.whyFullTitle}>
            Why <em>Dubai</em>
          </h2>
          <p className={styles.whyFullLead}>
            A tax-free global hub combining strong rental yields, USD-pegged
            <br />
            currency stability, RERA escrow protection, and world-class luxury living.
          </p>
        </header>

        <div className={styles.whyFullStatsRow}>
          {WHY_DUBAI_STATS.map((item) => (
            <div key={item.label} className={styles.whyFullStatCol}>
              <i className={item.icon} aria-hidden="true" />
              <strong>{item.value}</strong>
              <span>{item.label}</span>
            </div>
          ))}
        </div>

        <div className={styles.whyFullCtaWrap}>
          <Link href="/contact-us" className={styles.whyFullCta}>
            <span>SPEAK WITH AN ADVISOR</span>
            <i className="fas fa-arrow-right" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
