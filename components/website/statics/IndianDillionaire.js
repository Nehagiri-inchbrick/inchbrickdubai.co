import Image from 'next/image';
import React from 'react';
import styles from '@/styles/MarketStatics.module.css';

const IndianDillionaire = () => {
  return (
    <div className={styles.moduleWrap}>
      <h4 className={styles.moduleTitle}>
        Ultra-Prime Spotlight: Palm Jumeirah Record-Breaking Acquisitions
      </h4>

      <div className={styles.splitGrid}>
        <div className={styles.insightCol}>
          <p className={styles.leadText}>
            Dubai&apos;s ultra-luxury waterfront segment has repeatedly shattered regional price records as global
            industrialists and family offices establish permanent bases on Palm Jumeirah.
          </p>
          <p className={styles.leadText}>
            Indian billionaire Mukesh Ambani acquired a beachfront mansion on Palm Jumeirah for $80M in March 2022,
            followed in October 2022 by a custom-built 10-bedroom, 33,000 sq. ft. villa valued at $163M—cementing
            Dubai&apos;s status alongside London and Monaco for trophy real estate.
          </p>

          <div className={styles.miniKpiRow}>
            <div className={styles.miniKpi}>
              <div className={`${styles.miniKpiVal} ${styles.miniKpiValAccent}`}>$163M</div>
              <div className={styles.miniKpiLabel}>Record Palm Jumeirah Villa</div>
            </div>
            <div className={styles.miniKpi}>
              <div className={styles.miniKpiVal}>33,000 sq. ft.</div>
              <div className={styles.miniKpiLabel}>10-Bedroom Waterfront Estate</div>
            </div>
          </div>
        </div>

        <div className={styles.mediaFrame}>
          <Image
            src={`${process.env.API_URL}/common/ambani.webp`}
            width={1200}
            height={800}
            alt="Palm Jumeirah Ultra-Luxury Villa Acquisition"
            className={styles.mediaImg}
          />
        </div>
      </div>
    </div>
  );
};

export default IndianDillionaire;
