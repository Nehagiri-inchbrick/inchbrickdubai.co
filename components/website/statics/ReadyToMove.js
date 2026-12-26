import React from 'react';
import Chart from 'react-google-charts';
import styles from '@/styles/MarketStatics.module.css';

const ReadyToMove = () => {
  const data = [
    ['Property Type', '2022', '2023'],
    ['Commercial', 659, 819],
    ['Villa', 1743, 1606],
    ['Apartment', 6363, 9374],
  ];

  return (
    <div className={styles.moduleWrap}>
      <h4 className={styles.moduleTitle}>
        Ready-to-Move Sales Demand (+36.8% YoY)
      </h4>

      <div className={styles.splitGridReverse}>
        <div className={styles.chartPanel}>
          <div className={styles.chartPanelTitle}>Ready Properties: 2022 vs 2023</div>
          <Chart
            chartType="ColumnChart"
            width="100%"
            height="350px"
            loader={<div className="py-5 text-center text-muted">Loading Chart...</div>}
            data={data}
            options={{
              backgroundColor: 'transparent',
              colors: ['#94a3b8', '#0f766e'],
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

        <div className={styles.insightCol}>
          <p className={styles.leadText}>
            Secondary and ready-to-move transactions rose 36.8% overall as end-users and yield-focused landlords locked
            in immediate rental income. Completed apartments saw a sharp 47.3% jump to 9,374 deals.
          </p>

          <div className={styles.miniKpiRow}>
            <div className={styles.miniKpi}>
              <div className={`${styles.miniKpiVal} ${styles.miniKpiValAccent}`}>+36.8%</div>
              <div className={styles.miniKpiLabel}>Ready Segment Expansion</div>
            </div>
            <div className={styles.miniKpi}>
              <div className={styles.miniKpiVal}>9,374</div>
              <div className={styles.miniKpiLabel}>Ready Apartments Sold</div>
            </div>
          </div>

          <div className={styles.highlightBox}>
            <div className={styles.highlightTitle}>Immediate Yield Advantage</div>
            <p className={styles.highlightDesc}>
              With strong population growth and high occupancy rates, ready units deliver 6%–8% net annual rental yields
              from day one.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReadyToMove;
