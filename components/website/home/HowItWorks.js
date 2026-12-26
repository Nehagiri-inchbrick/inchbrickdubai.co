"use client";
import React, { useEffect, useRef, useState } from "react";
import styles from "../../../styles/HowItWorks.module.css";

const steps = [
  {
    number: "01",
    icon: "fa-search",
    title: "Browse & Search",
    desc: "Explore thousands of verified listings — filter by type, location, budget, and lifestyle preference.",
    color: "#d4af37",
  },
  {
    number: "02",
    icon: "fa-calendar-check",
    title: "Schedule a Visit",
    desc: "Book a free, no-obligation site visit with a dedicated advisor who knows Dubai inside-out.",
    color: "#c49a2a",
  },
  {
    number: "03",
    icon: "fa-handshake",
    title: "Expert Guidance",
    desc: "Get end-to-end support — legal checks, home loan assistance, developer negotiations & paperwork.",
    color: "#b8891e",
  },
  {
    number: "04",
    icon: "fa-key",
    title: "Move In & Invest",
    desc: "Receive your keys, complete handover, and enjoy post-purchase support every step of the way.",
    color: "#d4af37",
  },
];

const HowItWorks = () => {
  const [visible, setVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      className={`${styles.howSection} ${visible ? styles.inView : ""}`}
      ref={sectionRef}
    >
      {/* Background decoration */}
      <div className={styles.bgDeco} aria-hidden="true">
        <span className={styles.bgWord}>Process</span>
      </div>

      <div className="container">
        {/* Header */}
        <div className={styles.header}>
          <span className={styles.eyebrow}>Simple. Transparent. Trusted.</span>
          <h2 className={styles.title}>
            How It <span>Works</span>
          </h2>
          <p className={styles.subtitle}>
            From first search to final handover — we make every step seamless.
          </p>
        </div>

        {/* Steps */}
        <div className={styles.stepsRow}>
          {steps.map((step, i) => (
            <div
              key={i}
              className={styles.stepCard}
              style={{ "--delay": `${i * 0.15}s`, "--accent": step.color }}
            >
              {/* Connector line (not on last) */}
              {i < steps.length - 1 && (
                <div className={styles.connector} aria-hidden="true">
                  <i className="fas fa-chevron-right"></i>
                </div>
              )}

              <div className={styles.cardInner}>
                <div className={styles.stepTop}>
                  <span className={styles.stepNumber}>{step.number}</span>
                  <div className={styles.iconBox}>
                    <i className={`fas ${step.icon}`}></i>
                  </div>
                </div>
                <h3 className={styles.stepTitle}>{step.title}</h3>
                <p className={styles.stepDesc}>{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
