import React from 'react';
import Chart from 'react-google-charts';
import styles from '@/styles/MarketStatics.module.css';

const TopArea = () => {
  const top5 = [
    ['Community', 'Sales Volume', { role: 'style' }],
    ['JVC', 7759, '#c5a059'],
    ['Dubai Marina', 6192, '#0b0b0e'],
    ['Business Bay', 5342, '#0f766e'],
    ['Dubai Creek Harbour', 3605, '#64748b'],
    ['JLT', 3184, '#b45309'],
  ];

  return (
    <div className={styles.moduleWrap}>
      <h4 className={styles.moduleTitle}>
        Top 5 Performing Communities by Sales Volume
      </h4>

      <div className={styles.splitGridReverse}>
        <div className={styles.insightCol}>
          <p className={styles.leadText}>
            Master-planned communities with high rental liquidity and metro connectivity dominated buyer demand.
            Jumeirah Village Circle (JVC) led transaction volume with 7,759 deals, while Dubai Marina topped total
            sales value at AED 7,895M.
          </p>

          <div className={styles.miniKpiRow}>
            <div className={styles.miniKpi}>
              <div className={`${styles.miniKpiVal} ${styles.miniKpiValAccent}`}>7,759</div>
              <div className={styles.miniKpiLabel}>JVC Sales Volume (#1)</div>
            </div>
            <div className={styles.miniKpi}>
              <div className={styles.miniKpiVal}>AED 7.89B</div>
              <div className={styles.miniKpiLabel}>Dubai Marina Value (#1)</div>
            </div>
          </div>

          <div className={styles.highlightBox}>
            <div className={styles.highlightTitle}>Infrastructure Catalyst</div>
            <p className={styles.highlightDesc}>
              Ongoing road expansions, waterfront promenades, and new metro links continue to drive capital values
              across emerging and established hubs.
            </p>
          </div>
        </div>

        <div className={styles.chartPanel}>
          <div className={styles.chartPanelTitle}>Transactions by Top Community</div>
          <Chart
            chartType="BarChart"
            width="100%"
            height="340px"
            loader={<div className="py-5 text-center text-muted">Loading Chart...</div>}
            data={top5}
            options={{
              backgroundColor: 'transparent',
              legend: { position: 'none' },
              hAxis: {
                textStyle: { color: '#475569', fontSize: 12 },
                gridlines: { color: '#eceae4' },
              },
              vAxis: {
                textStyle: { color: '#0b0b0e', fontSize: 12, bold: true },
              },
              chartArea: { left: '28%', top: '8%', width: '66%', height: '78%' },
              tooltip: { textStyle: { color: '#0b0b0e', fontSize: 13 } },
            }}
          />
        </div>
      </div>
    </div>
  );
};

export default TopArea;
