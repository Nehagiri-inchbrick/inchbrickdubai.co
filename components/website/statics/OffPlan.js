import Image from 'next/image';
import React from 'react';
import Chart from 'react-google-charts';
import styles from '@/styles/MarketStatics.module.css';

const OffPlan = () => {
  const offPlan = [
    ['Property Type', '2022', '2023'],
    ['Commercial', 83, 70],
    ['Villa', 3835, 4076],
    ['Apartment', 6954, 13548],
  ];

  return (
    <div className={styles.moduleWrap}>
      <h4 className={styles.moduleTitle}>
        Off-Plan Sales Transaction Growth (+62.7% YoY)
      </h4>

      <div className={styles.splitGrid}>
        <div className={styles.insightCol}>
          <p className={styles.leadText}>
            According to Dubai Land Department (DLD) data, off-plan property transactions climbed 62.7% year-over-year,
            driven primarily by a near-doubling of off-plan apartment bookings from 6,954 to 13,548 units.
          </p>

          <div className={styles.miniKpiRow}>
            <div className={styles.miniKpi}>
              <div className={`${styles.miniKpiVal} ${styles.miniKpiValAccent}`}>+94.8%</div>
              <div className={styles.miniKpiLabel}>Off-Plan Apartment Growth</div>
            </div>
            <div className={styles.miniKpi}>
              <div className={styles.miniKpiVal}>4,076</div>
              <div className={styles.miniKpiLabel}>Off-Plan Villas Sold</div>
            </div>
          </div>

          <div className={styles.mediaFrame}>
            <Image
              src={`${process.env.API_URL}/common/static-icons.png`}
              width={1200}
              height={900}
              alt="Dubai off-plan property highlights"
              className={styles.mediaImg}
            />
          </div>
        </div>

        <div className={styles.chartPanel}>
          <div className={styles.chartPanelTitle}>Off-Plan Units: 2022 vs 2023</div>
          <Chart
            chartType="ColumnChart"
            width="100%"
            height="360px"
            loader={<div className="py-5 text-center text-muted">Loading Chart...</div>}
            data={offPlan}
            options={{
              backgroundColor: 'transparent',
              colors: ['#94a3b8', '#c5a059'],
              legend: {
                position: 'top',
                textStyle: { color: '#0b0b0e', fontSize: 13, bold: true },
              },
              hAxis: {
                textStyle: { color: '#0b0b0e', fontSize: 13, bold: true },
                gridlines: { color: 'transparent' },
              },
              vAxis: {
                textStyle: { color: '#475569', fontSize: 12 },
                gridlines: { color: '#eceae4' },
              },
              chartArea: { left: '14%', top: '16%', width: '80%', height: '70%' },
              tooltip: { textStyle: { color: '#0b0b0e', fontSize: 13 } },
            }}
          />
        </div>
      </div>
    </div>
  );
};

export default OffPlan;
