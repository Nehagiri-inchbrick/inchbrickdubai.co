import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import styles from '@/styles/InvestmentOpportunities.module.css';
import { CITY_COMPARISON_DATA } from './investData';

const COMPACT_METRICS = ['yield', 'appreciation', 'psf', 'occupancy'];

/**
 * Compact, unique 3-column horizontal Dubai district comparison scoreboard
 * pairing two visual district cards with a central VS battle matrix.
 */
export default function CityComparison() {
  const { eyebrow, titleBefore, titleHighlight, presets, cities, metricRows } =
    CITY_COMPARISON_DATA;

  const [leftId, setLeftId] = useState(presets[0].left);
  const [rightId, setRightId] = useState(presets[0].right);

  const cityMap = useMemo(
    () => Object.fromEntries(cities.map((c) => [c.id, c])),
    [cities]
  );

  const compactRows = useMemo(
    () => metricRows.filter((r) => COMPACT_METRICS.includes(r.key)),
    [metricRows]
  );

  const leftCity = cityMap[leftId] || cities[0];
  const rightCity = cityMap[rightId] || cities[1];

  const handleSwap = () => {
    setLeftId(rightId);
    setRightId(leftId);
  };

  return (
    <section
      className={styles.cityCompareSection}
      id="city-comparison"
      aria-labelledby="city-comparison-title"
    >
      <div className={styles.wrap}>
        <header className={styles.cityCompareHeader}>
          <div>
            <div className={styles.cityGrowthEyebrowWrap}>
              <span className={styles.cityGrowthRuleLine} aria-hidden="true" />
              <span className={styles.cityGrowthEyebrow}>{eyebrow}</span>
            </div>
            <h2 id="city-comparison-title" className={styles.cityGrowthTitle}>
              {titleBefore} <em>{titleHighlight}</em>
            </h2>
          </div>

          <div className={styles.comparePresetDock} role="group" aria-label="Quick district matchups">
            {presets.map((preset) => {
              const active = leftId === preset.left && rightId === preset.right;
              return (
                <button
                  key={preset.label}
                  type="button"
                  className={`${styles.comparePresetBtn} ${active ? styles.comparePresetBtnActive : ''}`}
                  onClick={() => {
                    setLeftId(preset.left);
                    setRightId(preset.right);
                  }}
                >
                  {preset.label}
                </button>
              );
            })}
          </div>
        </header>

        {/* Compact 3-Column Horizontal Arena: Left City | Center VS Scoreboard | Right City */}
        <div className={styles.compareCompactArena}>
          {/* Left City Card */}
          <div className={styles.compareSideCard}>
            <Image
              src={leftCity.image}
              alt={leftCity.name}
              fill
              sizes="(max-width: 992px) 100vw, 28vw"
              className={styles.compareCityImg}
            />
            <div className={styles.compareSideWash} />

            <div className={styles.compareSideTop}>
              <span className={styles.compareCornerBadge}>{leftCity.growth}</span>
              <span className={styles.compareEntryPill}>{leftCity.entry}</span>
            </div>

            <div className={styles.compareSideBottom}>
              <label htmlFor="compare-left-select" className={styles.srOnly}>
                Select first Dubai district
              </label>
              <select
                id="compare-left-select"
                value={leftId}
                onChange={(e) => setLeftId(e.target.value)}
                className={styles.compareGlassSelect}
              >
                {cities.map((c) => (
                  <option key={c.id} value={c.id} disabled={c.id === rightId}>
                    {c.name}
                  </option>
                ))}
              </select>
              <p className={styles.compareSideTagline}>{leftCity.tagline}</p>
              <Link href={leftCity.href} className={styles.compareSideLink}>
                Explore <i className="fas fa-arrow-right" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Center VS Scoreboard */}
          <div className={styles.compareCenterBoard}>
            <div className={styles.compareVsHeader}>
              <span className={styles.compareBoardName}>{leftCity.name}</span>
              <div className={styles.compareVsControl}>
                <span className={styles.compareVsBadge}>VS</span>
                <button
                  type="button"
                  className={styles.compareSwapBtn}
                  onClick={handleSwap}
                  aria-label="Swap compared districts"
                  title="Swap districts"
                >
                  <i className="fas fa-exchange-alt" aria-hidden="true" />
                </button>
              </div>
              <span className={`${styles.compareBoardName} ${styles.compareBoardNameRight}`}>
                {rightCity.name}
              </span>
            </div>

            <div className={styles.compareCompactMatrix}>
              {compactRows.map((row) => {
                const leftMetric = leftCity.metrics[row.key];
                const rightMetric = rightCity.metrics[row.key];
                const leftWins = leftMetric.score > rightMetric.score;
                const rightWins = rightMetric.score > leftMetric.score;

                return (
                  <div key={row.key} className={styles.compareCompactRow}>
                    <div className={styles.compareCompactHead}>
                      <strong className={`${styles.compareCompactVal} ${leftWins ? styles.compareMetricWinner : ''}`}>
                        {leftWins && <i className="fas fa-crown" aria-hidden="true" />} {leftMetric.label}
                      </strong>
                      <span className={styles.compareCompactLabel}>{row.label}</span>
                      <strong className={`${styles.compareCompactVal} ${rightWins ? styles.compareMetricWinner : ''}`}>
                        {rightMetric.label} {rightWins && <i className="fas fa-crown" aria-hidden="true" />}
                      </strong>
                    </div>
                    <div className={styles.compareSplitTrack}>
                      <div className={styles.compareSplitLeft}>
                        <span
                          className={`${styles.compareBarFill} ${leftWins ? styles.compareBarFillWin : ''}`}
                          style={{ width: `${leftMetric.score}%` }}
                        />
                      </div>
                      <span className={styles.compareSplitPin} aria-hidden="true" />
                      <div className={styles.compareSplitRight}>
                        <span
                          className={`${styles.compareBarFill} ${rightWins ? styles.compareBarFillWin : ''}`}
                          style={{ width: `${rightMetric.score}%` }}
                        />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right City Card */}
          <div className={styles.compareSideCard}>
            <Image
              src={rightCity.image}
              alt={rightCity.name}
              fill
              sizes="(max-width: 992px) 100vw, 28vw"
              className={styles.compareCityImg}
            />
            <div className={styles.compareSideWash} />

            <div className={styles.compareSideTop}>
              <span className={styles.compareCornerBadge}>{rightCity.growth}</span>
              <span className={styles.compareEntryPill}>{rightCity.entry}</span>
            </div>

            <div className={styles.compareSideBottom}>
              <label htmlFor="compare-right-select" className={styles.srOnly}>
                Select second Dubai district
              </label>
              <select
                id="compare-right-select"
                value={rightId}
                onChange={(e) => setRightId(e.target.value)}
                className={styles.compareGlassSelect}
              >
                {cities.map((c) => (
                  <option key={c.id} value={c.id} disabled={c.id === leftId}>
                    {c.name}
                  </option>
                ))}
              </select>
              <p className={styles.compareSideTagline}>{rightCity.tagline}</p>
              <Link href={rightCity.href} className={styles.compareSideLink}>
                Explore <i className="fas fa-arrow-right" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
