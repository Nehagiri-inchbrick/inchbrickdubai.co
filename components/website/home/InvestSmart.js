import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import styles from '../../../styles/InvestSmart.module.css';

const scenarios = [
  {
    id: 'roi',
    area: 'High ROI Potential',
    location: 'Business Bay',
    beds: '1 - 3 BR',
    unit: 'Apartments',
    price: 1950000,
    growth: 35,
    yieldRange: '8% - 12%',
    handover: 'Q4 2027',
    tags: ['Prime location', 'Waterfront living', 'High rental demand'],
    note: 'Step into acquiring luxury-grade residences in Dubai’s finest rising corridors, before prices surge.',
    icon: 'chart',
    image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1600&q=85',
  },
  {
    id: 'creek',
    area: 'Dubai Creek Harbour',
    location: 'Dubai Creek Harbour',
    beds: '2 - 4 BR',
    unit: 'Suites',
    price: 2280000,
    growth: 28,
    yieldRange: '7% - 10%',
    handover: 'Q2 2028',
    tags: ['Skyline views', 'New waterfront hub', 'Early-phase equity'],
    note: 'A next-generation waterfront district where early-phase buyers see rapid equity gains.',
    icon: 'pin',
    image: 'https://images.unsplash.com/photo-1518684079-3c830dcef090?auto=format&fit=crop&w=1600&q=85',
  },
  {
    id: 'hills',
    area: 'Dubai Hills Estate',
    location: 'Dubai Hills Estate',
    beds: '3 - 5 BR',
    unit: 'Townhouses',
    price: 3850000,
    growth: 22,
    yieldRange: '6% - 8%',
    handover: 'Ready / 2027',
    tags: ['Family community', 'Golf & parks', 'Top schools nearby'],
    note: 'Dubai’s leading green family community with championship golf, schools and parks.',
    icon: 'home',
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1600&q=85',
  },
];

const aed = (value) => `AED ${value.toLocaleString('en-US')}`;

const TabIcon = ({ type }) => {
  if (type === 'pin') {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 21s-6-5.2-6-10a6 6 0 1 1 12 0c0 4.8-6 10-6 10Z" />
        <circle cx="12" cy="11" r="2.2" />
      </svg>
    );
  }
  if (type === 'home') {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 10.5 12 3l9 7.5" />
        <path d="M5 9v11h14V9" />
        <path d="M9.5 20v-6h5v6" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 19h16" />
      <path d="M6 16v-4M10 16v-7M14 16v-5M18 16V6" />
      <path d="M5 9l5-4 4 2 5-5" />
    </svg>
  );
};

const InvestSmart = () => {
  const [active, setActive] = useState(0);
  const item = scenarios[active];

  return (
    <section className={styles.section}>
      <span className={styles.goldArc} aria-hidden="true" />
      <div className={styles.wrap}>
        <div className={styles.layout}>
          <div className={styles.copy}>
            <span className={styles.eyebrow}>WEALTH CREATION</span>
            <h2 className={styles.title}>
              Enter Early. Watch Your <em>Capital Multiply</em> by Handover.
            </h2>
            <p className={styles.text}>
              Smart investors don&apos;t wait for completion. Step into acquiring
              luxury-grade residences in Dubai&apos;s finest rising corridors,
              before prices surge. Invest early, build wealth steadily.
            </p>

            <div className={styles.tabs} role="tablist" aria-label="Investment scenarios">
              {scenarios.map((scenario, index) => (
                <button
                  key={scenario.id}
                  type="button"
                  role="tab"
                  aria-selected={index === active}
                  className={`${styles.tab} ${index === active ? styles.tabActive : ''}`}
                  onClick={() => setActive(index)}
                >
                  <span className={styles.tabIcon} aria-hidden="true">
                    <TabIcon type={scenario.icon} />
                  </span>
                  <span className={styles.tabLabel}>{scenario.area}</span>
                  <i className="fas fa-chevron-right" aria-hidden="true" />
                </button>
              ))}
            </div>

            <div className={styles.actions}>
              <Link href="/off-plan-properties-in-dubai" className={styles.primary}>
                Explore Capital Growth <span aria-hidden="true">→</span>
              </Link>
              <Link href="#" data-bs-toggle="modal" data-bs-target="#triggerFrm" className={styles.secondary}>
                Talk to an Advisor
              </Link>
            </div>
          </div>

          <article className={styles.featureCard} key={item.id}>
            <div className={styles.featureMedia}>
              <Image
                src={item.image}
                alt={`${item.location} waterfront residences`}
                fill
                sizes="(max-width: 991px) 100vw, 52vw"
                unoptimized
              />
              <span className={styles.mediaShade} aria-hidden="true" />
              <span className={styles.featuredBadge}>FEATURED INVESTMENT</span>
              <span className={styles.growthBadge}>
                <strong>+{item.growth}%</strong>
                <small>EXPECTED GROWTH</small>
              </span>
            </div>

            <div className={styles.featureBody}>
              <div className={styles.featureTop}>
                <p className={styles.featureLoc}>
                  <svg width="14" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 21s-6-5.2-6-10a6 6 0 1 1 12 0c0 4.8-6 10-6 10Z" />
                    <circle cx="12" cy="11" r="2.2" />
                  </svg>
                  {item.location}
                </p>
                <div className={styles.featurePrice}>
                  <strong>{aed(item.price)}</strong>
                  <small>Starting Price</small>
                </div>
              </div>

              <div className={styles.metrics}>
                <div className={styles.metric}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
                    <path d="M3 18v-5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v5" />
                    <path d="M5 11V7a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v4" />
                  </svg>
                  <div>
                    <strong>{item.beds}</strong>
                    <span>{item.unit}</span>
                  </div>
                </div>
                <div className={styles.metric}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
                    <path d="M4 19h16M6 16v-5M10 16V8M14 16v-7M18 16V6" />
                  </svg>
                  <div>
                    <strong>{item.yieldRange}</strong>
                    <span>Expected ROI</span>
                  </div>
                </div>
                <div className={styles.metric}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
                    <rect x="4" y="5" width="16" height="16" rx="2" />
                    <path d="M4 10h16M8 3v4M16 3v4" />
                  </svg>
                  <div>
                    <strong>{item.handover}</strong>
                    <span>Handover</span>
                  </div>
                </div>
              </div>

              <p className={styles.featureTags}>
                {item.tags.map((tag, i) => (
                  <React.Fragment key={tag}>
                    {i > 0 && <span className={styles.tagDot}>|</span>}
                    <span>{tag}</span>
                  </React.Fragment>
                ))}
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
};

export default InvestSmart;
