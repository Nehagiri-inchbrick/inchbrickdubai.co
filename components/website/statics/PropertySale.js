import React from 'react';
import Chart from 'react-google-charts';
import styles from '@/styles/MarketStatics.module.css';

const PropertySale = () => {
  const data2022 = [
    ['Price Bracket', 'Share (%)'],
    ['Below AED 1M', 32],
    ['AED 1M – 2M', 35],
    ['AED 2M – 3M', 14],
    ['AED 3M – 5M', 11],
    ['Above AED 5M', 8],
  ];

  const data2023 = [
    ['Price Bracket', 'Share (%)'],
    ['Below AED 1M', 35],
    ['AED 1M – 2M', 27],
    ['AED 2M – 3M', 19],
    ['AED 3M – 5M', 11],
    ['Above AED 5M', 9],
  ];

  const chartOptions = {
    backgroundColor: 'transparent',
    pieHole: 0.58,
    colors: ['#0b0b0e', '#c5a059', '#0f766e', '#64748b', '#b45309'],
    pieSliceTextStyle: { color: '#fff', fontSize: 12, bold: true },
    legend: {
      position: 'bottom',
      textStyle: { color: '#222', fontSize: 12, bold: true },
    },
    chartArea: { left: '6%', top: '8%', width: '88%', height: '72%' },
    tooltip: { textStyle: { color: '#0b0b0e', fontSize: 13 } },
  };

  return (
    <div className={styles.moduleWrap}>
      <h4 className={styles.moduleTitle}>
        Property Sales Distribution by Price Bracket (AED)
      </h4>

      <p className={styles.leadText} style={{ marginBottom: '22px' }}>
        Comparing buyer price-tier preferences shows sustained strength in the sub-AED 2M core market alongside growing
        absorption in the AED 2M–3M Golden Visa qualifying bracket (up from 14% to 19%).
      </p>

      <div className={styles.dualChartGrid}>
        <div className={styles.chartPanel}>
          <div className={styles.chartPanelTitle}>2022 Price-Range Share</div>
          <Chart
            chartType="PieChart"
            width="100%"
            height="330px"
            loader={<div className="py-5 text-center text-muted">Loading Chart...</div>}
            data={data2022}
            options={chartOptions}
          />
        </div>

        <div className={styles.chartPanel}>
          <div className={styles.chartPanelTitle}>2023 Price-Range Share</div>
          <Chart
            chartType="PieChart"
            width="100%"
            height="330px"
            loader={<div className="py-5 text-center text-muted">Loading Chart...</div>}
            data={data2023}
            options={chartOptions}
          />
        </div>
      </div>
    </div>
  );
};

export default PropertySale;
