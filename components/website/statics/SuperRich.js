import Image from 'next/image';
import React from 'react';
import styles from '@/styles/MarketStatics.module.css';

const PILLARS = [
  {
    icon: 'fa-solid fa-percent',
    title: '0% Tax Regime',
    text: 'Zero personal income tax, zero capital gains tax, and zero annual property tax on residential assets.',
  },
  {
    icon: 'fa-solid fa-coins',
    title: '6%–9% Net Yields',
    text: 'Rental returns consistently outpace London, New York, Hong Kong, and Singapore.',
  },
  {
    icon: 'fa-solid fa-passport',
    title: '10-Year Golden Visa',
    text: 'Long-term renewable residency for investors and families on qualifying AED 2M+ properties.',
  },
  {
    icon: 'fa-solid fa-shield-halved',
    title: 'USD-Pegged Stability',
    text: 'AED pegged to the US Dollar with RERA escrow protection and transparent DLD title deeds.',
  },
];

const SuperRich = () => {
  return (
    <div className={styles.moduleWrap}>
      <h4 className={styles.moduleTitle}>
        Why Global Millionaires &amp; Family Offices Are Choosing Dubai
      </h4>

      <p className={styles.leadText}>
        From global founders and institutional leaders to European and Asian HNW families, capital continues to flow
        into Dubai&apos;s prime freehold districts. Compared to legacy cities like London, New York, and Hong Kong,
        Dubai combines lower entry prices per square foot with superior net yields and business-friendly residency.
      </p>

      <div className={styles.pillarsGrid}>
        {PILLARS.map((pillar) => (
          <div className={styles.pillarCard} key={pillar.title}>
            <div className={styles.pillarIcon}>
              <i className={pillar.icon} aria-hidden="true" />
            </div>
            <div className={styles.pillarTitle}>{pillar.title}</div>
            <p className={styles.pillarText}>{pillar.text}</p>
          </div>
        ))}
      </div>

      <div className={styles.mediaFrame}>
        <Image
          src={`${process.env.API_URL}/common/statics.png`}
          width={1600}
          height={900}
          alt="Global HNW investor inflows into Dubai real estate"
          className={styles.mediaImg}
        />
      </div>
    </div>
  );
};

export default SuperRich;
