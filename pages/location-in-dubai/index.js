import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import dynamic from 'next/dynamic';
import Website from '../layouts/website';
import API_URLS from '@/config/apiconfig';
import { fetchData, fetchWebsitePage } from '@/config/fetchApi';
import { imageKitLoader } from '@/helper/Helper';
import styles from '@/styles/LocationDirectory.module.css';

const LatestBlog = dynamic(() => import('@/components/website/blogs/LatestBlog'));
const LatestProperty = dynamic(() => import('@/components/website/property/LatestProperty'));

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

  const sourceList = useMemo(() => {
    return apiLocations.map((item) => ({
      ...item,
      _category: inferCategory(item),
    }));
  }, [apiLocations]);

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
      {/* 1. MIDNIGHT-NAVY SKYLINE HERO */}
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
            <span className={styles.eyebrow}>Dubai Community Atlas</span>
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

            {/* Flagship Dark Spotlight #1 */}
            {spotlightItem && (
              <article className={styles.spotlightCard}>
                <div className={styles.spotlightMedia}>
                  <span className={styles.spotlightBadge}>Featured District</span>
                  <Image
                    src={
                      spotlightItem.thumbnail
                        ? imageKitLoader({ src: spotlightItem.thumbnail, width: 1000, quality: 80 })
                        : '/images/dubai-skyline-bg.jpg'
                    }
                    alt={spotlightItem.name}
                    fill
                    sizes="(max-width: 991px) 100vw, 45vw"
                    className={styles.spotlightImg}
                  />
                </div>

                <div className={styles.spotlightBody}>
                  <div className={styles.spotlightMetaRow}>
                    <span className={styles.spotlightMeta}>
                      {spotlightItem._category} • {spotlightItem.state || 'Dubai'}
                    </span>
                    <span className={styles.spotlightIndex}>01</span>
                  </div>
                  <h2 className={styles.spotlightTitle}>{spotlightItem.name}</h2>
                  <p className={styles.spotlightDesc}>
                    {spotlightItem.shortDesc ||
                      'Explore luxury residences, ROI potential, and upcoming launches in this prime Dubai community.'}
                  </p>
                  <div className={styles.spotlightFooter}>
                    <span className={styles.ratingChip}>
                      <i className="fa-solid fa-star" aria-hidden="true" />{' '}
                      {Number(spotlightItem.rating) > 0 ? Number(spotlightItem.rating).toFixed(1) : '4.9'} Community
                    </span>
                    <Link href={`/location-in-dubai/${spotlightItem.slug}`} className={styles.spotlightLink}>
                      <span>Explore {spotlightItem.name}</span>
                      <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            )}

            {/* Portrait Editorial Community Grid */}
            {gridItems.length > 0 ? (
              <div className={styles.districtGrid}>
                {gridItems.map((item, idx) => {
                  const displayNum = String(spotlightItem ? idx + 2 : idx + 1).padStart(2, '0');
                  return (
                    <Link
                      href={`/location-in-dubai/${item.slug}`}
                      className={styles.districtCard}
                      key={item.slug || idx}
                    >
                      <Image
                        src={
                          item.thumbnail
                            ? imageKitLoader({ src: item.thumbnail, width: 800, quality: 75 })
                            : '/images/dubai-skyline-bg.jpg'
                        }
                        alt={item.name}
                        fill
                        sizes="(max-width: 767px) 100vw, 40vw"
                        className={styles.districtImg}
                      />
                      <div className={styles.districtShade} />
                      <div className={styles.districtTopBar}>
                        <span className={styles.districtTag}>{item._category}</span>
                        <span className={styles.districtNum}>{displayNum}</span>
                      </div>
                      <div className={styles.districtContent}>
                        <h3 className={styles.districtTitle}>{item.name}</h3>
                        <p className={styles.districtDesc}>{item.shortDesc}</p>
                        <div className={styles.districtFooter}>
                          <span>
                            ★ {Number(item.rating) > 0 ? Number(item.rating).toFixed(1) : '4.8'} ·{' '}
                            {item.state || 'Dubai'}
                          </span>
                          <span>Discover →</span>
                        </div>
                      </div>
                    </Link>
                  );
                })}
              </div>
            ) : !spotlightItem ? (
              <div className="text-center py-5">
                <h3>No communities found</h3>
                <p className="text-muted">Try clearing the filter or searching another Dubai district.</p>
              </div>
            ) : null}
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
