import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import dynamic from 'next/dynamic';
import InfiniteScroll from 'react-infinite-scroll-component';
import Website from '../layouts/website';
import { fetchData } from '@/config/fetchApi';
import API_URLS from '@/config/apiconfig';
import { imageKitLoader } from '@/helper/Helper';
import FaqSection from '@/components/website/faqs/faqSection';
import styles from '@/styles/property/RentProperties.module.css';

const LatestBlog = dynamic(() => import('@/components/website/blogs/LatestBlog'));
const LatestProperty = dynamic(() => import('@/components/website/property/LatestProperty'));

const RENT_FAQS = [
  {
    title: 'What types of properties are available for rent in Dubai?',
    content:
      'We offer luxury waterfront apartments, penthouses, townhouses, and private beachfront villas across prime communities such as Dubai Marina, Downtown Dubai, Palm Jumeirah, and Dubai Hills Estate.',
  },
  {
    title: 'Are rental properties in Dubai furnished or unfurnished?',
    content:
      'Both options are available—ranging from turnkey designer furnished residences ready for immediate move-in to unfurnished homes you can customize.',
  },
  {
    title: 'What is the standard lease duration in Dubai?',
    content:
      'Standard residential leases are typically 12 months (Ejari registered), with flexible cheque schedules or short-term monthly options in select communities.',
  },
  {
    title: 'Can I schedule a private viewing before signing a lease?',
    content:
      'Yes. Our leasing advisors arrange private in-person or live virtual video viewings at your convenience.',
  },
];

const formatRent = (amount) => {
  const num = Number(amount);
  if (!num || isNaN(num)) return 'Price on Request';
  return `AED ${num.toLocaleString()}`;
};

const Index = ({ property, meta }) => {
  const initialData = useMemo(() => (Array.isArray(property?.data) ? property.data : []), [property?.data]);
  const limit = 12;

  const [propertyData, setPropertyData] = useState(initialData);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(initialData.length >= limit);
  const [sortOrder, setSortOrder] = useState('');
  const [searchInput, setSearchInput] = useState('');
  const [selectedCity, setSelectedCity] = useState('ALL');

  const fetchMoreProperties = async (nextPage = 1, reset = false, nextSort = sortOrder, nextSearch = searchInput) => {
    try {
      const options = {
        'PCategory.slug': 'rental',
        status: 1,
        page: nextPage,
        limit,
        columns:
          'title,Developer.name,PCategory.title,property_type,thumbnail,slug,shortDesc,minAmount,maxAmount,city,country,is_rental,rental_type,bedroom,area',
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
      console.error('Error fetching rental properties:', error);
    }
  };

  const handleSearch = (e) => {
    const val = e.target.value;
    setSearchInput(val);
    fetchMoreProperties(1, true, sortOrder, val);
  };

  const handleSort = (e) => {
    const val = e.target.value;
    setSortOrder(val);
    fetchMoreProperties(1, true, val, searchInput);
  };

  const cityTabs = useMemo(() => {
    const cities = Array.from(new Set(propertyData.map((p) => p?.city).filter(Boolean)));
    return ['ALL', ...cities];
  }, [propertyData]);

  const visibleProperties = useMemo(() => {
    if (selectedCity === 'ALL') return propertyData;
    return propertyData.filter((p) => p?.city === selectedCity);
  }, [propertyData, selectedCity]);

  return (
    <div className={styles.pageWrapper}>
      {/* 1. COMPACT MIDNIGHT-NAVY SKYLINE HERO */}
      <header className={styles.heroSection}>
        <div className={styles.heroBg}>
          <Image
            src="/images/dubai-skyline-bg.jpg"
            alt="Rent Properties in Dubai"
            fill
            priority
            sizes="100vw"
            className={styles.heroImg}
          />
          <div className={styles.heroOverlay} />
        </div>

        <div className={styles.heroInner}>
          <div className={styles.heroLeft}>
            <span className={styles.eyebrow}>Dubai Luxury Leasing</span>
            <h1 className={styles.mainTitle}>
              Rent Properties in <em>Dubai</em>
            </h1>
            <p className={styles.heroDesc}>
              Verified apartments, penthouses, and beachfront villas available for annual and flexible leasing
              across Dubai&apos;s prime communities.
            </p>
          </div>

          <div className={styles.heroRight}>
            <div className={styles.searchBox}>
              <i className="fa-solid fa-magnifying-glass" aria-hidden="true" />
              <input
                type="text"
                className={styles.searchInput}
                placeholder="Search Marina, Downtown, Villa..."
                value={searchInput}
                onChange={handleSearch}
              />
            </div>
            <div className={styles.heroStatsRow}>
              <span>
                <i className="fa-solid fa-key" aria-hidden="true" /> {propertyData.length} Available Rentals
              </span>
              <span>
                <i className="fa-solid fa-file-contract" aria-hidden="true" /> Ejari Registered
              </span>
              <span>
                <i className="fa-solid fa-shield-halved" aria-hidden="true" /> Verified Listings
              </span>
            </div>
          </div>
        </div>
      </header>

      {/* 2. STICKY FILTER & SORT BAR */}
      <div className={styles.filterBar}>
        <div className={styles.filterBarInner}>
          <div className={styles.filterPills}>
            {cityTabs.map((city) => (
              <button
                key={city}
                type="button"
                onClick={() => setSelectedCity(city)}
                className={`${styles.filterBtn} ${selectedCity === city ? styles.filterBtnActive : ''}`}
              >
                {city === 'ALL' ? 'All Communities' : city}
              </button>
            ))}
          </div>

          <div className={styles.filterControls}>
            <select className={styles.sortSelect} value={sortOrder} onChange={handleSort}>
              <option value="">Sort: Latest</option>
              <option value="lowToHigh">Rent: Low to High</option>
              <option value="highToLow">Rent: High to Low</option>
            </select>
            <Link href="/map" className={styles.mapBtn}>
              <i className="fa-solid fa-map-location-dot" aria-hidden="true" />
              <span>Map</span>
            </Link>
          </div>
        </div>
      </div>

      {/* 3. DYNAMIC RENTAL PROJECTS GRID + FAQ SIDEBAR */}
      <main className={styles.contentContainer}>
        {visibleProperties.length > 0 ? (
          <InfiniteScroll
            dataLength={propertyData.length}
            next={() => fetchMoreProperties(page + 1)}
            hasMore={hasMore}
            loader={<div className="text-center py-4 text-muted">Loading more rentals...</div>}
            style={{ overflow: 'unset' }}
          >
            <div className={styles.projectsGrid}>
              {visibleProperties.map((item, idx) => (
                <article className={styles.projectCard} key={item.slug || idx}>
                  {item.thumbnail && (
                    <div className={styles.cardMedia}>
                      <span className={styles.cardBadge}>
                        {item.rental_type ? `For Rent • ${item.rental_type}` : 'For Rent'}
                      </span>
                      <Image
                        src={imageKitLoader({ src: item.thumbnail, width: 700, quality: 75 })}
                        alt={item.title}
                        fill
                        sizes="(max-width: 767px) 100vw, (max-width: 991px) 50vw, 33vw"
                        className={styles.cardImg}
                      />
                    </div>
                  )}

                  <div className={styles.cardBody}>
                    <span className={styles.cardDev}>{item?.Developer?.name || 'Verified Listing'}</span>
                    <h2 className={styles.cardTitle}>{item.title}</h2>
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
                      <div className={styles.cardPrice}>
                        {formatRent(item.minAmount)}{' '}
                        <span className={styles.cardPricePeriod}>
                          / {item.rental_type || 'Yearly'}
                        </span>
                      </div>
                      <Link href={`/properties/${item.slug}`} className={styles.cardLink}>
                        <span>View</span>
                        <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </InfiniteScroll>
        ) : (
          <div className="text-center py-5">
            <h3>No rental properties found</h3>
            <p className="text-muted">Try clearing the community filter or search keyword.</p>
          </div>
        )}

        {/* FAQs + Editorial Sidebar */}
        <section className={styles.lowerSection}>
          <div className="row g-4">
            <div className="col-lg-8">
              <h2 className={styles.faqTitle}>Dubai Rental Guide &amp; FAQs</h2>
              <div className="accordion">
                {RENT_FAQS.map((item, index) => (
                  <FaqSection title={item.title} content={item.content} count={index} key={index} />
                ))}
              </div>
            </div>
            <div className="col-lg-4">
              <div className={styles.sidebarCard}>
                <LatestBlog />
              </div>
              <div className={styles.sidebarCard}>
                <LatestProperty />
              </div>
            </div>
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
      'PCategory.slug': 'rental',
      status: 1,
      limit: 12,
      page: 1,
      sort: 'id:desc',
      columns:
        'title,Developer.name,PCategory.title,property_type,thumbnail,slug,shortDesc,minAmount,maxAmount,city,country,is_rental,rental_type,bedroom,area',
    };
    const [property, meta] = await Promise.all([
      fetchData(API_URLS.PROPERTIES, options).catch(() => ({ total: 0, data: [] })),
      fetchData(API_URLS.META, {
        slug: 'rent-properties-in-dubai',
        columns: 'title,description,thumbnail,slug',
      }).catch(() => ({ data: [] })),
    ]);

    return {
      props: {
        property: property?.total > 0 ? property : { data: [], total: 0 },
        meta: meta?.data?.[0] || null,
      },
      revalidate: 3600,
    };
  } catch (error) {
    return { props: { property: { data: [], total: 0 }, meta: null }, revalidate: 10 };
  }
};
