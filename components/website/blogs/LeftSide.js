import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ImagePath, imageKitLoader } from '@/helper/Helper';
import CommentFrm from './CommentFrm';

// Minimal word-count based read-time estimate
const getReadTime = (html = '') => {
  const words = html.replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 200));
};

const LeftSide = ({ data, comment, relatedPosts = [] }) => {
  const [copied, setCopied] = useState(false);
  const description = ImagePath(data?.description || '', data?.title || '');
  const readTime = getReadTime(data?.description || '');

  const handleCopyLink = () => {
    if (typeof window !== 'undefined') {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const shareTitle = encodeURIComponent(data?.title || 'Dubai Real Estate Insights');
  const shareUrl = typeof window !== 'undefined' ? encodeURIComponent(window.location.href) : '';

  const categoryName = Array.isArray(data?.category)
    ? data.category[0]?.title
    : data?.category && typeof data.category === 'object'
    ? data.category.title
    : data?.category || null;

  const publishedDate = new Date(data?.createdAt || Date.now()).toLocaleDateString(
    'en-US',
    { month: 'long', day: 'numeric', year: 'numeric' }
  );

  return (
    <div className="magazine-article-container">
      {/* 1. Category Tag (Bright Pink/Gold Pill matching reference) */}
      {categoryName && (
        <div className="category-pill-wrap">
          <span className="category-badge">{categoryName}</span>
        </div>
      )}

      {/* 2. Main Article Heading */}
      <h1 className="article-headline">{data?.title}</h1>

      {/* 3. Author Byline Row with Avatar & Date */}
      <div className="author-meta-bar">
        <div className="author-profile">
          <div className="author-avatar-circle">
            <i className="fas fa-user" />
          </div>
          <span className="author-name">
            By <strong>Inch &amp; Brick Editorial</strong>
          </span>
        </div>

        <div className="meta-divider" />

        <div className="meta-detail">
          <i className="far fa-calendar-alt" />
          <span>{publishedDate}</span>
        </div>

        <div className="meta-divider" />

        <div className="meta-detail">
          <i className="far fa-clock" />
          <span>{readTime} Min Read</span>
        </div>
      </div>

      {/* 4. Full Featured Hero Image */}
      {data?.thumbnail && (
        <div className="main-featured-image-box">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={
              data.thumbnail.startsWith('/')
                ? data.thumbnail
                : imageKitLoader({ src: data.thumbnail, width: 1200, quality: 85 })
            }
            alt={data.title || 'Blog cover'}
            className="article-cover-img"
          />
        </div>
      )}

      {/* 5. Editorial Content Body with Styled Headings & Quotes */}
      <article className="content-article-body">
        <div
          className="editorial-body"
          dangerouslySetInnerHTML={{ __html: description }}
        />
      </article>

      {/* 6. Tags & Social Share Footer Row */}
      <div className="article-share-footer">
        <div className="footer-tags">
          <span className="tag-label">TAGS:</span>
          {Array.isArray(data?.tags) && data.tags.length > 0 ? (
            data.tags.map((t, idx) => (
              <span key={t.slug || idx} className="topic-pill">
                #{typeof t === 'object' ? t.title : t}
              </span>
            ))
          ) : (
            <>
              <span className="topic-pill">#Dubai</span>
              <span className="topic-pill">#RealEstate</span>
              <span className="topic-pill">#Luxury</span>
            </>
          )}
        </div>

        <div className="social-icon-row">
          <span className="share-text">SHARE:</span>
          <a
            href={`https://api.whatsapp.com/send?text=${shareTitle}%20${shareUrl}`}
            target="_blank"
            rel="noopener noreferrer"
            className="icon-circle whatsapp"
            title="Share on WhatsApp"
          >
            <i className="fab fa-whatsapp" />
          </a>
          <a
            href={`https://www.facebook.com/sharer/sharer.php?u=${shareUrl}`}
            target="_blank"
            rel="noopener noreferrer"
            className="icon-circle facebook"
            title="Share on Facebook"
          >
            <i className="fab fa-facebook-f" />
          </a>
          <a
            href={`https://x.com/intent/tweet?text=${shareTitle}&url=${shareUrl}`}
            target="_blank"
            rel="noopener noreferrer"
            className="icon-circle twitter"
            title="Share on X"
          >
            <svg viewBox="0 0 24 24" width="13" height="13" fill="currentColor" aria-hidden="true">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
            </svg>
          </a>
          <a
            href={`https://www.linkedin.com/sharing/share-offsite/?url=${shareUrl}`}
            target="_blank"
            rel="noopener noreferrer"
            className="icon-circle linkedin"
            title="Share on LinkedIn"
          >
            <i className="fab fa-linkedin-in" />
          </a>
          <button
            type="button"
            onClick={handleCopyLink}
            className="icon-circle copy"
            title="Copy link"
          >
            <i className={copied ? 'fas fa-check' : 'fas fa-link'} />
          </button>
        </div>
      </div>

      {/* 7. Author Box (Matching reference bio card) */}
      <div className="author-bio-card">
        <div className="author-large-avatar">
          <i className="fas fa-feather-alt" />
        </div>
        <div className="author-bio-text">
          <div className="author-badge-row">
            <h4 className="bio-name">INCH &amp; BRICK RESEARCH DESK</h4>
            <span className="verified-author">VERIFIED ADVISORY</span>
          </div>
          <p className="bio-desc">
            Dedicated research and advisory team tracking prime off-plan launches, yields,
            and regulatory changes across Dubai and the UAE.
          </p>
          <Link href="/blogs" className="author-articles-link">
            View All Posts By Advisory →
          </Link>
        </div>
      </div>

      {/* 8. Reader Comments & Discussion */}
      <div className="comments-module-wrapper">
        <h3 className="comments-heading">
          Leave A <span>Comment</span>
        </h3>
        <p className="comments-sub">
          Your email address will not be published. Required fields are marked *
        </p>
        <CommentFrm blogCode={data?.code} comment={comment} />
      </div>

      {/* 9. Related Posts Section */}
      {relatedPosts && relatedPosts.length > 0 && (
        <div className="related-posts-section">
          <div className="related-posts-header">
            <span className="related-posts-eyebrow">CONTINUE READING</span>
            <h3 className="related-posts-title">Related <span>Insights</span></h3>
          </div>
          <div className="related-posts-grid">
            {relatedPosts.slice(0, 3).map((post, idx) => {
              const postCategory =
                typeof post.category === 'object'
                  ? post.category?.[0]?.title || post.category?.title || ''
                  : post.category || '';
              return (
                <Link
                  key={post.slug || idx}
                  href={`/blogs/${post.slug}`}
                  className="related-post-card"
                >
                  {post.thumbnail && (
                    <div className="related-post-img-wrap">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={imageKitLoader({ src: post.thumbnail, width: 400, quality: 75 })}
                        alt={post.title || 'Related post'}
                        className="related-post-img"
                      />
                      {postCategory && (
                        <span className="related-post-cat">{postCategory}</span>
                      )}
                    </div>
                  )}
                  <div className="related-post-body">
                    <h4 className="related-post-title">{post.title}</h4>
                    {post.shortDesc && (
                      <p className="related-post-desc">{post.shortDesc}</p>
                    )}
                    <span className="related-post-cta">Read More →</span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      )}

      <style jsx>{`
        .magazine-article-container {
          background: #ffffff;
          border-radius: 12px;
          padding: 40px 42px;
          border: 1px solid rgba(0, 0, 0, 0.06);
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.03);
        }

        .category-pill-wrap {
          margin-bottom: 14px;
        }

        .category-badge {
          display: inline-block;
          background: #d4af37;
          color: #0d0e12;
          font-size: 0.7rem;
          font-weight: 800;
          letter-spacing: 1.5px;
          text-transform: uppercase;
          padding: 5px 14px;
          border-radius: 4px;
        }

        .article-headline {
          font-size: 2.3rem;
          font-weight: 700;
          color: #111111;
          line-height: 1.25;
          margin-bottom: 20px;
          letter-spacing: -0.015em;
        }

        .author-meta-bar {
          display: flex;
          align-items: center;
          gap: 16px;
          padding: 14px 0 24px;
          border-bottom: 1px solid rgba(0, 0, 0, 0.07);
          margin-bottom: 28px;
          font-size: 0.85rem;
          color: #666666;
          flex-wrap: wrap;
        }

        .author-profile {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .author-avatar-circle {
          width: 32px;
          height: 32px;
          border-radius: 50%;
          background: #f4f5f8;
          border: 1px solid rgba(0, 0, 0, 0.08);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 0.75rem;
          color: #555555;
        }

        .author-name strong {
          color: #111111;
        }

        .meta-divider {
          width: 4px;
          height: 4px;
          border-radius: 50%;
          background: #cccccc;
        }

        .meta-detail {
          display: flex;
          align-items: center;
          gap: 6px;
        }

        .meta-detail i {
          color: #8e6c1e;
          font-size: 0.8rem;
        }

        .main-featured-image-box {
          position: relative;
          border-radius: 10px;
          overflow: hidden;
          margin-bottom: 36px;
          background: #fdfdfd;
          box-shadow: 0 8px 24px rgba(0, 0, 0, 0.06);
          border: 1px solid rgba(0, 0, 0, 0.06);
        }

        .article-cover-img {
          width: 100%;
          height: auto;
          display: block;
          object-fit: contain;
          max-height: 580px;
        }

        /* Editorial Body Typography */
        .content-article-body {
          font-size: 1.08rem;
          line-height: 1.85;
          color: #2b2b2b;
        }

        .editorial-body :global(p) {
          margin-bottom: 24px;
        }

        .editorial-body :global(h2),
        .editorial-body :global(h3) {
          color: #111111;
          font-weight: 700;
          font-size: 1.45rem;
          margin: 40px 0 18px;
          line-height: 1.35;
          letter-spacing: -0.01em;
          position: relative;
          padding-left: 14px;
          border-left: 4px solid #d4af37;
        }

        .editorial-body :global(blockquote) {
          position: relative;
          background: #fdfaf2;
          border-left: 4px solid #8e6c1e;
          padding: 24px 30px;
          margin: 32px 0;
          border-radius: 0 8px 8px 0;
          font-style: italic;
          font-size: 1.15rem;
          color: #222222;
          line-height: 1.7;
        }

        .editorial-body :global(img) {
          max-width: 100%;
          height: auto;
          border-radius: 8px;
          margin: 30px 0;
          box-shadow: 0 6px 20px rgba(0, 0, 0, 0.06);
        }

        .editorial-body :global(ul),
        .editorial-body :global(ol) {
          padding-left: 24px;
          margin-bottom: 24px;
        }

        .editorial-body :global(li) {
          margin-bottom: 8px;
        }

        /* Footer Share Bar */
        .article-share-footer {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 24px 0;
          margin-top: 36px;
          border-top: 1px solid rgba(0, 0, 0, 0.08);
          border-bottom: 1px solid rgba(0, 0, 0, 0.08);
          gap: 20px;
          flex-wrap: wrap;
        }

        .footer-tags {
          display: flex;
          align-items: center;
          gap: 8px;
          flex-wrap: wrap;
        }

        .tag-label {
          font-size: 0.74rem;
          font-weight: 800;
          letter-spacing: 1px;
          color: #111111;
          margin-right: 4px;
        }

        .topic-pill {
          background: #f4f5f8;
          color: #555555;
          font-size: 0.78rem;
          font-weight: 600;
          padding: 4px 12px;
          border-radius: 4px;
        }

        .social-icon-row {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .share-text {
          font-size: 0.74rem;
          font-weight: 800;
          letter-spacing: 1px;
          color: #111111;
          margin-right: 4px;
        }

        .icon-circle {
          width: 34px;
          height: 34px;
          border-radius: 50%;
          background: #f4f5f8;
          color: #333333;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 0.85rem;
          text-decoration: none !important;
          border: 1px solid rgba(0, 0, 0, 0.05);
          transition: all 0.2s ease;
          cursor: pointer;
        }

        .icon-circle:hover {
          background: #111111;
          color: #ffffff;
          transform: translateY(-2px);
        }

        /* Author Bio Card */
        .author-bio-card {
          display: flex;
          gap: 22px;
          align-items: flex-start;
          background: #fdfaf2;
          border: 1px solid rgba(197, 160, 89, 0.35);
          border-radius: 10px;
          padding: 26px 28px;
          margin: 36px 0;
        }

        .author-large-avatar {
          width: 60px;
          height: 60px;
          border-radius: 50%;
          background: linear-gradient(135deg, #d4af37 0%, #a67c2e 100%);
          color: #ffffff;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.4rem;
          flex-shrink: 0;
          box-shadow: 0 6px 16px rgba(197, 160, 89, 0.35);
        }

        .author-bio-text {
          flex: 1;
        }

        .author-badge-row {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 6px;
          flex-wrap: wrap;
        }

        .bio-name {
          font-size: 1rem;
          font-weight: 800;
          color: #111111;
          margin: 0;
          letter-spacing: 0.5px;
        }

        .verified-author {
          font-size: 0.65rem;
          font-weight: 800;
          letter-spacing: 1px;
          color: #8e6c1e;
          background: rgba(197, 160, 89, 0.15);
          padding: 2px 8px;
          border-radius: 3px;
        }

        .bio-desc {
          font-size: 0.88rem;
          line-height: 1.55;
          color: #666666;
          margin: 0 0 10px;
        }

        .author-articles-link {
          font-size: 0.78rem;
          font-weight: 700;
          color: #8e6c1e;
          text-decoration: none !important;
          transition: color 0.2s ease;
        }

        .author-articles-link:hover {
          color: #111111;
        }

        /* Comments Heading */
        .comments-module-wrapper {
          margin-top: 36px;
          padding-top: 24px;
        }

        .comments-heading {
          font-size: 1.45rem;
          font-weight: 700;
          color: #111111;
          margin-bottom: 6px;
        }

        .comments-heading span {
          color: #8e6c1e;
        }

        .comments-sub {
          font-size: 0.85rem;
          color: #777777;
          margin-bottom: 24px;
        }

        @media (max-width: 768px) {
          .magazine-article-container {
            padding: 24px 18px;
          }

          .article-headline {
            font-size: 1.75rem;
          }

          .author-bio-card {
            flex-direction: column;
            text-align: center;
            align-items: center;
            padding: 20px 16px;
          }

          .author-badge-row {
            justify-content: center;
          }

          .article-share-footer {
            flex-direction: column;
            align-items: flex-start;
            gap: 16px;
          }
        }
      `}</style>
    </div>
  );
};

export default LeftSide;
