import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/router';
import { imageKitLoader } from '@/helper/Helper';
import styles from '@/styles/MobileHomeApp.module.css';

const QUICK_CHIPS = [
  { label: 'Buy', href: '/buy-property-in-dubai', icon: 'fa-solid fa-house' },
  { label: 'Off-Plan', href: '/off-plan-properties-in-dubai', icon: 'fa-solid fa-building' },
  { label: 'Rent', href: '/rent-properties-in-dubai', icon: 'fa-solid fa-key' },
  { label: 'Expos', href: '/events', icon: 'fa-solid fa-calendar-star' },
  { label: 'Market', href: '/dubai-property-market', icon: 'fa-solid fa-chart-line' },
];

const FALLBACK_PROJECTS = [
  {
    title: 'Burj View Luxury Residences',
    city: 'Downtown Dubai',
    minAmount: 2450000,
    slug: 'off-plan-properties-in-dubai',
    isRoute: true,
    image: '/images/dubai-skyline-bg.jpg',
    tag: 'Off-Plan',
  },
  {
    title: 'Palm Waterfront Villas',
    city: 'Palm Jumeirah',
    minAmount: 8500000,
    slug: 'buy-property-in-dubai',
    isRoute: true,
    image: '/images/dubai-frame-expo.jpg',
    tag: 'Featured',
  },
  {
    title: 'Marina Skyline Suites',
    city: 'Dubai Marina',
    minAmount: 1650000,
    slug: 'ready-to-move-properties',
    isRoute: true,
    image: '/images/market-skyline.jpg',
    tag: 'Ready',
  },
];

const FALLBACK_AREAS = [
  { name: 'Downtown Dubai', slug: 'downtown-dubai', image: '/images/dubai-skyline-bg.jpg' },
  { name: 'Palm Jumeirah', slug: 'palm-jumeirah', image: '/images/dubai-frame-expo.jpg' },
  { name: 'Dubai Marina', slug: 'dubai-marina', image: '/images/market-skyline.jpg' },
  { name: 'Business Bay', slug: 'business-bay', image: '/images/hero-residence-night.jpg' },
];

const formatAed = (amount) => {
  const num = Number(amount);
  if (!num || isNaN(num)) return 'Price on Request';
  if (num >= 1000000) return `AED ${(num / 1000000).toFixed(2)}M`;
  return `AED ${num.toLocaleString()}`;
};

const MobileHomeApp = ({ featured = [], trending = [], offplan = [], locations = [], blogs = [] }) => {
  const router = useRouter();
  const [query, setQuery] = useState('');

  const handleSearch = (e) => {
    e.preventDefault();
    const q = query.trim();
    router.push(q ? `/buy-property-in-dubai?search=${encodeURIComponent(q)}` : '/buy-property-in-dubai');
  };

  const combinedProps = [...(featured || []), ...(trending || []), ...(offplan || [])];
  const propertyCards = combinedProps.length > 0 ? combinedProps.slice(0, 6) : FALLBACK_PROJECTS;
  const areaCards = Array.isArray(locations) && locations.length > 0 ? locations.slice(0, 6) : FALLBACK_AREAS;
  const blogItems = Array.isArray(blogs) ? blogs.slice(0, 3) : [];

  return (
    <div className={styles.mobileAppWrap}>
      {/* 1. COMPACT APP HEADER */}
      <header className={styles.appHero}>
        <div className={styles.appHeroBg}>
          <Image
            src="/images/dubai-skyline-bg.jpg"
            alt="Dubai Luxury Real Estate"
            fill
            priority
            sizes="100vw"
            className={styles.appHeroImg}
          />
          <div className={styles.appHeroOverlay} />
        </div>

        <div className={styles.appHeroInner}>
          <div className={styles.appBadge}>
            <span className={styles.appDot} />
            <span>Inch &amp; Brick • Dubai</span>
          </div>
          <h1 className={styles.appTitle}>
            Find Your <em>Dubai</em> Home
          </h1>

          <form onSubmit={handleSearch} className={styles.appSearchForm}>
            <i className="fa-solid fa-magnifying-glass" aria-hidden="true" />
            <input
              type="text"
              className={styles.appSearchInput}
              placeholder="Search Downtown, Marina, Villas..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <button type="submit" className={styles.appSearchBtn}>
              Go
            </button>
          </form>

          <div className={styles.quickChipsRail}>
            {QUICK_CHIPS.map((chip) => (
              <Link key={chip.label} href={chip.href} className={styles.quickChip}>
                <i className={chip.icon} aria-hidden="true" />
                <span>{chip.label}</span>
              </Link>
            ))}
          </div>
        </div>
      </header>

      {/* 2. FEATURED & TRENDING PROPERTIES CAROUSEL */}
      <section className={styles.appSection}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>Featured Properties</h2>
          <Link href="/off-plan-properties-in-dubai" className={styles.sectionLink}>
            <span>See all</span>
            <i className="fa-solid fa-chevron-right" aria-hidden="true" />
          </Link>
        </div>

        <div className={styles.snapRail}>
          {propertyCards.map((item, idx) => {
            const href = item.isRoute ? `/${item.slug}` : `/properties/${item.slug}`;
            const imgSrc = item.thumbnail ? imageKitLoader({ src: item.thumbnail, width: 600, quality: 75 }) : item.image || '/images/dubai-skyline-bg.jpg';
            return (
              <Link key={item.slug || idx} href={href} className={styles.propCard}>
                <div className={styles.propMedia}>
                  <span className={styles.propTag}>{item.tag || item?.PCategory?.title || 'Dubai'}</span>
                  <Image
                    src={imgSrc}
                    alt={item.title || 'Dubai Property'}
                    fill
                    sizes="75vw"
                    className={styles.propImg}
                  />
                </div>
                <div className={styles.propBody}>
                  <h3 className={styles.propTitle}>{item.title}</h3>
                  <div className={styles.propLoc}>
                    <i className="fa-solid fa-location-dot" aria-hidden="true" />
                    <span>{item.city || 'Dubai, UAE'}</span>
                  </div>
                  <div className={styles.propPrice}>{formatAed(item.minAmount)}</div>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* 3. PRIME COMMUNITIES RAIL */}
      <section className={styles.appSection}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>Prime Districts</h2>
          <Link href="/location-in-dubai" className={styles.sectionLink}>
            <span>Explore</span>
            <i className="fa-solid fa-chevron-right" aria-hidden="true" />
          </Link>
        </div>

        <div className={styles.snapRail}>
          {areaCards.map((area, idx) => {
            const imgSrc = area.thumbnail ? imageKitLoader({ src: area.thumbnail, width: 500, quality: 75 }) : area.image || '/images/dubai-skyline-bg.jpg';
            return (
              <Link key={area.slug || idx} href={`/location-in-dubai/${area.slug}`} className={styles.areaCard}>
                <Image
                  src={imgSrc}
                  alt={area.name}
                  fill
                  sizes="45vw"
                  className={styles.propImg}
                />
                <div className={styles.areaOverlay} />
                <div className={styles.areaName}>{area.name}</div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* 4. MARKET INTELLIGENCE MINI WIDGET */}
      <div className={styles.marketWidget}>
        <div>
          <div className={styles.marketEyebrow}>2026 ROI Intelligence</div>
          <h3 className={styles.marketHeading}>Dubai Market Report</h3>
          <p className={styles.marketSub}>+50.6% YoY growth • 0% tax yields</p>
        </div>
        <Link href="/dubai-property-market" className={styles.marketBtn}>
          View Data
        </Link>
      </div>

      {/* 5. LATEST INSIGHTS COMPACT LIST */}
      {blogItems.length > 0 && (
        <section className={styles.appSection}>
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>Market Insights</h2>
            <Link href="/blogs" className={styles.sectionLink}>
              <span>More</span>
              <i className="fa-solid fa-chevron-right" aria-hidden="true" />
            </Link>
          </div>

          <div className={styles.blogList}>
            {blogItems.map((b, idx) => (
              <Link key={b.slug || idx} href={`/blogs/${b.slug}`} className={styles.blogRow}>
                {b.thumbnail && (
                  <div className={styles.blogThumb}>
                    <Image
                      src={imageKitLoader({ src: b.thumbnail, width: 200, quality: 70 })}
                      alt={b.title}
                      fill
                      sizes="70px"
                      className={styles.propImg}
                    />
                  </div>
                )}
                <div>
                  <div className={styles.blogTitle}>{b.title}</div>
                  <div className={styles.blogMeta}>Read Guide →</div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* 6. FIXED NATIVE APP BOTTOM TAB BAR */}
      <nav className={styles.bottomTabBar} aria-label="Mobile app navigation">
        <Link href="/" className={`${styles.tabItem} ${styles.tabItemActive}`}>
          <i className="fa-solid fa-house" aria-hidden="true" />
          <span>Home</span>
        </Link>
        <Link href="/buy-property-in-dubai" className={styles.tabItem}>
          <i className="fa-solid fa-building" aria-hidden="true" />
          <span>Buy</span>
        </Link>
        <Link href="/off-plan-properties-in-dubai" className={styles.tabItem}>
          <i className="fa-solid fa-compass" aria-hidden="true" />
          <span>Off-Plan</span>
        </Link>
        <Link href="/map" className={styles.tabItem}>
          <i className="fa-solid fa-map-location-dot" aria-hidden="true" />
          <span>Map</span>
        </Link>
        <Link href="/contact-us" className={styles.tabItem}>
          <i className="fa-solid fa-headset" aria-hidden="true" />
          <span>Advisor</span>
        </Link>
      </nav>
    </div>
  );
};

export default MobileHomeApp;
