import React from 'react';
import Chart from 'react-google-charts';
import styles from '@/styles/MarketStatics.module.css';

const DubaiMarket = () => {
  const data = [
    ['Segment', 'Total Sales Transactions'],
    ['Off-Plan Properties', 17694],
    ['Ready-to-Move Properties', 13204],
  ];

  return (
    <div className={styles.moduleWrap}>
      <h4 className={styles.moduleTitle}>
        Dubai Real Estate Transactions Surged +50.6% YoY in Q1
      </h4>

      <div className={styles.splitGrid}>
        <div className={styles.chartPanel}>
          <div className={styles.chartPanelTitle}>Sales Split: Off-Plan vs Ready</div>
          <Chart
            chartType="PieChart"
            width="100%"
            height="340px"
            loader={<div className="py-5 text-center text-muted">Loading Chart...</div>}
            data={data}
            options={{
              backgroundColor: 'transparent',
              pieHole: 0.56,
              colors: ['#c5a059', '#0b0b0e'],
              legend: {
                position: 'bottom',
                textStyle: { color: '#222', fontSize: 13, bold: true },
              },
              pieSliceTextStyle: { color: '#fff', fontSize: 13, bold: true },
              chartArea: { left: '6%', top: '8%', width: '88%', height: '74%' },
              tooltip: { textStyle: { color: '#0b0b0e', fontSize: 13 } },
            }}
          />
        </div>

        <div className={styles.insightCol}>
          <p className={styles.leadText}>
            Dubai continues to outpace major global real estate capitals in both transaction velocity and prime capital
            appreciation. Off-plan launches led the market expansion with 57.3% of total Q1 volume, supported by
            flexible post-handover payment plans and strong international investor inflows.
          </p>

          <div className={styles.miniKpiRow}>
            <div className={styles.miniKpi}>
              <div className={`${styles.miniKpiVal} ${styles.miniKpiValAccent}`}>17,694</div>
              <div className={styles.miniKpiLabel}>Off-Plan Transactions</div>
            </div>
            <div className={styles.miniKpi}>
              <div className={styles.miniKpiVal}>13,204</div>
              <div className={styles.miniKpiLabel}>Ready-to-Move Deals</div>
            </div>
          </div>

          <div className={styles.highlightBox}>
            <div className={styles.highlightTitle}>Prime Growth Leader</div>
            <p className={styles.highlightDesc}>
              Dubai&apos;s prime residential sector ranks #1 globally for price appreciation, outperforming Miami, Paris,
              and London with strong multi-year upside.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DubaiMarket;
