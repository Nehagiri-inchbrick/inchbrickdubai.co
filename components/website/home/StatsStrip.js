"use client";
import React, { useEffect, useRef, useState } from "react";
import styles from "../../../styles/StatsStrip.module.css";

const stats = [
  { end: 3500, suffix: "+", label: "Properties Listed", icon: "fa-building" },
  { end: 1200, suffix: "+", label: "Happy Clients", icon: "fa-heart" },
  { end: 50, suffix: "+", label: "Top Developers", icon: "fa-award" },
  { end: 10, suffix: "+", label: "Years of Excellence", icon: "fa-star" },
  { end: 30, suffix: "+", label: "Dubai Locations", icon: "fa-map-marker-alt" },
];

function useCountUp(end, duration = 2000, started = false) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!started) return;
    let startTime = null;
    const step = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      setCount(Math.floor(progress * end));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [end, duration, started]);
  return count;
}

const StatItem = ({ stat, started }) => {
  const count = useCountUp(stat.end, 1800, started);
  return (
    <div className={styles.statItem}>
      <div className={styles.iconRing}>
        <i className={`fas ${stat.icon}`}></i>
      </div>
      <div className={styles.statNumbers}>
        <span className={styles.count}>
          {count.toLocaleString()}
          {stat.suffix}
        </span>
        <span className={styles.statLabel}>{stat.label}</span>
      </div>
    </div>
  );
};

const StatsStrip = () => {
  const [started, setStarted] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section className={styles.statsStrip} ref={sectionRef}>
      <div className={styles.bgGlow}></div>
      <div className="container">
        <div className={styles.statsGrid}>
          {stats.map((stat, i) => (
            <StatItem key={i} stat={stat} started={started} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsStrip;
