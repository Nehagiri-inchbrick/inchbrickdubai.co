import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import styles from '@/styles/InvestmentOpportunities.module.css';
import { INVESTORS_PICK_DATA } from './investData';

/**
 * Investor's Pick section pairing a flagship banner-style hero pick
 * with three curated high-conviction Dubai investment cards.
 */
export default function InvestorsPick() {
  const { eyebrow, titleBefore, titleHighlight, lead, featured, picks } = INVESTORS_PICK_DATA;

  return (
    <section className={styles.investorsPickSection} id="investors-pick" aria-labelledby="investors-pick-title">
      <div className={styles.wrap}>
        <header className={styles.investorsPickHeader}>
          <div>
            <div className={styles.cityGrowthEyebrowWrap}>
              <span className={styles.cityGrowthRuleLine} aria-hidden="true" />
              <span className={styles.cityGrowthEyebrow}>{eyebrow}</span>
            </div>
            <h2 id="investors-pick-title" className={styles.cityGrowthTitle}>
              {titleBefore} <em>{titleHighlight}</em>
            </h2>
            <p className={styles.cityGrowthLead}>{lead}</p>
          </div>

          <Link href="/off-plan-properties-in-dubai" className={styles.investorsPickAllLink}>
            <span>Explore All Picks</span>
            <i className="fas fa-arrow-right" aria-hidden="true" />
          </Link>
        </header>

        <div className={styles.investorsPickLayout}>
          {/* Left: Flagship #1 Investor's Pick Card */}
          <article className={styles.pickHeroCard}>
            <Link href={featured.href} className={styles.pickHeroLink}>
              <Image
                src={featured.image}
                alt={featured.title}
                fill
                sizes="(max-width: 992px) 100vw, 48vw"
                className={styles.pickHeroImg}
              />
              <div className={styles.pickHeroWash} />

              <div className={styles.pickHeroTop}>
                <span className={styles.pickCrownPill}>
                  <i className="fas fa-crown" aria-hidden="true" />
                  {featured.badge}
                </span>
                <span className={styles.pickTagGlass}>{featured.tag}</span>
              </div>

              <div className={styles.pickHeroBottom}>
                <p className={styles.pickHeroEyebrow}>
                  {featured.developer} · {featured.location}
                </p>
                <h3 className={styles.pickHeroTitle}>{featured.title}</h3>
                <p className={styles.pickHeroSub}>{featured.subtitle}</p>

                <div className={styles.pickHeroDock}>
                  <div className={styles.pickHeroStats}>
                    <div>
                      <small>Entry Price</small>
                      <strong>{featured.price}</strong>
                    </div>
                    <span className={styles.pickDockSep} aria-hidden="true" />
                    <div>
                      <small>Target Return</small>
                      <strong>{featured.roi}</strong>
                    </div>
                    <span className={styles.pickDockSep} aria-hidden="true" />
                    <div>
                      <small>Payment</small>
                      <strong>{featured.plan}</strong>
                    </div>
                  </div>
                  <span className={styles.pickHeroCta} aria-hidden="true">
                    View Deal
                    <i className="fas fa-arrow-right" />
                  </span>
                </div>
              </div>
            </Link>
          </article>

          {/* Right: 3 Curated Pick Rows */}
          <div className={styles.pickListCol}>
            {picks.map((item) => (
              <article key={item.id} className={styles.pickRowCard}>
                <Link href={item.href} className={styles.pickRowLink}>
                  <div className={styles.pickRowThumb}>
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      sizes="120px"
                      className={styles.pickRowImg}
                    />
                  </div>

                  <div className={styles.pickRowInfo}>
                    <span className={styles.pickRowTag}>{item.tag}</span>
                    <h3 className={styles.pickRowTitle}>{item.title}</h3>
                    <p className={styles.pickRowLoc}>
                      <i className="fas fa-map-marker-alt" aria-hidden="true" />
                      {item.location}
                    </p>
                    <div className={styles.pickRowChips}>
                      <span>{item.price}</span>
                      <span>{item.plan}</span>
                    </div>
                  </div>

                  <div className={styles.pickRowRight}>
                    <div className={styles.pickRowRoiBox}>
                      <strong>{item.roi}</strong>
                      <small>{item.roiLabel}</small>
                    </div>
                    <span className={styles.pickRowArrow} aria-hidden="true">
                      <i className="fas fa-arrow-right" />
                    </span>
                  </div>
                </Link>
              </article>
            ))}

            <div className={styles.pickAdvisoryBar}>
              <div className={styles.pickAdvisoryText}>
                <i className="fas fa-gem" aria-hidden="true" />
                <span>Need a tailored high-ROI shortlist for your budget?</span>
              </div>
              <Link href="/contact-us" className={styles.pickAdvisoryBtn}>
                Get Custom Shortlist
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
