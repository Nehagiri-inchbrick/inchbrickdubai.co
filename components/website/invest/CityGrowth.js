import React, { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import styles from '@/styles/InvestmentOpportunities.module.css';
import { HIGH_GROWTH_CITY_DATA } from './investData';

const CHART_X = [74, 134, 194, 254];
const CHART_TOP = 16;
const CHART_BOTTOM = 112;

function toSvgY(pct) {
  return CHART_BOTTOM - ((pct / 100) * (CHART_BOTTOM - CHART_TOP));
}

/**
 * Displays Dubai's prime districts in a horizontal slider with big side-by-side
 * navigation arrows, city photography, and quarterly price-trend charts.
 */
export default function CityGrowth() {
  const { eyebrow, titleBefore, titleHighlight, lead, quarters, districts } = HIGH_GROWTH_CITY_DATA;
  const trackRef = useRef(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  const updateNavState = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    setCanPrev(el.scrollLeft > 4);
    setCanNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  }, []);

  useEffect(() => {
    updateNavState();
    window.addEventListener('resize', updateNavState);
    return () => window.removeEventListener('resize', updateNavState);
  }, [updateNavState]);

  const handleSlide = useCallback((direction) => {
    const el = trackRef.current;
    if (!el) return;
    const firstCard = el.querySelector('article');
    const gap = 18;
    const step = firstCard ? firstCard.offsetWidth + gap : el.clientWidth * 0.8;
    el.scrollBy({ left: direction * step, behavior: 'smooth' });
  }, []);

  return (
    <section className={styles.cityGrowthSection} id="city-growth" aria-labelledby="city-growth-title">
      <div className={styles.wrap}>
        <header className={styles.cityGrowthTopBar}>
          <div className={styles.cityGrowthHeaderLeft}>
            <div className={styles.cityGrowthEyebrowWrap}>
              <span className={styles.cityGrowthRuleLine} aria-hidden="true" />
              <span className={styles.cityGrowthEyebrow}>{eyebrow}</span>
            </div>
            <h2 id="city-growth-title" className={styles.cityGrowthTitle}>
              {titleBefore} <em>{titleHighlight}</em>
            </h2>
            <p className={styles.cityGrowthLead}>{lead}</p>
          </div>

          <div className={styles.cityGrowthNavDock} role="group" aria-label="City growth slider controls">
            <button
              type="button"
              className={`${styles.cityGrowthArrowBtn} ${styles.cityGrowthArrowPrev}`}
              onClick={() => handleSlide(-1)}
              disabled={!canPrev}
              aria-label="Previous Dubai districts"
            >
              <svg viewBox="0 0 48 16" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <line x1="46" y1="8" x2="2" y2="8" />
                <polyline points="9 2 2 8 9 14" />
              </svg>
            </button>
            <span className={styles.cityGrowthNavDivider} aria-hidden="true" />
            <button
              type="button"
              className={`${styles.cityGrowthArrowBtn} ${styles.cityGrowthArrowNext}`}
              onClick={() => handleSlide(1)}
              disabled={!canNext}
              aria-label="Next Dubai districts"
            >
              <svg viewBox="0 0 48 16" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <line x1="2" y1="8" x2="46" y2="8" />
                <polyline points="39 2 46 8 39 14" />
              </svg>
            </button>
          </div>
        </header>

        <div
          ref={trackRef}
          className={styles.cityGrowthSliderTrack}
          onScroll={updateNavState}
        >
          {districts.map((item) => {
            const coords = item.points.map((pct, i) => ({
              x: CHART_X[i],
              y: toSvgY(pct),
            }));
            const linePoints = coords.map((p) => `${p.x},${p.y}`).join(' ');
            const areaPath = `M${coords[0].x},${CHART_BOTTOM} ${coords.map((p) => `L${p.x},${p.y}`).join(' ')} L${coords[coords.length - 1].x},${CHART_BOTTOM} Z`;
            const gradId = `trend-area-${item.id}`;

            return (
              <article key={item.id} className={styles.cityGrowthCard}>
                <Link href={item.href || '#trending-opportunities'} className={styles.cityGrowthCardLink}>
                  <div className={styles.cityGrowthImgBox}>
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      sizes="(max-width: 600px) 100vw, (max-width: 992px) 50vw, 33vw"
                      className={styles.cityGrowthImg}
                    />
                    <div className={styles.cityGrowthImgWash} />
                    <span className={styles.cityGrowthBadge}>
                      <i className="fas fa-map-marker-alt" aria-hidden="true" />
                      <span>{item.name}</span>
                    </span>
                    <span className={styles.cityGrowthTopMetric}>{item.growth}</span>
                  </div>

                  <div className={styles.cityGrowthBody}>
                    <div className={styles.trendTopHeader}>
                      <div>
                        <h3 className={styles.trendCardHeading}>Price Trend</h3>
                        <p className={styles.trendCardSub}>in {item.name}</p>
                      </div>
                      <span className={styles.trendIconTile} aria-hidden="true">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                          <polyline points="3 17 9 11 13 15 21 7" />
                          <circle cx="3" cy="17" r="1.5" fill="currentColor" />
                          <circle cx="9" cy="11" r="1.5" fill="currentColor" />
                          <circle cx="13" cy="15" r="1.5" fill="currentColor" />
                          <circle cx="21" cy="7" r="1.5" fill="currentColor" />
                        </svg>
                      </span>
                    </div>

                    <div className={styles.trendInsightBox}>
                      <i className="far fa-lightbulb" aria-hidden="true" />
                      <p>{item.insight}</p>
                    </div>

                    <div className={styles.trendChartWrap}>
                      <svg
                        viewBox="0 0 276 154"
                        className={styles.trendChartSvg}
                        role="img"
                        aria-label={`${item.name} quarterly price trend showing ${item.growth} growth`}
                      >
                        <defs>
                          <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#c59b57" stopOpacity="0.26" />
                            <stop offset="100%" stopColor="#c59b57" stopOpacity="0.02" />
                          </linearGradient>
                        </defs>

                        {item.yTicks.map((tick, idx) => {
                          const y = CHART_TOP + idx * ((CHART_BOTTOM - CHART_TOP) / 3);
                          return (
                            <g key={tick}>
                              <line
                                x1="56"
                                y1={y}
                                x2="268"
                                y2={y}
                                stroke="rgba(38, 40, 37, 0.1)"
                                strokeWidth="1"
                              />
                              <text
                                x="50"
                                y={y + 3.5}
                                textAnchor="end"
                                className={styles.trendAxisText}
                              >
                                {tick}
                              </text>
                            </g>
                          );
                        })}

                        <path d={areaPath} fill={`url(#${gradId})`} />

                        <polyline
                          fill="none"
                          stroke="#c59b57"
                          strokeWidth="2.6"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          points={linePoints}
                        />

                        {coords.map((pt, i) => (
                          <circle
                            key={quarters[i]}
                            cx={pt.x}
                            cy={pt.y}
                            r="4.2"
                            fill="#c59b57"
                            stroke="#ffffff"
                            strokeWidth="1.6"
                          />
                        ))}

                        {quarters.map((q, i) => (
                          <text
                            key={q}
                            x={CHART_X[i]}
                            y="132"
                            textAnchor="middle"
                            transform={`rotate(-26 ${CHART_X[i]} 132)`}
                            className={styles.trendAxisText}
                          >
                            {q}
                          </text>
                        ))}
                      </svg>
                    </div>
                  </div>
                </Link>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
