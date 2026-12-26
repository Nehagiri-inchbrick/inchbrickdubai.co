import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { imageKitLoader } from '@/helper/Helper';
import styles from '../../../styles/BlogItem2.module.css';
import { staticBlurDataUrl } from '@/utils/staticBlurDataUrl';

const BlogItem2 = ({ data }) => {
  const categoryTitle = Array.isArray(data?.category)
    ? data.category[0]?.title
    : data?.category && typeof data.category === 'object'
    ? data.category.title
    : data?.category || null;

  return (
    <Link href={`/blogs/${data.slug}`} className={styles.blogCard}>
      {data?.thumbnail && (
        <div className={styles.imageContainer}>
          {categoryTitle && (
            <span className={styles.categoryTag}>
              {categoryTitle}
            </span>
          )}
          <div className={styles.imageOverlay} />
          <Image
            loader={imageKitLoader}
            src={data.thumbnail}
            alt={data.title || 'Blog thumbnail'}
            fill
            sizes="(max-width: 768px) 100vw, 380px"
            quality={80}
            placeholder="blur"
            blurDataURL={staticBlurDataUrl()}
            className={styles.imgFluid}
          />
        </div>
      )}

      <div className={styles.content}>
        <div>
          <div className={styles.cardTopMeta}>
            <span className={styles.sourceBadge}>Inch &amp; Brick Advisory</span>
            <span className={styles.metaDot} />
            <span>Market Intelligence</span>
          </div>
          <h3 className={styles.title}>{data.title}</h3>
          <p className={styles.shortDesc}>{data.shortDesc}</p>
        </div>

        <div className={styles.cardFooter}>
          <span className={styles.readMore}>
            Explore Dossier <i className="fas fa-arrow-right" />
          </span>
          <span className={styles.badgeDossier}>
            <i className="far fa-clock" /> 5 Min Read
          </span>
        </div>
      </div>
    </Link>
  );
};

export default BlogItem2;
