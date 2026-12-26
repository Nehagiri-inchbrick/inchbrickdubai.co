import React from 'react';
import Chart from 'react-google-charts';
import styles from '@/styles/MarketStatics.module.css';

const CITY_SQFT = [
  { city: 'Dubai', sqft: 1130, highlight: true },
  { city: 'Los Angeles', sqft: 420 },
  { city: 'Geneva', sqft: 398 },
  { city: 'London & Singapore', sqft: 366 },
  { city: 'New York', sqft: 355 },
  { city: 'Hong Kong', sqft: 226 },
  { city: 'Monaco', sqft: 183 },
];

const Land = () => {
  const data = [
    ['City', 'Sq. Ft. per $1M', { role: 'style' }],
    ['Dubai', 1130, '#c5a059'],
    ['Los Angeles', 420, '#0b0b0e'],
    ['Geneva', 398, '#334155'],
    ['London & Singapore', 366, '#475569'],
    ['New York', 355, '#64748b'],
    ['Hong Kong', 226, '#94a3b8'],
    ['Monaco', 183, '#cbd5e1'],
  ];

  return (
    <div className={styles.moduleWrap}>
      <h4 className={styles.moduleTitle}>
        Global Value Benchmark: Prime Space per $1 Million
      </h4>

      <p className={styles.leadText} style={{ marginBottom: '24px' }}>
        At 1,130 sq. ft. per $1M, Dubai delivers nearly 3x more prime residential space than London or New York and
        over 6x more than Monaco—offering unmatched luxury value per square foot.
      </p>

      <div className={styles.splitGrid}>
        <div className={styles.cityList}>
          {CITY_SQFT.map((item) => {
            const pct = Math.round((item.sqft / 1130) * 100);
            return (
              <div
                key={item.city}
                className={`${styles.cityRow} ${item.highlight ? styles.cityRowHighlight : ''}`}
              >
                <div className={styles.cityRowTop}>
                  <span>{item.city}</span>
                  <span className={styles.citySqft}>{item.sqft.toLocaleString()} sq. ft.</span>
                </div>
                <div className={styles.cityBarTrack}>
                  <div className={styles.cityBarFill} style={{ width: `${pct}%` }} />
                </div>
              </div>
            );
          })}
        </div>

        <div className={styles.chartPanel}>
          <div className={styles.chartPanelTitle}>Prime Sq. Ft. Purchased with $1M</div>
          <Chart
            chartType="ColumnChart"
            width="100%"
            height="380px"
            loader={<div className="py-5 text-center text-muted">Loading Chart...</div>}
            data={data}
            options={{
              backgroundColor: 'transparent',
              legend: { position: 'none' },
              hAxis: {
                textStyle: { color: '#0b0b0e', fontSize: 11, bold: true },
                gridlines: { color: 'transparent' },
              },
              vAxis: {
                textStyle: { color: '#475569', fontSize: 12 },
                gridlines: { color: '#eceae4' },
              },
              chartArea: { left: '12%', top: '10%', width: '82%', height: '72%' },
              tooltip: { textStyle: { color: '#0b0b0e', fontSize: 13 } },
            }}
          />
        </div>
      </div>
    </div>
  );
};

export default Land;
