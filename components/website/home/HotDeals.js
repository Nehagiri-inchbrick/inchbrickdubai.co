import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { imageKitLoader } from '@/helper/Helper';
import EmiCalculator from './EmiCalculator';
import styles from '../../../styles/HotDeals.module.css';

const fallbackDeals = [
  {
    title: 'Binghatti Ghost at Al Jaddaf, Dubai',
    location: 'Al Jaddaf, Dubai',
    price: 900000,
    note: 'Binghatti Ghost at Al Jaddaf is the next-level residential facade by renowned Binghatti developers.',
    developer: 'Binghatti',
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1800&q=85',
    remote: true,
    href: '/off-plan-properties-in-dubai',
  },
  {
    title: 'Marina Vista Residences',
    location: 'Dubai Marina',
    price: 1350000,
    note: 'Waterfront living with a 10% down payment and a flexible 60/40 plan.',
    developer: 'Emaar',
    image: '/images/baystar-g-5.jpg',
    href: '/off-plan-properties-in-dubai',
  },
  {
    title: 'Palm Crest Villas',
    location: 'Palm Jumeirah',
    price: 4200000,
    note: 'Signature villa living with a post-handover plan over 3 years.',
    developer: 'Nakheel',
    image: '/images/villa.webp',
    href: '/off-plan-properties-in-dubai',
  },
];

const formatAed = (value) =>
  value ? `AED ${value.toLocaleString('en-US')}` : 'Price on request';

const normalizeDeals = (data) => {
  if (!Array.isArray(data)) return fallbackDeals;

  const deals = data
    .filter((item) => item && item.title && item.slug)
    .slice(0, 4)
    .map((item) => ({
      title: item.title,
      location: item.city ? `${item.city}, Dubai` : 'Dubai, UAE',
      price: Number(item.minAmount) || null,
      note: item.shortDesc
        ? item.shortDesc.length > 140
          ? `${item.shortDesc.slice(0, 140).trimEnd()}...`
          : item.shortDesc
        : 'A curated launch with strong rental demand and trusted-developer credentials.',
      developer: item.Developer?.name || item.PCategory?.title || 'InchBrick',
      image: item.thumbnail,
      remote: Boolean(item.thumbnail),
      href: `/properties/${item.slug}`,
    }));

  return deals.length > 0 ? deals : fallbackDeals;
};

const HotDeals = ({ data }) => {
  const deals = normalizeDeals(data);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const deal = deals[active] || deals[0];

  useEffect(() => {
    if (paused || deals.length < 2) return undefined;
    const timer = setInterval(() => setActive((prev) => (prev + 1) % deals.length), 6000);
    return () => clearInterval(timer);
  }, [paused, deals.length]);

  return (
    <section className={styles.section}>
      <div className={styles.wrap}>
        <div className={styles.header}>
          <span className={styles.eyebrow}>CURATED INVESTOR PICKS</span>
          <h2 className={styles.title}>
            Handpicked Deals. <em>Unmatched Value.</em>
          </h2>
          <p className={styles.kicker}>PRIME LOCATIONS &nbsp;/&nbsp; TRUSTED DEVELOPERS &nbsp;/&nbsp; STRONGER RETURNS</p>
        </div>

        <div className={styles.stage}>
          <article
            className={styles.photo}
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
          >
            {deals.map((item, index) => (
              <div
                key={item.href + item.title}
                className={`${styles.slide} ${index === active ? styles.slideOn : ''}`}
                aria-hidden={index !== active}
              >
                <Image
                  {...(item.remote && !String(item.image).startsWith('http') ? { loader: imageKitLoader } : {})}
                  src={item.image || '/images/banner.jpg'}
                  alt={item.title}
                  fill
                  unoptimized={String(item.image).startsWith('http')}
                  sizes="(max-width: 991px) 100vw, 68vw"
                  className={styles.image}
                  priority={index === 0}
                />
              </div>
            ))}
            <span className={styles.shade} aria-hidden="true" />

            <span className={styles.locPill}>
              <svg width="12" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M12 21s-6-5.2-6-10a6 6 0 1 1 12 0c0 4.8-6 10-6 10Z" />
                <circle cx="12" cy="11" r="2.2" />
              </svg>
              {deal.location}
            </span>

            <div className={styles.photoCopy}>
              <h3>{deal.title}</h3>
              <p>{deal.note}</p>
              <div className={styles.photoCta}>
                <Link href={deal.href} className={styles.explore}>
                  Explore This Deal <span aria-hidden="true">→</span>
                </Link>
                <span className={styles.priceLine}>
                  From <strong>{formatAed(deal.price)}</strong>
                </span>
              </div>
            </div>

            {deals.length > 1 && (
              <div className={styles.dots} role="tablist" aria-label="Handpicked deals">
                {deals.map((item, index) => (
                  <button
                    key={item.href + item.title}
                    type="button"
                    role="tab"
                    aria-selected={index === active}
                    className={index === active ? styles.dotOn : ''}
                    onClick={() => setActive(index)}
                    aria-label={`Show ${item.title}`}
                  />
                ))}
              </div>
            )}
          </article>

          <EmiCalculator />
        </div>

        <div className={styles.facts}>
          <div className={styles.fact}>
            <span className={styles.factIcon} aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
                <path d="M12 21s-6-5.2-6-10a6 6 0 1 1 12 0c0 4.8-6 10-6 10Z" />
                <circle cx="12" cy="11" r="2.2" />
              </svg>
            </span>
            <div>
              <strong>Prime Location</strong>
              <small>{deal.location}</small>
            </div>
          </div>
          <div className={styles.fact}>
            <span className={styles.factIcon} aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
                <path d="M3 10.5 12 3l9 7.5" />
                <path d="M5 9v11h14V9" />
              </svg>
            </span>
            <div>
              <strong>Modern Residences</strong>
              <small>Premium Living</small>
            </div>
          </div>
          <div className={styles.fact}>
            <span className={styles.factIcon} aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
                <path d="M4 19h16M6 16v-5M10 16V8M14 16v-7M18 16V6" />
              </svg>
            </span>
            <div>
              <strong>High Rental Demand</strong>
              <small>Strong ROI Potential</small>
            </div>
          </div>
          <div className={styles.fact}>
            <span className={styles.factIcon} aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
                <path d="M12 3 4 6.5v5.2c0 4.7 3.2 8.8 8 10.3 4.8-1.5 8-5.6 8-10.3V6.5L12 3Z" />
              </svg>
            </span>
            <div>
              <strong>Trusted Developer</strong>
              <small>{deal.developer}</small>
            </div>
          </div>
          <div className={styles.tomorrow}>
            <span>Invest in Tomorrow</span>
            <svg viewBox="0 0 180 42" fill="none" aria-hidden="true">
              <path d="M4 38V28h6v10M14 38V22h8v16M26 38V26h7v12M37 38V18l5-6v26M48 38V20h8v18M60 38V14h3V6h3l2-5 2 5h3v8h3v24M78 38V16l8-6v28M92 38V24h8v14" stroke="currentColor" strokeWidth="1.2" />
              <path d="M2 38h176" stroke="currentColor" strokeWidth="1" />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HotDeals;
