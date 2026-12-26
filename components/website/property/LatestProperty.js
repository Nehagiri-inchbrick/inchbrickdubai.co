import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { imageKitLoader } from '@/helper/Helper';
import { staticBlurDataUrl } from '@/utils/staticBlurDataUrl';
import { fetchData } from '@/config/fetchApi';
import API_URLS from '@/config/apiconfig';

const LatestProperty = () => {
  const [property, setProperty] = useState([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const router = useRouter();

  const fetchProperty = async () => {
    try {
      const cached = localStorage.getItem('populerProperty');
      if (cached) {
        try {
          const cachedData = JSON.parse(cached);
          if (cachedData && Date.now() - cachedData.timestamp < 3600000) {
            setProperty([...cachedData.data]);
            return;
          }
        } catch {
          // ignore cache parse error
        }
      }

      const propertyData = await fetchData(API_URLS.PROPERTIES, {
        status: 1,
        limit: 5,
        populer: 1,
        columns: 'title,thumbnail,slug,starting_price,location',
      });

      if (propertyData?.data && Array.isArray(propertyData.data)) {
        setProperty([...propertyData.data]);
        localStorage.setItem(
          'populerProperty',
          JSON.stringify({
            data: propertyData.data,
            timestamp: Date.now(),
          })
        );
      }
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  };

  useEffect(() => {
    fetchProperty();

    const handleRouteChange = async () => {
      await fetchProperty();
    };

    router.events.on('routeChangeComplete', handleRouteChange);
    return () => {
      router.events.off('routeChangeComplete', handleRouteChange);
    };
  }, [router.events]);

  // Auto-advance spotlight every 5.5s
  useEffect(() => {
    if (property.length <= 1) return;
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % property.length);
    }, 5500);
    return () => clearInterval(interval);
  }, [property.length]);

  if (!property || property.length === 0) {
    return null;
  }

  const current = property[activeIndex] || property[0];

  return (
    <div className="curated-property-deck">
      {/* Deck Header */}
      <div className="deck-header">
        <div className="header-left">
          <span className="live-spark" />
          <span className="deck-kicker">PRIME INVESTMENT</span>
        </div>
        <div className="deck-counter">
          <span>0{activeIndex + 1}</span>
          <em>/</em>
          <small>0{property.length}</small>
        </div>
      </div>

      <div className="deck-title-row">
        <h4 className="deck-title">
          Trending <em>Launches</em>
        </h4>
        <div className="deck-arrows">
          <button
            type="button"
            onClick={() =>
              setActiveIndex((prev) => (prev === 0 ? property.length - 1 : prev - 1))
            }
            aria-label="Previous property"
            className="nav-arrow"
          >
            <i className="fas fa-arrow-left" />
          </button>
          <button
            type="button"
            onClick={() => setActiveIndex((prev) => (prev + 1) % property.length)}
            aria-label="Next property"
            className="nav-arrow"
          >
            <i className="fas fa-arrow-right" />
          </button>
        </div>
      </div>

      {/* Featured Primary Stage */}
      <Link href={`/properties/${current.slug}`} className="showcase-stage">
        <div className="stage-image-wrap">
          <Image
            loader={imageKitLoader}
            src={current.thumbnail}
            title={current.title}
            alt={current.title}
            fill
            quality={85}
            placeholder="blur"
            blurDataURL={staticBlurDataUrl()}
            sizes="(max-width: 768px) 100vw, 360px"
            className="stage-img"
          />
          <div className="stage-vignette" />

          {/* Floating Verified Stamp */}
          <div className="status-stamp">
            <i className="fas fa-shield-alt" />
            <span>RERA APPROVED</span>
          </div>

          <div className="stage-overlay-info">
            <span className="luxury-location">
              <i className="fas fa-map-marker-alt" /> DUBAI ICONIC
            </span>
            <p className="property-headline">{current.title}</p>
          </div>
        </div>

        {/* Action strip */}
        <div className="stage-action-bar">
          <span className="cta-link">
            <span>Explore Project Dossier</span>
            <i className="fas fa-arrow-right" />
          </span>
          <span className="yield-pill">High ROI Potential</span>
        </div>
      </Link>

      {/* Mini Thumbnails Selector Strip */}
      <div className="thumbs-strip" role="tablist" aria-label="Select property">
        {property.map((item, idx) => (
          <button
            key={item.slug || idx}
            type="button"
            onClick={() => setActiveIndex(idx)}
            className={`thumb-btn ${idx === activeIndex ? 'thumb-active' : ''}`}
            aria-label={`View ${item.title}`}
          >
            <span className="thumb-bar" />
          </button>
        ))}
      </div>

      <style jsx>{`
        .curated-property-deck {
          background: #ffffff;
          border-radius: 14px;
          padding: 22px 20px 20px;
          border: 1px solid rgba(197, 160, 89, 0.35);
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.04);
          position: relative;
          margin-top: 15px;
          overflow: hidden;
        }

        .deck-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 8px;
        }

        .header-left {
          display: flex;
          align-items: center;
          gap: 7px;
        }

        .live-spark {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: #c5a059;
          box-shadow: 0 0 8px #c5a059;
        }

        .deck-kicker {
          font-size: 0.65rem;
          font-weight: 800;
          letter-spacing: 1.8px;
          color: #8e6c1e;
          text-transform: uppercase;
        }

        .deck-counter {
          font-size: 0.72rem;
          font-weight: 700;
          color: #111111;
          display: flex;
          align-items: center;
          gap: 3px;
        }

        .deck-counter em {
          color: #c5a059;
          font-style: normal;
        }

        .deck-counter small {
          color: #999999;
          font-size: 0.68rem;
        }

        .deck-title-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 16px;
        }

        .deck-title {
          font-size: 1.25rem;
          font-weight: 600;
          color: #111111;
          margin: 0;
          letter-spacing: -0.01em;
        }

        .deck-title em {
          font-style: italic;
          font-family: 'Playfair Display', Georgia, serif;
          color: #8e6c1e;
        }

        .deck-arrows {
          display: flex;
          gap: 6px;
        }

        .nav-arrow {
          width: 28px;
          height: 28px;
          border-radius: 4px;
          background: #f4f5f8;
          border: 1px solid rgba(0, 0, 0, 0.06);
          color: #222222;
          font-size: 0.7rem;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .nav-arrow:hover {
          background: #111111;
          color: #dfb76c;
          border-color: #111111;
        }

        /* Primary Showcase */
        .showcase-stage {
          display: block;
          text-decoration: none !important;
          border-radius: 10px;
          overflow: hidden;
          background: #0d0e12;
          border: 1px solid rgba(0, 0, 0, 0.08);
          transition: all 0.35s ease;
        }

        .showcase-stage:hover {
          transform: translateY(-3px);
          box-shadow: 0 14px 30px rgba(0, 0, 0, 0.12);
          border-color: rgba(197, 160, 89, 0.5);
        }

        .stage-image-wrap {
          position: relative;
          height: 210px;
          overflow: hidden;
        }

        .stage-img {
          object-fit: cover;
          transition: transform 0.8s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .showcase-stage:hover .stage-img {
          transform: scale(1.06);
        }

        .stage-vignette {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            180deg,
            rgba(0, 0, 0, 0.1) 0%,
            rgba(0, 0, 0, 0.4) 50%,
            rgba(0, 0, 0, 0.9) 100%
          );
          z-index: 1;
        }

        .status-stamp {
          position: absolute;
          top: 12px;
          left: 12px;
          z-index: 2;
          background: rgba(13, 14, 18, 0.85);
          border: 1px solid rgba(197, 160, 89, 0.5);
          color: #f7e2a9;
          font-size: 0.62rem;
          font-weight: 800;
          letter-spacing: 1px;
          padding: 4px 10px;
          border-radius: 3px;
          display: flex;
          align-items: center;
          gap: 5px;
          backdrop-filter: blur(6px);
        }

        .status-stamp i {
          color: #c5a059;
          font-size: 0.65rem;
        }

        .stage-overlay-info {
          position: absolute;
          bottom: 14px;
          left: 14px;
          right: 14px;
          z-index: 2;
        }

        .luxury-location {
          display: flex;
          align-items: center;
          gap: 5px;
          font-size: 0.65rem;
          font-weight: 700;
          letter-spacing: 1.5px;
          color: #dfb76c;
          margin-bottom: 4px;
        }

        .luxury-location i {
          font-size: 0.6rem;
        }

        .property-headline {
          color: #ffffff;
          font-size: 1.05rem;
          font-weight: 600;
          margin: 0;
          line-height: 1.3;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          line-clamp: 2;
          overflow: hidden;
        }

        /* Action bar */
        .stage-action-bar {
          background: #ffffff;
          padding: 12px 14px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          border-top: 1px solid rgba(0, 0, 0, 0.06);
        }

        .cta-link {
          font-size: 0.78rem;
          font-weight: 700;
          color: #111111;
          display: flex;
          align-items: center;
          gap: 6px;
          transition: gap 0.2s ease;
        }

        .cta-link i {
          color: #8e6c1e;
          font-size: 0.72rem;
          transition: transform 0.2s ease;
        }

        .showcase-stage:hover .cta-link {
          color: #8e6c1e;
        }

        .showcase-stage:hover .cta-link i {
          transform: translateX(4px);
        }

        .yield-pill {
          font-size: 0.65rem;
          font-weight: 700;
          color: #8e6c1e;
          background: #fdfaf2;
          border: 1px solid #d4af37;
          padding: 2px 8px;
          border-radius: 3px;
        }

        /* Thumbs Strip Selector */
        .thumbs-strip {
          display: flex;
          gap: 6px;
          margin-top: 14px;
          padding: 0 2px;
        }

        .thumb-btn {
          flex: 1;
          background: none;
          border: none;
          padding: 6px 0;
          cursor: pointer;
        }

        .thumb-bar {
          display: block;
          height: 3px;
          background: #e2e4e8;
          border-radius: 2px;
          transition: all 0.3s ease;
        }

        .thumb-btn:hover .thumb-bar {
          background: #c5a059;
        }

        .thumb-active .thumb-bar {
          background: #8e6c1e;
          height: 4px;
        }
      `}</style>
    </div>
  );
};

export default LatestProperty;
