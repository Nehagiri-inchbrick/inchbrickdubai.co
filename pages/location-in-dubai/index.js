import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import dynamic from 'next/dynamic';
import Website from '../layouts/website';
import API_URLS from '@/config/apiconfig';
import LocationCard from '@/components/website/common/LocationCard';
import { fetchData, fetchWebsitePage } from '@/config/fetchApi';
import { imageKitLoader } from '@/helper/Helper';
import styles from '@/styles/LocationDirectory.module.css';

const LatestBlog = dynamic(() => import('@/components/website/blogs/LatestBlog'));
const LatestProperty = dynamic(() => import('@/components/website/property/LatestProperty'));

const CURATED_COMMUNITIES = [
  {
    name: 'Downtown Dubai',
    slug: 'downtown-dubai',
    category: 'Downtown & Urban',
    shortDesc: 'Home to Burj Khalifa, Dubai Mall, and ultra-prime branded residences with strong capital appreciation.',
    image: '/images/dubai-skyline-bg.jpg',
    rating: 4.9,
  },
  {
    name: 'Palm Jumeirah',
    slug: 'palm-jumeirah',
    category: 'Waterfront',
    shortDesc: 'Iconic man-made island offering private beachfront villas, resort living, and trophy penthouses.',
    image: '/images/dubai-frame-expo.jpg',
    rating: 4.9,
  },
  {
    name: 'Dubai Marina',
    slug: 'dubai-marina',
    category: 'Waterfront',
    shortDesc: 'Vibrant waterfront promenade with high-yield luxury apartments, yacht clubs, and metro access.',
    image: '/images/market-skyline.jpg',
    rating: 4.8,
  },
  {
    name: 'Business Bay',
    slug: 'business-bay',
    category: 'Downtown & Urban',
    shortDesc: 'Dubai’s central commercial & canal-front residential hub prized by executives and short-term rental investors.',
    image: '/images/banner.jpg',
    rating: 4.7,
  },
  {
    name: 'Dubai Hills Estate',
    slug: 'dubai-hills-estate',
    category: 'Family & Golf',
    shortDesc: 'Lush 18-hole championship golf community featuring modern villas, townhouses, and Dubai Hills Mall.',
    image: '/images/hero-residence-night.jpg',
    rating: 4.8,
  },
  {
    name: 'Dubai Creek Harbour',
    slug: 'dubai-creek-harbour',
    category: 'Waterfront',
    shortDesc: 'Next-generation waterfront master community overlooking the historic creek and Downtown skyline.',
    image: '/images/events-hero-banner.jpg',
    rating: 4.8,
  },
];

const LIFESTYLE_FILTERS = ['ALL', 'Waterfront', 'Downtown & Urban', 'Family & Golf'];

const inferCategory = (item) => {
  const text = `${item?.name || ''} ${item?.shortDesc || ''}`.toLowerCase();
  if (text.includes('marina') || text.includes('palm') || text.includes('creek') || text.includes('beach') || text.includes('waterfront')) {
    return 'Waterfront';
  }
  if (text.includes('hills') || text.includes('golf') || text.includes('villa') || text.includes('jvc') || text.includes('estate')) {
    return 'Family & Golf';
  }
  return 'Downtown & Urban';
};

const Index = ({ location, locationPage, meta }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('ALL');

  const apiLocations = useMemo(
    () => (Array.isArray(location?.data) ? location.data : []),
    [location?.data]
  );
  const hasApiData = apiLocations.length > 0;

  const sourceList = useMemo(() => {
    const base = hasApiData ? apiLocations : CURATED_COMMUNITIES;
    return base.map((item) => ({
      ...item,
      _category: item.category || inferCategory(item),
    }));
  }, [hasApiData, apiLocations]);

  const filteredList = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return sourceList.filter((item) => {
      const matchesCat = selectedCategory === 'ALL' || item._category === selectedCategory;
      const matchesQuery =
        !q ||
        (item.name || '').toLowerCase().includes(q) ||
        (item.shortDesc || '').toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [sourceList, searchQuery, selectedCategory]);

  const showSpotlight = selectedCategory === 'ALL' && !searchQuery.trim() && filteredList.length > 0;
  const spotlightItem = showSpotlight ? filteredList[0] : null;
  const gridItems = showSpotlight ? filteredList.slice(1) : filteredList;

  return (
    <div className={styles.pageWrapper}>
      {/* 1. COMPACT MIDNIGHT NAVY HERO */}
      <header className={styles.heroSection}>
        <div className={styles.heroBgMedia}>
          <Image
            src="/images/dubai-skyline-bg.jpg"
            alt="Dubai Skyline Communities"
            fill
            priority
            sizes="100vw"
            className={styles.heroBgImg}
          />
          <div className={styles.heroBgOverlay} />
        </div>

        <div className={styles.heroInner}>
          <div className={styles.heroTextCol}>
            <span className={styles.eyebrow}>
              <span className={styles.eyebrowDot} />
              Dubai Community Atlas
            </span>
            <h1 className={styles.mainTitle}>
              {locationPage?.title ? (
                locationPage.title
              ) : (
                <>
                  Prime Locations in <em>Dubai</em>
                </>
              )}
            </h1>
            <p className={styles.headerDesc}>
              Discover Dubai&apos;s most sought-after freehold communities, waterfront districts, and master-planned
              investment hubs.
            </p>
          </div>

          <div className={styles.heroSearchCol}>
            <div className={styles.searchBox}>
              <i className="fa-solid fa-magnifying-glass" aria-hidden="true" />
              <input
                type="text"
                className={styles.searchInput}
                placeholder="Search Downtown, Palm Jumeirah, Marina..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>
        </div>
      </header>

      {/* 2. STICKY LIFESTYLE FILTER BAR */}
      <div className={styles.filterStrip}>
        <div className={styles.filterStripInner}>
          <div className={styles.filterPills}>
            {LIFESTYLE_FILTERS.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`${styles.filterBtn} ${selectedCategory === cat ? styles.filterBtnActive : ''}`}
              >
                {cat === 'ALL' ? 'All Districts' : cat}
              </button>
            ))}
          </div>
          <span className={styles.resultCount}>
            {filteredList.length} {filteredList.length === 1 ? 'Community' : 'Communities'}
          </span>
        </div>
      </div>

      {/* 3. MAIN CONTENT & SIDEBAR */}
      <div className={styles.contentContainer}>
        <main className="row g-4">
          <div className="col-lg-9">
            {locationPage?.description && (
              <div
                className={styles.introRichBox}
                dangerouslySetInnerHTML={{ __html: locationPage.description }}
              />
            )}

            {/* Spotlight #1 Community */}
            {spotlightItem && (
              <article className={styles.spotlightCard}>
                <div className={styles.spotlightMedia}>
                  <span className={styles.spotlightBadge}>Featured District</span>
                  {hasApiData && spotlightItem.thumbnail ? (
                    <Image
                      loader={imageKitLoader}
                      src={spotlightItem.thumbnail}
                      alt={spotlightItem.name}
                      fill
                      sizes="(max-width: 991px) 100vw, 45vw"
                      className={styles.spotlightImg}
                    />
                  ) : (
                    <Image
                      src={spotlightItem.image || '/images/dubai-skyline-bg.jpg'}
                      alt={spotlightItem.name}
                      fill
                      sizes="(max-width: 991px) 100vw, 45vw"
                      className={styles.spotlightImg}
                    />
                  )}
                </div>

                <div className={styles.spotlightBody}>
                  <span className={styles.spotlightMeta}>
                    {spotlightItem._category} • Dubai, UAE
                  </span>
                  <h2 className={styles.spotlightTitle}>{spotlightItem.name}</h2>
                  <p className={styles.spotlightDesc}>
                    {spotlightItem.shortDesc ||
                      'Explore luxury residences, ROI potential, and upcoming launches in this prime Dubai community.'}
                  </p>
                  <Link href={`/location-in-dubai/${spotlightItem.slug}`} className={styles.spotlightLink}>
                    <span>Explore {spotlightItem.name}</span>
                    <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            )}

            {/* Community Grid */}
            <div className="row g-4">
              {gridItems.length > 0 ? (
                gridItems.map((item, index) => (
                  <div className="col-md-6" key={item.slug || index}>
                    {hasApiData ? (
                      <LocationCard item={item} />
                    ) : (
                      <article className={styles.fallbackCard}>
                        <div className={styles.fallbackMedia}>
                          <Image
                            src={item.image}
                            alt={item.name}
                            fill
                            sizes="(max-width: 768px) 100vw, 35vw"
                            className={styles.spotlightImg}
                          />
                        </div>
                        <div className={styles.fallbackBody}>
                          <span className={styles.fallbackTag}>{item._category}</span>
                          <h3 className={styles.fallbackTitle}>{item.name}</h3>
                          <p className={styles.fallbackDesc}>{item.shortDesc}</p>
                          <Link href={`/location-in-dubai/${item.slug}`} className={styles.fallbackBtn}>
                            <span>Discover Community</span>
                            <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                          </Link>
                        </div>
                      </article>
                    )}
                  </div>
                ))
              ) : !spotlightItem ? (
                <div className="col-12 text-center py-5">
                  <h3>No communities match your search</h3>
                  <p className="text-muted">Try clearing the filter or searching another Dubai district.</p>
                </div>
              ) : null}
            </div>
          </div>

          <div className="col-lg-3">
            <aside className={styles.editorialSidebar}>
              <div className={styles.advisoryCard}>
                <div className={styles.advisoryEyebrow}>Interactive Explorer</div>
                <h4 className={styles.advisoryTitle}>View Communities on Live Dubai Map</h4>
                <p className={styles.advisoryDesc}>
                  Compare proximity to Downtown, beaches, metro stations, and new off-plan master developments.
                </p>
                <Link href="/map" className={styles.advisoryBtn}>
                  <span>Open Interactive Map</span>
                  <i className="fa-solid fa-map-location-dot" aria-hidden="true" />
                </Link>
              </div>

              <section className={styles.knowledgeCard}>
                <h4>Latest Insights</h4>
                <LatestBlog />
              </section>

              <section className={styles.knowledgeCard}>
                <h4>Hot Properties</h4>
                <LatestProperty />
              </section>
            </aside>
          </div>
        </main>
      </div>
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
    const options = { status: 1, columns: 'name,thumbnail,slug,rating,country,shortDesc,state' };
    const [meta, location, locationPage] = await Promise.all([
      fetchData(API_URLS.META, { slug: 'location-in-dubai', columns: 'title,description,thumbnail,slug' }).catch(() => ({ data: [] })),
      fetchData(API_URLS.LOCATION, options).catch(() => ({ status: false, data: [] })),
      fetchWebsitePage('location-in-dubai').catch(() => null),
    ]);

    return {
      props: {
        location: location?.status === true ? location : { data: [] },
        locationPage: locationPage || null,
        meta: meta?.data?.[0] || null,
      },
      revalidate: 43200,
    };
  } catch (error) {
    return { props: { location: { data: [] }, locationPage: null, meta: null }, revalidate: 10 };
  }
};
