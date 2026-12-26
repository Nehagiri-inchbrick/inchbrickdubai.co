import React, { useState } from 'react';
import Link from 'next/link';
import styles from '@/styles/InvestmentOpportunities.module.css';
import { MARKET_GROWTH_DATA } from './investData';

/**
 * Light-themed, interactive Market Growth section featuring a multi-metric
 * annual bar chart and a 2x2 KPI bento grid aligned with the banner's luxury palette.
 */
export default function MarketGrowth() {
  const { eyebrow, titleBefore, titleHighlight, lead, tabs, kpis } = MARKET_GROWTH_DATA;
  const [activeTabId, setActiveTabId] = useState(tabs[0].id);

  const activeTab = tabs.find((t) => t.id === activeTabId) || tabs[0];

  return (
    <section className={styles.marketGrowthSection} id="market-growth" aria-labelledby="market-growth-title">
      <div className={styles.wrap}>
        <header className={styles.marketGrowthBar}>
          <div>
            <div className={styles.cityGrowthEyebrowWrap}>
              <span className={styles.cityGrowthRuleLine} aria-hidden="true" />
              <span className={styles.cityGrowthEyebrow}>{eyebrow}</span>
            </div>
            <h2 id="market-growth-title" className={styles.cityGrowthTitle}>
              {titleBefore} <em>{titleHighlight}</em>
            </h2>
            <p className={styles.cityGrowthLead}>{lead}</p>
          </div>

          <div className={styles.marketFilterDock} role="tablist" aria-label="Market growth metrics">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={tab.id === activeTabId}
                className={`${styles.marketTab} ${tab.id === activeTabId ? styles.marketTabActive : ''}`}
                onClick={() => setActiveTabId(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </header>

        <div className={styles.marketGrowthLayout}>
          {/* Left: Light Glassmorphic Growth Chart Card */}
          <div className={styles.marketChartCard}>
            <div className={styles.marketChartTop}>
              <div>
                <span className={styles.marketChartLabel}>{activeTab.caption}</span>
                <div className={styles.marketChartHeadlineRow}>
                  <strong className={styles.marketChartHeadline}>{activeTab.headline}</strong>
                  <span className={styles.marketChartDelta}>
                    <i className="fas fa-arrow-trend-up" aria-hidden="true" />
                    {activeTab.delta}
                  </span>
                </div>
              </div>
              <span className={styles.marketChartBadge}>DLD Verified Trend</span>
            </div>

            <div className={styles.marketBarsPlot} role="img" aria-label={`${activeTab.label} growth from 2021 to 2026`}>
              {activeTab.bars.map((bar) => (
                <div
                  key={bar.year}
                  className={`${styles.marketBarCol} ${bar.highlight ? styles.marketBarColHighlight : ''}`}
                >
                  <span className={styles.marketBarVal}>{bar.value}</span>
                  <div className={styles.marketBarTrack}>
                    <span
                      className={styles.marketBarFill}
                      style={{ height: `${bar.height}%` }}
                    />
                  </div>
                  <span className={styles.marketBarYear}>{bar.year}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right: 2x2 Light KPI Bento + CTA */}
          <div className={styles.marketRightCol}>
            <div className={styles.marketKpiGrid}>
              {kpis.map((item) => (
                <article key={item.id} className={styles.marketKpiCard}>
                  <div className={styles.marketKpiTop}>
                    <span className={styles.marketKpiIcon} aria-hidden="true">
                      <i className={item.icon} />
                    </span>
                    <strong className={styles.marketKpiVal}>{item.value}</strong>
                  </div>
                  <h3 className={styles.marketKpiLabel}>{item.label}</h3>
                  <p className={styles.marketKpiDetail}>{item.detail}</p>
                </article>
              ))}
            </div>

            <div className={styles.marketCtaStrip}>
              <div>
                <strong>2026 Dubai Investment Outlook</strong>
                <span>Get district-by-district ROI &amp; capital growth forecasts.</span>
              </div>
              <Link href="/contact-us" className={styles.marketCtaBtn}>
                Request Report
                <i className="fas fa-arrow-right" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
