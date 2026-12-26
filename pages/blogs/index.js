import React, { useEffect, useState, useMemo } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import Website from '../layouts/website';
import InfiniteScroll from 'react-infinite-scroll-component';
import BlogItem2 from '@/components/website/blogs/BlogItem2';
import RightSide from '@/components/website/blogs/RightSide';
import OfferBlog from '@/components/expo_new/OfferBlog';
import { fetchData } from '@/config/fetchApi';
import API_URLS from '@/config/apiconfig';
import { imageKitLoader } from '@/helper/Helper';
import { staticBlurDataUrl } from '@/utils/staticBlurDataUrl';
import blogStyles from '@/styles/blogs/BlogListing.module.css';

const Blog = ({ blog, meta, event, latestBlog, blogCat, blogTag }) => {
  const activeExpos = useMemo(() => {
    return Array.isArray(event)
      ? event.filter((expo) => {
          const status = (expo.status || '').toUpperCase();
          return (
            status === 'ACTIVE' ||
            (status === 'UPCOMING' && Number(expo.default_status) === 1)
          );
        })
      : [];
  }, [event]);

  const { data = [], total = 0 } = blog || {};
  const limit = 10;

  const [blogData, setBlogData] = useState(data || []);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState((data || []).length >= limit);
  const [searchInput, setSearchInput] = useState('');
  const [activeCategory, setActiveCategory] = useState('ALL');

  // Fetch blogs on search or page load
  const fetchMoreBlogs = async (nextPage = 1, reset = false) => {
    try {
      const options = {
        status: 1,
        limit,
        page: nextPage,
        sort: 'id:desc',
        columns: 'title,category,tags,slug,thumbnail,shortDesc',
      };

      if (searchInput) {
        options.search = searchInput;
        options.searchColumns = 'title,category,tags';
      }

      const res = await fetchData(API_URLS.BLOG, options);
      const newData = res.data || [];

      setBlogData((prev) => (reset ? newData : [...prev, ...newData]));
      setHasMore(newData.length === limit);
      setPage(nextPage);
    } catch (error) {
      console.error('Error fetching blogs:', error);
    }
  };

  const handleSearchChange = (e) => {
    setSearchInput(e.target.value);
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    fetchMoreBlogs(1, true);
  };

  const [isInitialMount, setIsInitialMount] = useState(true);

  useEffect(() => {
    if (isInitialMount) {
      setIsInitialMount(false);
      return;
    }
    const timer = setTimeout(() => {
      fetchMoreBlogs(1, true);
    }, 350);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchInput]);

  const loadMore = () => {
    fetchMoreBlogs(page + 1);
  };

  // Flagship article (first post when not searching)
  const featuredArticle = !searchInput && blogData.length > 0 ? blogData[0] : null;
  const listArticles = !searchInput && blogData.length > 0 ? blogData.slice(1) : blogData;

  return (
    <div className={blogStyles.pageWrapper}>
      {/* 0. Optional Active Expo Alert Bar */}
      {activeExpos.length > 0 && <OfferBlog event={activeExpos} />}

      {/* 1. LUXURY EDITORIAL HERO BANNER */}
      <section className={blogStyles.heroBanner} aria-labelledby="blog-hero-heading">
        <div className={blogStyles.heroBackground}>
          <div className={blogStyles.heroSkyline} />
          <div className={blogStyles.heroGlow} />
        </div>

        <div className="container">
          <div className={blogStyles.heroInner}>
            <div className={blogStyles.heroBadge}>
              <span className={blogStyles.heroBadgeDot} />
              <span>DUBAI INSIGHTS &amp; INTELLIGENCE</span>
            </div>

            <h1 id="blog-hero-heading" className={blogStyles.heroTitle}>
              Market Insights &amp; <em>Property Guides</em>
            </h1>

            <p className={blogStyles.heroSubtitle}>
              Curated market trends, regulatory updates, and luxury investment strategies
              from Dubai&apos;s leading real estate advisory.
            </p>

            {/* Glass-morphic Live Search */}
            <div className={blogStyles.searchWrapper}>
              <form onSubmit={handleSearchSubmit} className={blogStyles.searchDock}>
                <i className={`fas fa-search ${blogStyles.searchIcon}`} />
                <input
                  type="text"
                  placeholder="Search articles, areas, golden visa..."
                  className={blogStyles.searchInput}
                  value={searchInput}
                  onChange={handleSearchChange}
                  aria-label="Search articles"
                />
                <button type="submit" className={blogStyles.searchBtn}>
                  <span>Search</span>
                  <i className="fas fa-arrow-right" />
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* 2. CATEGORY FILTER DOCK (STICKY STRIP) */}
      {Array.isArray(blogCat) && blogCat.length > 0 && (
        <nav className={blogStyles.categoryStripWrap} aria-label="Blog categories">
          <div className="container">
            <div className={blogStyles.categoryStrip}>
              <button
                type="button"
                onClick={() => setActiveCategory('ALL')}
                className={`${blogStyles.catPill} ${activeCategory === 'ALL' ? blogStyles.catPillActive : ''}`}
              >
                All Articles ({total || blogData.length})
              </button>
              {blogCat.map((cat, idx) => (
                <Link
                  key={cat.slug || idx}
                  href={`/blog-category/${cat.slug}`}
                  className={blogStyles.catPill}
                >
                  {cat.title}
                </Link>
              ))}
            </div>
          </div>
        </nav>
      )}

      {/* 3. MAIN CONTENT: Flagship Story + Articles Grid + Sidebar */}
      <section className={blogStyles.contentArea}>
        <div className="container">
          <div className="row">
            {/* Left Column: Articles */}
            <div className="col-lg-8">
              {/* Flagship Story Card (Matches Design Reference) */}
              {featuredArticle && (
                <Link
                  href={`/blogs/${featuredArticle.slug}`}
                  className={blogStyles.featuredCard}
                >
                  {featuredArticle.thumbnail && (
                    <div className={blogStyles.featuredMedia}>
                      <span className={blogStyles.featuredTag}>
                        {featuredArticle.category
                          ? (typeof featuredArticle.category === 'object'
                              ? featuredArticle.category[0]?.title || featuredArticle.category.title
                              : featuredArticle.category)
                          : 'LATEST PROPERTY'}
                      </span>

                      <Image
                        loader={imageKitLoader}
                        src={featuredArticle.thumbnail}
                        alt={featuredArticle.title || 'Featured blog'}
                        fill
                        priority
                        quality={85}
                        placeholder="blur"
                        blurDataURL={staticBlurDataUrl()}
                        className={blogStyles.featuredImg}
                      />
                    </div>
                  )}

                  <div className={blogStyles.featuredBody}>
                    <div className={blogStyles.featuredMeta}>
                      <i className="far fa-star" />
                      <span>FEATURED DOSSIER</span>
                    </div>

                    <h2 className={blogStyles.featuredTitle}>
                      {featuredArticle.title}
                    </h2>

                    <p className={blogStyles.featuredDesc}>
                      {featuredArticle.shortDesc}
                    </p>

                    <div className={blogStyles.featuredFooter}>
                      <span className={blogStyles.readMoreBtn}>
                        <span>READ DOSSIER</span>
                        <i className="fas fa-arrow-right" />
                      </span>
                      <span className={blogStyles.readTimeText}>5 min read</span>
                    </div>
                  </div>
                </Link>
              )}

              {/* Section Header */}
              <div className={blogStyles.sectionHeader}>
                <h3 className={blogStyles.sectionTitle}>
                  Latest <span>Publications</span>
                </h3>
                <span className={blogStyles.articleCount}>
                  Showing {blogData.length} articles
                </span>
              </div>

              {/* Infinite Scroll Grid */}
              <InfiniteScroll
                dataLength={blogData.length}
                next={loadMore}
                hasMore={hasMore}
                loader={
                  <div className="text-center py-4">
                    <span className="spinner-border spinner-border-sm text-secondary me-2" />
                    <span className="text-muted small">Loading more insights...</span>
                  </div>
                }
                style={{ height: 'unset', overflow: 'unset' }}
              >
                <div className={blogStyles.blogGrid}>
                  {listArticles.map((item, index) => (
                    <BlogItem2 data={item} key={item.slug || index} />
                  ))}
                </div>
              </InfiniteScroll>

              {/* Empty state */}
              {blogData.length === 0 && (
                <div className={blogStyles.emptyState}>
                  <div className={blogStyles.emptyStateIcon}>
                    <i className="far fa-newspaper" />
                  </div>
                  <h4 className={blogStyles.emptyStateTitle}>No articles found</h4>
                  <p className={blogStyles.emptyStateDesc}>
                    We couldn&apos;t find any articles matching &ldquo;{searchInput}&rdquo;.
                    Try searching for another keyword or browse our categories.
                  </p>
                </div>
              )}
            </div>

            {/* Right Column: Editorial Sidebar */}
            <div className="col-lg-4">
              <RightSide
                category={blogCat}
                tags={blogTag}
                latestBlog={latestBlog}
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Blog;

Blog.getLayout = function getLayout(page) {
  const { props } = page;
  return <Website meta={props.meta}>{page}</Website>;
};

export async function getServerSideProps() {
  try {
    const options = {
      status: 1,
      limit: 10,
      page: 1,
      sort: 'id:desc',
      columns: 'title,category,tags,slug,thumbnail,shortDesc',
    };

    const blog = await fetchData(API_URLS.BLOG, options);
    const meta = await fetchData(API_URLS.META, {
      slug: 'blogs',
      columns: 'title,description,thumbnail,slug',
    });

    const latestBlogRes = await fetchData(API_URLS.BLOG, {
      status: 1,
      limit: 5,
      sort: 'id:desc',
    });
    const blogCatsRes = await fetchData(API_URLS.BLOGCATEGORY, { status: 1 });
    const blogTagsRes = await fetchData(API_URLS.BLOG_TAG);

    const eventRes = await fetchData(API_URLS.EVENTDETAILS, {
      status: '!UPCOMING',
    });
    const event = eventRes?.data || [];

    return {
      props: {
        blog: blog?.total > 0 ? blog : { data: [], total: 0 },
        meta: meta?.data?.[0] || null,
        event,
        latestBlog: latestBlogRes?.data || [],
        blogCat: blogCatsRes?.data || [],
        blogTag: blogTagsRes?.data || [],
      },
    };
  } catch (error) {
    return {
      props: {
        blog: { data: [], total: 0 },
        meta: null,
        event: [],
        latestBlog: [],
        blogCat: [],
        blogTag: [],
      },
    };
  }
}
