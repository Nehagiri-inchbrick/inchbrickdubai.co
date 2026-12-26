import React from 'react';
import Chart from 'react-google-charts';
import styles from '@/styles/MarketStatics.module.css';

const SaleTransactions = () => {
  const data = [
    ['Year', 'Transactions'],
    ['2014', 14500],
    ['2015', 11200],
    ['2016', 8600],
    ['2017', 14700],
    ['2018', 8800],
    ['2019', 8700],
    ['2020', 9900],
    ['2021', 11600],
    ['2022', 20500],
    ['2023', 30900],
  ];

  return (
    <div className={styles.moduleWrap}>
      <h4 className={styles.moduleTitle}>
        10-Year Q1 Property Sales Trajectory (DLD Registry)
      </h4>

      <div className={styles.miniKpiRow} style={{ marginBottom: '22px' }}>
        <div className={styles.miniKpi}>
          <div className={`${styles.miniKpiVal} ${styles.miniKpiValAccent}`}>30,900</div>
          <div className={styles.miniKpiLabel}>2023 Q1 Record Volume</div>
        </div>
        <div className={styles.miniKpi}>
          <div className={styles.miniKpiVal}>3.55x</div>
          <div className={styles.miniKpiLabel}>Expansion vs 2019 Pre-Pandemic</div>
        </div>
      </div>

      <div className={styles.chartPanel}>
        <div className={styles.chartPanelTitle}>Annual Q1 Sales Transactions (2014–2023)</div>
        <Chart
          chartType="AreaChart"
          width="100%"
          height="360px"
          loader={<div className="py-5 text-center text-muted">Loading Chart...</div>}
          data={data}
          options={{
            backgroundColor: 'transparent',
            colors: ['#c5a059'],
            areaOpacity: 0.18,
            lineWidth: 3,
            pointSize: 6,
            legend: { position: 'none' },
            hAxis: {
              textStyle: { color: '#0b0b0e', fontSize: 12, bold: true },
              gridlines: { color: 'transparent' },
            },
            vAxis: {
              textStyle: { color: '#475569', fontSize: 12 },
              gridlines: { color: '#eceae4' },
            },
            chartArea: { left: '10%', top: '10%', width: '85%', height: '74%' },
            tooltip: { textStyle: { color: '#0b0b0e', fontSize: 13 } },
          }}
        />
      </div>
    </div>
  );
};

export default SaleTransactions;
