import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import CountUp from 'react-countup';
import styles from '../../styles/Dubaiproperty.module.css';
import Website from '../layouts/website';
import DubaiMarket from '@/components/website/statics/DubaiMarket';
import OffPlan from '@/components/website/statics/OffPlan';
import ReadyToMove from '@/components/website/statics/ReadyToMove';
import TopArea from '@/components/website/statics/TopArea';
import PropertySale from '@/components/website/statics/PropertySale';
import SaleTransactions from '@/components/website/statics/SaleTransactions';
import IndianDillionaire from '@/components/website/statics/IndianDillionaire';
import SuperRich from '@/components/website/statics/SuperRich';
import Land from '@/components/website/statics/Land';
import { fetchData } from '@/config/fetchApi';
import API_URLS from '@/config/apiconfig';

const REPORT_MODULES = [
  { id: '01', category: 'Overview', label: 'Market Overview', source: 'Dubai Land Department', component: <DubaiMarket /> },
  { id: '02', category: 'Communities', label: 'Top Performing Areas', source: 'Sales Volume Index', component: <TopArea /> },
  { id: '03', category: 'Off-Plan & Ready', label: 'Off-Plan Momentum', source: 'Developer Launches', component: <OffPlan /> },
  { id: '04', category: 'Off-Plan & Ready', label: 'Ready-to-Move Demand', source: 'Completed Inventory', component: <ReadyToMove /> },
  { id: '05', category: 'Transactions', label: 'Property Sales Breakdown', source: 'DLD Transactions', component: <PropertySale /> },
  { id: '06', category: 'Transactions', label: 'Transaction Trends', source: 'Quarterly Registry', component: <SaleTransactions /> },
  { id: '07', category: 'Global Wealth', label: 'Global Investor Migration', source: 'HNW Capital Flow', component: <IndianDillionaire /> },
  { id: '08', category: 'Global Wealth', label: 'Ultra-Prime & Super Rich', source: 'Luxury Segment', component: <SuperRich /> },
  { id: '09', category: 'Communities', label: 'Land & Plot Appreciation', source: 'Land Registry', component: <Land /> },
];

const CATEGORIES = ['ALL', 'Overview', 'Off-Plan & Ready', 'Communities', 'Transactions', 'Global Wealth'];

const DubaiMarketPage = ({ meta }) => {
  const [activeCategory, setActiveCategory] = useState('ALL');

  const stats = [
    { val: 63, label: 'Projects Delivered', suffix: '', icon: 'fa-solid fa-building-circle-check', badge: '+18% YoY' },
    { val: 16475, label: 'Units Handed-Over', suffix: '', icon: 'fa-solid fa-key', badge: 'Record Pace' },
    { val: 220.7, label: 'Total Sales Value (AED)', suffix: 'B', decimals: 1, icon: 'fa-solid fa-chart-line', badge: '+50.6% Growth' },
    { val: 73823, label: 'Total Sales Volume', suffix: '', icon: 'fa-solid fa-layer-group', badge: 'DLD Verified' },
  ];

  const filteredModules = useMemo(() => {
    if (activeCategory === 'ALL') return REPORT_MODULES;
    return REPORT_MODULES.filter((m) => m.category === activeCategory);
  }, [activeCategory]);

  const getCategoryCount = (cat) =>
    cat === 'ALL' ? REPORT_MODULES.length : REPORT_MODULES.filter((m) => m.category === cat).length;

  return (
    <div className={styles.dubai_market_wrapper}>
      {/* 1. CINEMATIC OBSIDIAN HERO WITH DUBAI SKYLINE */}
      <section className={styles.banner_wrapper}>
        <div className={styles.heroBgMedia}>
          <Image
            src="/images/market-skyline.jpg"
            alt="Dubai Property Market Skyline"
            fill
            priority
            sizes="100vw"
            className={styles.heroBgImg}
          />
          <div className={styles.heroBgOverlay} />
        </div>

        <div className={`container ${styles.hero_content}`}>
          <span className={styles.kicker}>
            <span className={styles.kickerDot} />
            Dubai Land Department • Market Intelligence
          </span>
          <h1 className={styles.mainTitle}>
            Dubai Property
            <span>Intelligence</span>
          </h1>
          <p className={styles.heroSubtitle} style={{ marginBottom: '28px' }}>
            Data-backed insights into Dubai&apos;s residential transactions, top-performing freehold communities,
            off-plan velocity, and global HNW capital inflows.
          </p>

          <div className={styles.heroActions}>
            <a href="#reports" className={styles.heroPrimaryBtn}>
              <span>Explore Market Reports</span>
              <i className="fa-solid fa-arrow-down" aria-hidden="true" />
            </a>
            <Link href="/contact-us" className={styles.heroGhostBtn}>
              Request Custom Dossier
            </Link>
          </div>

          {/* KPI Glass Cards */}
          <div className={styles.stats_container}>
            {stats.map((s, i) => (
              <div className={styles.stat_glass_card} key={i}>
                <div className={styles.stat_top_row}>
                  <span className={styles.stat_icon}>
                    <i className={s.icon} aria-hidden="true" />
                  </span>
                  <span className={styles.stat_badge}>{s.badge}</span>
                </div>
                <div className={styles.stat_value}>
                  <CountUp end={s.val} duration={2.2} decimals={s.decimals || 0} suffix={s.suffix} separator="," />
                </div>
                <div className={styles.stat_label}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. STICKY INTERACTIVE REPORT FILTER BAR */}
      <div className={styles.filterBarWrap} id="reports">
        <div className={styles.filterBarInner}>
          <div className={styles.filterLabel}>
            <i className="fa-solid fa-sliders" aria-hidden="true" />
            <span>Filter Reports</span>
          </div>
          <div className={styles.filterPills}>
            {CATEGORIES.map((cat) => {
              const isActive = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`${styles.filterBtn} ${isActive ? styles.filterBtnActive : ''}`}
                >
                  <span>{cat === 'ALL' ? 'All Reports' : cat}</span>
                  <span className={styles.filterCount}>{getCategoryCount(cat)}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* 3. EDITORIAL ANALYTICS MODULES */}
      <div className={styles.section_container}>
        <div className="row g-4">
          {filteredModules.map((item) => (
            <div className="col-lg-12" key={item.id}>
              <article className={`${styles.analytics_card} analytics_card_scope`}>
                <div className={styles.card_header_bar}>
                  <div className={styles.card_meta_left}>
                    <span className={styles.card_index}>{item.id}</span>
                    <span className={styles.card_category_tag}>{item.category}</span>
                  </div>
                  <span className={styles.card_source}>{item.source}</span>
                </div>

                {item.component}
              </article>
            </div>
          ))}
        </div>
      </div>

      {/* 4. PRIVATE INVESTOR ADVISORY CTA */}
      <section className={styles.ctaSection}>
        <div className={styles.ctaCard}>
          <div className={styles.ctaTextWrap}>
            <div className={styles.ctaEyebrow}>Private Portfolio Briefing</div>
            <h2 className={styles.ctaTitle}>
              Turn Market Data Into <em>High-Yield Returns</em>
            </h2>
            <p className={styles.ctaDesc}>
              Speak with our RERA-certified advisors for bespoke ROI projections, off-plan allocations, and Golden Visa
              structuring tailored to your investment goals.
            </p>
          </div>

          <div className={styles.ctaActions}>
            <Link href="/contact-us" className={styles.ctaPrimaryBtn}>
              <span>Request Custom Report</span>
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
            <Link href="/off-plan-properties-in-dubai" className={styles.ctaGhostBtn}>
              Explore Off-Plan Launches
            </Link>
          </div>
        </div>
      </section>

      <style jsx global>{`
        .google-visualization-tooltip {
          background-color: #fff !important;
          border: 1px solid rgba(184, 139, 60, 0.35) !important;
          box-shadow: 0 12px 32px rgba(0, 0, 0, 0.12) !important;
          padding: 10px 14px !important;
          border-radius: 8px !important;
        }
      `}</style>
    </div>
  );
};

export default DubaiMarketPage;

DubaiMarketPage.getLayout = function getLayout(page) {
  const { props } = page;
  return <Website meta={props.meta}>{page}</Website>;
};

export const getStaticProps = async () => {
  try {
    const meta = await fetchData(API_URLS.META, {
      slug: 'dubai-property-market',
      columns: 'title,description,slug',
    });
    return {
      props: { meta: meta?.data?.[0] || null },
      revalidate: 30,
    };
  } catch (error) {
    return { props: { meta: null }, revalidate: 10 };
  }
};
