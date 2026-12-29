import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import InfiniteScroll from 'react-infinite-scroll-component';
import Website from '../layouts/website';
import { fetchData, fetchWebsitePage } from '@/config/fetchApi';
import API_URLS from '@/config/apiconfig';
import { imageKitLoader } from '@/helper/Helper';
import styles from '@/styles/property/NewLaunch.module.css';

const BUDGET_TIERS = [
  { id: 'ALL', label: 'All Budgets' },
  { id: 'UNDER_3M', label: 'Under AED 3M' },
  { id: '3M_10M', label: 'AED 3M – 10M' },
  { id: 'ABOVE_10M', label: 'AED 10M+' },
];

const OFFPLAN_ADVANTAGES = [
  {
    num: '01',
    title: '1% Monthly Plans',
    desc: 'Flexible construction-linked & post-handover schedules directly with master developers.',
  },
  {
    num: '02',
    title: '0% Commission',
    desc: 'Direct developer pricing and priority unit allocation with zero brokerage fees.',
  },
  {
    num: '03',
    title: 'DLD Escrow Safety',
    desc: 'Every dirham is safeguarded in Dubai Land Department regulated project escrow accounts.',
  },
  {
    num: '04',
    title: '10-Year Golden Visa',
    desc: 'Qualifying launches of AED 2M+ grant renewable UAE residency for you and your family.',
  },
];

const formatPrice = (amount) => {
  const num = Number(amount);
  if (!num || isNaN(num)) return 'Price on Request';
  if (num >= 1000000) return `AED ${(num / 1000000).toFixed(2)}M`;
  return `AED ${num.toLocaleString()}`;
};

const Index = ({ property, newlaunchPage, meta }) => {
  const initialData = useMemo(() => (Array.isArray(property?.data) ? property.data : []), [property?.data]);
  const limit = 12;

  const [propertyData, setPropertyData] = useState(initialData);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(initialData.length >= limit);
  const [sortOrder, setSortOrder] = useState('');
  const [searchInput, setSearchInput] = useState('');
  const [selectedDev, setSelectedDev] = useState('ALL');
  const [budgetTier, setBudgetTier] = useState('ALL');

  const fetchMoreProperties = async (nextPage = 1, reset = false, nextSort = sortOrder, nextSearch = searchInput) => {
    try {
      const options = {
        status: 1,
        'PCategory.slug': 'off-plan',
        page: nextPage,
        limit,
        columns:
          'title,Developer.name,PCategory.title,property_type,thumbnail,slug,shortDesc,minAmount,maxAmount,city,country,is_featured,bedroom,area',
      };

      if (nextSearch) {
        options.search = nextSearch;
        options.searchColumns = 'title,shortDesc';
      }

      if (nextSort === 'lowToHigh') {
        options.sort = 'minAmount:asc';
      } else if (nextSort === 'highToLow') {
        options.sort = 'minAmount:desc';
      } else {
        options.sort = 'id:desc';
      }

      const res = await fetchData(API_URLS.PROPERTIES, options);
      const newData = res?.data || [];

      setPropertyData((prev) => (reset ? newData : [...prev, ...newData]));
      setHasMore(newData.length === limit);
      setPage(nextPage);
    } catch (error) {
      console.error('Error fetching properties:', error);
    }
  };

  const handleSearchChange = (e) => {
    const val = e.target.value;
    setSearchInput(val);
    fetchMoreProperties(1, true, sortOrder, val);
  };

  const handleSortChange = (e) => {
    const val = e.target.value;
    setSortOrder(val);
    fetchMoreProperties(1, true, val, searchInput);
  };

  const developerTabs = useMemo(() => {
    const names = Array.from(
      new Set(propertyData.map((p) => p?.Developer?.name).filter(Boolean))
    );
    return ['ALL', ...names];
  }, [propertyData]);

  const visibleProjects = useMemo(() => {
    return propertyData.filter((p) => {
      const matchesDev = selectedDev === 'ALL' || p?.Developer?.name === selectedDev;
      if (!matchesDev) return false;

      const amt = Number(p.minAmount) || 0;
      if (budgetTier === 'UNDER_3M') return amt > 0 && amt < 3000000;
      if (budgetTier === '3M_10M') return amt >= 3000000 && amt <= 10000000;
      if (budgetTier === 'ABOVE_10M') return amt > 10000000;
      return true;
    });
  }, [propertyData, selectedDev, budgetTier]);

  const spotlight =
    selectedDev === 'ALL' && budgetTier === 'ALL' && !searchInput && visibleProjects.length > 0
      ? visibleProjects.find((p) => Number(p.is_featured) === 1) || visibleProjects[0]
      : null;

  const gridProjects = spotlight
    ? visibleProjects.filter((p) => p.slug !== spotlight.slug)
    : visibleProjects;

  return (
    <div className={styles.pageWrapper}>
      {/* 1. MIDNIGHT-NAVY SKYLINE HERO */}
      <header className={styles.heroSection}>
        <div className={styles.heroBg}>
          <Image
            src="/images/dubai-skyline-bg.jpg"
            alt="New Launch Projects in Dubai"
            fill
            priority
            sizes="100vw"
            className={styles.heroImg}
          />
          <div className={styles.heroOverlay} />
        </div>

        <div className={styles.heroInner}>
          <div className={styles.heroLeft}>
            <span className={styles.eyebrow}>2026 Developer Releases</span>
            <h1 className={styles.mainTitle}>
              {newlaunchPage?.title ? (
                newlaunchPage.title
              ) : (
                <>
                  New Launch <em>Projects in Dubai</em>
                </>
              )}
            </h1>
            <p className={styles.heroDesc}>
              Priority access to Dubai&apos;s newest architectural releases with flexible post-handover payment
              plans and 0% buyer commission.
            </p>
          </div>

          <div className={styles.heroRight}>
            <div className={styles.searchBox}>
              <i className="fa-solid fa-magnifying-glass" aria-hidden="true" />
              <input
                type="text"
                className={styles.searchInput}
                placeholder="Search project, developer, or community..."
                value={searchInput}
                onChange={handleSearchChange}
              />
            </div>
            <div className={styles.heroStatsRow}>
              <span>
                <i className="fa-solid fa-building" aria-hidden="true" /> {propertyData.length} Active Launches
              </span>
              <span>
                <i className="fa-solid fa-percent" aria-hidden="true" /> 0% Commission
              </span>
              <span>
                <i className="fa-solid fa-shield-halved" aria-hidden="true" /> DLD Escrow
              </span>
            </div>
          </div>
        </div>
      </header>

      {/* 2. STICKY DEVELOPER & BUDGET FILTER BAR */}
      <div className={styles.filterBar}>
        <div className={styles.filterBarInner}>
          <div className={styles.filterPills}>
            {developerTabs.map((dev) => (
              <button
                key={dev}
                type="button"
                onClick={() => setSelectedDev(dev)}
                className={`${styles.filterBtn} ${selectedDev === dev ? styles.filterBtnActive : ''}`}
              >
                {dev === 'ALL' ? 'All Developers' : dev}
              </button>
            ))}
          </div>

          <div className={styles.filterControls}>
            <select
              aria-label="Filter by budget"
              className={styles.sortSelect}
              value={budgetTier}
              onChange={(e) => setBudgetTier(e.target.value)}
            >
              {BUDGET_TIERS.map((tier) => (
                <option key={tier.id} value={tier.id}>
                  {tier.label}
                </option>
              ))}
            </select>

            <select
              aria-label="Sort launches"
              className={styles.sortSelect}
              value={sortOrder}
              onChange={handleSortChange}
            >
              <option value="">Sort: Latest</option>
              <option value="lowToHigh">Price: Low to High</option>
              <option value="highToLow">Price: High to Low</option>
            </select>

            <Link href="/map" className={styles.mapBtn}>
              <i className="fa-solid fa-map-location-dot" aria-hidden="true" />
              <span>Map</span>
            </Link>
          </div>
        </div>
      </div>

      {/* 3. PREMIERE SPOTLIGHT + EDITORIAL LAUNCH GRID */}
      <main className={styles.contentContainer}>
        {spotlight && (
          <article className={styles.spotlightCard}>
            <div className={styles.spotlightMedia}>
              <span className={styles.spotlightBadge}>Premiere Launch</span>
              <Image
                src={
                  spotlight.thumbnail
                    ? imageKitLoader({ src: spotlight.thumbnail, width: 1000, quality: 80 })
                    : '/images/dubai-skyline-bg.jpg'
                }
                alt={spotlight.title}
                fill
                sizes="(max-width: 991px) 100vw, 50vw"
                className={styles.spotlightImg}
              />
            </div>

            <div className={styles.spotlightBody}>
              <div className={styles.spotlightTopMeta}>
                <span className={styles.spotlightDev}>
                  {spotlight?.Developer?.name || 'Tier-1 Dubai Developer'} • {spotlight.city || 'Dubai'}
                </span>
                <span className={styles.spotlightIndex}>01</span>
              </div>

              <h2 className={styles.spotlightTitle}>{spotlight.title}</h2>
              <p className={styles.spotlightDesc}>{spotlight.shortDesc}</p>

              <div className={styles.specStrip}>
                {spotlight.bedroom && (
                  <span>
                    <i className="fa-solid fa-bed" aria-hidden="true" /> {spotlight.bedroom}
                  </span>
                )}
                {spotlight.area && (
                  <span>
                    <i className="fa-solid fa-ruler-combined" aria-hidden="true" /> {spotlight.area}
                  </span>
                )}
                <span>
                  <i className="fa-solid fa-location-dot" aria-hidden="true" /> {spotlight.city || 'Dubai, UAE'}
                </span>
              </div>

              <div className={styles.spotlightFooter}>
                <div>
                  <span className={styles.priceLabel}>Starting From</span>
                  <div className={styles.priceValue}>{formatPrice(spotlight.minAmount)}</div>
                </div>

                <div className={styles.spotlightActions}>
                  <Link href={`/properties/${spotlight.slug}`} className={styles.primaryBtn}>
                    <span>View Project</span>
                    <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                  </Link>
                  <Link href="/contact-us" className={styles.ghostBtn}>
                    Floor Plan
                  </Link>
                </div>
              </div>
            </div>
          </article>
        )}

        {gridProjects.length > 0 && (
          <div className={styles.gridSectionHeader}>
            <h2 className={styles.gridSectionTitle}>Curated Developer Releases</h2>
            <span className={styles.gridSectionCount}>
              {visibleProjects.length} {visibleProjects.length === 1 ? 'Launch' : 'Launches'}
            </span>
          </div>
        )}

        <InfiniteScroll
          dataLength={propertyData.length}
          next={() => fetchMoreProperties(page + 1)}
          hasMore={hasMore}
          loader={<div className="text-center py-4 text-muted">Loading more launches...</div>}
          style={{ overflow: 'unset' }}
        >
          <div className={styles.projectsGrid}>
            {gridProjects.map((item, idx) => {
              const displayNum = String(spotlight ? idx + 2 : idx + 1).padStart(2, '0');
              return (
                <article className={styles.projectCard} key={item.slug || idx}>
                  {item.thumbnail && (
                    <div className={styles.cardMedia}>
                      <span className={styles.cardBadge}>
                        {Number(item.is_featured) === 1 ? 'Featured Launch' : item?.PCategory?.title || 'Off-Plan'}
                      </span>
                      <span className={styles.cardNumber}>{displayNum}</span>
                      <Image
                        src={imageKitLoader({ src: item.thumbnail, width: 700, quality: 75 })}
                        alt={item.title}
                        fill
                        sizes="(max-width: 767px) 100vw, (max-width: 991px) 50vw, 33vw"
                        className={styles.spotlightImg}
                      />
                    </div>
                  )}

                  <div className={styles.cardBody}>
                    <span className={styles.cardDev}>{item?.Developer?.name || 'Dubai Developer'}</span>
                    <h3 className={styles.cardTitle}>{item.title}</h3>
                    <div className={styles.cardLoc}>
                      <i className="fa-solid fa-location-dot" aria-hidden="true" />
                      <span>{item.city || 'Dubai, UAE'}</span>
                    </div>
                    <p className={styles.cardDesc}>{item.shortDesc}</p>

                    {(item.bedroom || item.area) && (
                      <div className={styles.cardSpecs}>
                        {item.bedroom && <span>{item.bedroom}</span>}
                        {item.area && <span>• {item.area}</span>}
                      </div>
                    )}

                    <div className={styles.cardFooter}>
                      <div className={styles.cardPrice}>{formatPrice(item.minAmount)}</div>
                      <Link href={`/properties/${item.slug}`} className={styles.cardLink}>
                        <span>Explore</span>
                        <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </InfiniteScroll>

        {visibleProjects.length === 0 && (
          <div className="text-center py-5">
            <h3>No launches match your filters</h3>
            <p className="text-muted">Try resetting the developer or budget filter.</p>
          </div>
        )}

        {/* 4. OFF-PLAN ADVANTAGE STRIP & PRIVATE ALLOCATION CTA */}
        <section className={styles.advantageSection}>
          <div className={styles.advantageGrid}>
            {OFFPLAN_ADVANTAGES.map((adv) => (
              <div className={styles.advantageCard} key={adv.num}>
                <span className={styles.advantageNum}>{adv.num}</span>
                <h3 className={styles.advantageTitle}>{adv.title}</h3>
                <p className={styles.advantageDesc}>{adv.desc}</p>
              </div>
            ))}
          </div>

          <div className={styles.allocationBanner}>
            <div>
              <h2 className={styles.allocationTitle}>
                Request <em>Pre-Launch</em> Unit Allocation
              </h2>
              <p className={styles.allocationDesc}>
                Get early-bird floor plans, payment schedules, and ROI projections before public release.
              </p>
            </div>
            <Link href="/contact-us" className={styles.primaryBtn}>
              <span>Speak with an Advisor</span>
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
};

export default Index;

Index.getLayout = function getLayout(page) {
  const { props } = page;
  return <Website meta={props.meta}>{page}</Website>;
};

export const getStaticProps = async () => {
  try {
    const options = {
      status: 1,
      limit: 12,
      sort: 'id:desc',
      'PCategory.slug': 'off-plan',
      columns:
        'title,Developer.name,PCategory.title,property_type,thumbnail,slug,shortDesc,minAmount,maxAmount,city,country,is_featured,bedroom,area',
    };

    const [property, newlaunchPage, meta] = await Promise.all([
      fetchData(API_URLS.PROPERTIES, options).catch(() => ({ total: 0, data: [] })),
      fetchWebsitePage('new-launch-projects').catch(() => null),
      fetchData(API_URLS.META, {
        slug: 'new-launch-projects',
        columns: 'title,description,thumbnail,slug',
      }).catch(() => ({ data: [] })),
    ]);

    return {
      props: {
        property: property?.total > 0 ? property : { data: [], total: 0 },
        newlaunchPage: newlaunchPage || null,
        meta: meta?.data?.[0] || null,
      },
      revalidate: 3600,
    };
  } catch (error) {
    return { props: { property: { data: [], total: 0 }, newlaunchPage: null, meta: null }, revalidate: 10 };
  }
};
