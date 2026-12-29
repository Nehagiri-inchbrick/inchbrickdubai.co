import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { imageKitLoader } from '@/helper/Helper';
import LatestProperty from '../property/LatestProperty';
import styles from '../../../styles/BlogRight.module.css';

const RightSide = ({ category, tags, latestBlog }) => {
  return (
    <aside className={styles.sidebarContainer}>
      {/* 1. Social Follow / Stay Connected Box (Matching reference top widget) */}
      <div className={styles.widgetCard}>
        <h4 className={styles.widgetTitle}>Stay Connected</h4>
        <div className={styles.socialFollowGrid}>
          <a
            href="https://facebook.com"
            target="_blank"
            rel="noopener noreferrer"
            className={`${styles.socialPill} ${styles.socialFb}`}
          >
            <i className="fab fa-facebook-f" />
            <span>Facebook</span>
          </a>
          <a
            href="https://x.com"
            target="_blank"
            rel="noopener noreferrer"
            className={`${styles.socialPill} ${styles.socialTw}`}
            aria-label="X"
          >
            <svg viewBox="0 0 24 24" width="13" height="13" fill="currentColor" aria-hidden="true">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
            </svg>
            <span>X</span>
          </a>
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className={`${styles.socialPill} ${styles.socialIg}`}
          >
            <i className="fab fa-instagram" />
            <span>Instagram</span>
          </a>
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className={`${styles.socialPill} ${styles.socialLi}`}
          >
            <i className="fab fa-linkedin-in" />
            <span>LinkedIn</span>
          </a>
        </div>
      </div>

      {/* 2. Categories with Clean Count Pills (Matching reference) */}
      <div className={styles.widgetCard}>
        <h4 className={styles.widgetTitle}>Categories</h4>
        <div className={styles.categoryStack}>
          {category &&
            category.map((item, index) => (
              <Link
                href={`/blog-category/${item.slug}`}
                key={index}
                className={styles.categoryRow}
              >
                <span className={styles.catName}>{item.title}</span>
                <span className={styles.catArrow}>
                  <i className="fas fa-chevron-right" />
                </span>
              </Link>
            ))}
        </div>
      </div>

      {/* 3. Popular / Latest Articles (Numbered List) */}
      {latestBlog && (
        <div className={styles.widgetCard}>
          <h4 className={styles.widgetTitle}>Popular Insights</h4>
          <div className={styles.latestBlogList}>
            {latestBlog.slice(0, 4).map((item, i) => (
              <Link
                href={`/blogs/${item.slug}`}
                key={i}
                className={styles.latestItem}
              >
                <div className={styles.itemImage}>
                  {item?.thumbnail && (
                    <Image
                      loader={imageKitLoader}
                      src={item.thumbnail}
                      alt={item.title || 'Blog thumbnail'}
                      fill
                      style={{ objectFit: 'cover' }}
                    />
                  )}
                  <span className={styles.itemIndex}>0{i + 1}</span>
                </div>
                <div className={styles.itemContent}>
                  <div className={styles.itemTitle}>{item.title}</div>
                  <div className={styles.itemMeta}>Dubai Real Estate</div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* 4. Tag Cloud (Matching reference tag cloud) */}
      <div className={styles.widgetCard}>
        <h4 className={styles.widgetTitle}>Tag Cloud</h4>
        <div className={styles.taxonomyList}>
          {tags &&
            tags.map((item, index) => (
              <Link
                href={`/blog-tag/${item.slug}`}
                key={index}
                className={styles.tagLink}
              >
                #{item.title}
              </Link>
            ))}
        </div>
      </div>

      {/* 5. Latest Property Spotlight Showcase */}
      <LatestProperty />
    </aside>
  );
};

export default RightSide;
