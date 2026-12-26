import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import styles from '@/styles/NriCorner.module.css';
import {
  NRI_HERO,
  NRI_MARKET_PULSE,
  NRI_JOURNEY,
  NRI_CORRIDORS,
  NRI_TAX_TABS,
  NRI_FAQS,
  NRI_TESTIMONIALS,
  NRI_PRE_FOOTER,
} from './nriData';

/* ─── Helper: AED formatter ─── */
const aed = (n) =>
  n >= 1000000
    ? `AED ${(n / 1000000).toFixed(n % 1000000 === 0 ? 0 : 1)}M`
    : `AED ${Math.round(n).toLocaleString('en-US')}`;

/* ─── HERO ─── */
function Hero() {
  const h = NRI_HERO;
  return (
    <section className={styles.hero} aria-labelledby="nri-hero-title">
      <div className={styles.heroBg} aria-hidden="true">
        <Image src={h.image} alt="" fill priority className={styles.heroImg} />
        <div className={styles.heroWash} />
      </div>

      <div className={styles.heroInner}>
        <div className={styles.wrap}>
          <div className={styles.heroCopy}>
            <span className={styles.heroTag}>
              <i className="fas fa-globe" aria-hidden="true" />
              NRI SPOTLIGHT · BUILT FOR OVERSEAS BUYERS
            </span>
            <h1 id="nri-hero-title" className={styles.heroTitle}>
              {h.title}
              <br />
              <em>{h.titleHighlight}</em>
            </h1>
            <p className={styles.heroSub}>{h.sub}</p>
            <div className={styles.heroCtas}>
              <Link href={h.primaryCta.href} className={styles.btnGold}>
                {h.primaryCta.label}
                <i className="fas fa-arrow-right" aria-hidden="true" />
              </Link>
              <Link href={h.secondaryCta.href} className={styles.btnOutline}>
                {h.secondaryCta.label}
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Floating stat cards */}
      <div className={styles.heroStats} aria-hidden="true">
        {h.stats.map((s) => (
          <div key={s.label} className={styles.heroStatCard}>
            <span className={styles.heroStatIcon}>
              <i className={s.icon} />
            </span>
            <span>
              <span className={styles.heroStatValue}>{s.value}</span>
              <span className={styles.heroStatLabel}>{s.label}</span>
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ─── MARKET PULSE ─── */
function MarketPulse() {
  return (
    <section className={styles.pulse} aria-labelledby="pulse-title">
      <div className={styles.wrap}>
        <header className={styles.pulseHead}>
          <p className={styles.pulseEyebrow}>
            DUBAI REAL ESTATE · BUILT FOR NRIs
          </p>
          <h2 id="pulse-title" className={styles.pulseTitle}>
            Dubai Property <em>Market Pulse</em>
          </h2>
        </header>
        <ul className={styles.pulseGrid}>
          {NRI_MARKET_PULSE.map((item) => (
            <li key={item.label}>
              <div className={styles.pulseCard}>
                <span className={`${styles.pulseIcon} ${styles[item.color]}`}>
                  <i className={item.icon} aria-hidden="true" />
                </span>
                <strong className={styles.pulseValue}>{item.value}</strong>
                <span className={styles.pulseLabel}>{item.label}</span>
                <p className={styles.pulseDesc}>{item.desc}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ─── JOURNEY ─── */
function Journey() {
  return (
    <section className={styles.journey} aria-labelledby="journey-title">
      <div className={styles.wrap}>
        <header className={styles.journeyHead}>
          <p className={styles.eyebrow}>
            <span className={styles.eyebrowRule} aria-hidden="true" />
            YOUR NRI INVESTMENT JOURNEY
          </p>
          <h2 id="journey-title" className={styles.sectionTitle}>
            Six Clear Steps — <em>Mostly Doable Without Flying</em>
          </h2>
          <p className={styles.sectionLead}>
            From discovery to rental management, our NRI desk guides you through every stage with dedicated support.
          </p>
        </header>
        <ul className={styles.journeyGrid}>
          {NRI_JOURNEY.map((item) => (
            <li key={item.step}>
              <article className={styles.journeyCard}>
                <span className={styles.journeyStepNum} aria-hidden="true">
                  {item.step}
                </span>
                <span className={styles.journeyIconWrap}>
                  <i className={item.icon} aria-hidden="true" />
                </span>
                <h3 className={styles.journeyTitle}>{item.title}</h3>
                <p className={styles.journeyDesc}>{item.desc}</p>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ─── CORRIDORS ─── */
function Corridors() {
  return (
    <section className={styles.corridors} aria-labelledby="corridors-title">
      <div className={styles.wrap}>
        <div className={styles.corridorsHead}>
          <div>
            <p className={styles.eyebrow}>
              <span className={styles.eyebrowRule} aria-hidden="true" />
              METRO COMPARE
            </p>
            <h2 id="corridors-title" className={styles.sectionTitle}>
              Top Dubai Corridors — <em>Stronger Returns</em>
            </h2>
          </div>
          <Link href="/location-in-dubai" className={styles.btnOutlineDark}>
            View All Areas
            <i className="fas fa-arrow-right" aria-hidden="true" />
          </Link>
        </div>
        <ul className={styles.corridorGrid}>
          {NRI_CORRIDORS.map((c) => (
            <li key={c.id}>
              <article className={styles.corridorCard}>
                <div className={styles.corridorMedia}>
                  <Image src={c.image} alt="" fill sizes="(max-width: 768px) 50vw, 25vw" />
                  <span className={`${styles.corridorTag} ${styles[c.tagTone]}`}>
                    {c.tag}
                  </span>
                </div>
                <div className={styles.corridorBody}>
                  <h3 className={styles.corridorName}>{c.name}</h3>
                  <p className={styles.corridorDesc}>{c.desc}</p>
                  <div className={styles.corridorStats}>
                    <div className={styles.corridorStat}>
                      <span className={styles.corridorStatVal}>{c.entryPrice}</span>
                      <span className={styles.corridorStatKey}>From</span>
                    </div>
                    <div className={styles.corridorStat}>
                      <span className={styles.corridorStatVal}>{c.growth}</span>
                      <span className={styles.corridorStatKey}>Growth</span>
                    </div>
                    <div className={styles.corridorStat}>
                      <span className={styles.corridorStatVal}>{c.yield}</span>
                      <span className={styles.corridorStatKey}>Yield</span>
                    </div>
                  </div>
                  <Link href={c.href} className={styles.corridorLink}>
                    Explore Area
                    <i className="fas fa-arrow-right" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ─── INVESTMENT CALCULATOR ─── */
function Calculator() {
  const [value, setValue] = useState(2000000);
  const [roiPct, setRoiPct] = useState(8);
  const [annualIncome, setAnnualIncome] = useState(() => Math.round(2000000 * 0.08));

  const valuePct = ((value - 500000) / (10000000 - 500000)) * 100;
  const roiPctTrack = ((roiPct - 4) / (14 - 4)) * 100;

  const handleCalculate = (e) => {
    e.preventDefault();
    setAnnualIncome(Math.round(value * (roiPct / 100)));
  };

  return (
    <section className={styles.calculator} id="nri-calculator" aria-labelledby="calc-title">
      <div className={styles.wrap}>
        <div className={styles.calcLayout}>
          <div>
            <header className={styles.calcHead}>
              <p className={styles.eyebrow}>
                <span className={styles.eyebrowRule} aria-hidden="true" />
                PLAN YOUR INVESTMENT
              </p>
              <h2 id="calc-title" className={styles.sectionTitle}>
                NRI Investment <em>Calculator</em>
              </h2>
              <p className={styles.sectionLead}>
                Model your Dubai property returns in seconds. Adjust property value and expected yield to see projected annual rental income.
              </p>
            </header>

            <div className={styles.calcPanel}>
              <form className={styles.calcForm} onSubmit={handleCalculate}>
                <div>
                  <div className={styles.calcFieldLabel}>
                    <span>Property Value (AED)</span>
                    <strong>{aed(value)}</strong>
                  </div>
                  <input
                    type="range"
                    className={styles.calcRange}
                    min={500000}
                    max={10000000}
                    step={100000}
                    value={value}
                    style={{ '--range-pct': `${valuePct}%` }}
                    onChange={(e) => {
                      const next = Number(e.target.value);
                      setValue(next);
                      setAnnualIncome(Math.round(next * (roiPct / 100)));
                    }}
                    aria-label="Property value slider"
                  />
                </div>
                <div>
                  <div className={styles.calcFieldLabel}>
                    <span>Expected Annual Yield</span>
                    <strong>{roiPct}%</strong>
                  </div>
                  <input
                    type="range"
                    className={styles.calcRange}
                    min={4}
                    max={14}
                    step={0.5}
                    value={roiPct}
                    style={{ '--range-pct': `${roiPctTrack}%` }}
                    onChange={(e) => {
                      const next = Number(e.target.value);
                      setRoiPct(next);
                      setAnnualIncome(Math.round(value * (next / 100)));
                    }}
                    aria-label="Expected ROI slider"
                  />
                </div>
                <button type="submit" className={`${styles.btnGold} ${styles.calcSubmit}`}>
                  Calculate Returns
                  <i className="fas fa-calculator" aria-hidden="true" />
                </button>
              </form>
            </div>
          </div>

          <div className={styles.calcResult} aria-live="polite">
            <div className={styles.calcResultBg} aria-hidden="true">
              <Image src="/images/banners-home.png" alt="" fill className={styles.calcResultImg} />
              <div className={styles.calcResultWash} />
            </div>
            <div className={styles.calcResultInner}>
              <p className={styles.calcResultLabel}>Estimated Annual Income</p>
              <strong className={styles.calcResultAmount}>{aed(annualIncome)}</strong>
              <p className={styles.calcResultSub}>Annual Rental Return · Dubai</p>
              <div className={styles.calcMeta}>
                <span>
                  <strong>{roiPct}%</strong>
                  <small>Expected Yield</small>
                </span>
                <span>
                  <strong>{aed(value)}</strong>
                  <small>Property Value</small>
                </span>
                <span>
                  <strong>0%</strong>
                  <small>Property Tax</small>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── TAX & COMPLIANCE ─── */
function TaxCompliance() {
  const [activeTab, setActiveTab] = useState('taxation');
  const tab = NRI_TAX_TABS.find((t) => t.id === activeTab) || NRI_TAX_TABS[0];

  return (
    <section className={styles.tax} aria-labelledby="tax-title">
      <div className={styles.wrap}>
        <div className={styles.taxLayout}>
          <div className={styles.taxCopy}>
            <p className={styles.eyebrow}>
              <span className={styles.eyebrowRule} aria-hidden="true" />
              LEGAL & TAX GUIDANCE
            </p>
            <h2 id="tax-title" className={styles.sectionTitle}>
              NRI Tax, Legal &<em> Compliance</em>
            </h2>
            <p className={styles.sectionLead}>
              Everything an NRI needs to know — from FEMA-compliant transactions to tax obligations in India and UAE.
            </p>
            <div className={styles.taxTabRow} role="tablist" aria-label="Tab navigation">
              {NRI_TAX_TABS.map((t) => (
                <button
                  key={t.id}
                  role="tab"
                  aria-selected={activeTab === t.id}
                  aria-controls={`tab-panel-${t.id}`}
                  className={`${styles.taxTab} ${activeTab === t.id ? styles.taxTabActive : ''}`}
                  onClick={() => setActiveTab(t.id)}
                >
                  <i className={t.icon} aria-hidden="true" />
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          <div
            id={`tab-panel-${tab.id}`}
            role="tabpanel"
            aria-label={tab.label}
            className={styles.taxCards}
          >
            {tab.items.map((item) => (
              <div key={item.title} className={styles.taxCard}>
                <span className={styles.taxCardIcon}>
                  <i className={item.icon} aria-hidden="true" />
                </span>
                <div className={styles.taxCardContent}>
                  <div className={styles.taxCardHeader}>
                    <h3 className={styles.taxCardTitle}>{item.title}</h3>
                    <span className={`${styles.taxBadge} ${styles[item.badgeColor]}`}>
                      {item.badge}
                    </span>
                  </div>
                  <p className={styles.taxCardDesc}>{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── FAQS ─── */
function Faqs() {
  const [openIdx, setOpenIdx] = useState(0);

  return (
    <section className={styles.faq} aria-labelledby="faq-title">
      <div className={styles.wrap}>
        <div className={styles.faqLayout}>
          <div className={styles.faqCopy}>
            <p className={styles.eyebrow}>
              <span className={styles.eyebrowRule} aria-hidden="true" />
              FREQUENTLY ASKED QUESTIONS
            </p>
            <h2 id="faq-title" className={styles.sectionTitle}>
              NRI <em>Property FAQs</em>
            </h2>
            <p className={styles.sectionLead}>
              Answers to the most common questions NRIs have before investing in Dubai real estate.
            </p>
            <div style={{ marginTop: 28 }}>
              <Link href="/contact-us" className={styles.btnGold}>
                Ask Our NRI Expert
                <i className="fas fa-arrow-right" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className={styles.faqList}>
            {NRI_FAQS.map((item, idx) => (
              <div key={idx} className={`${styles.faqItem} ${openIdx === idx ? styles.faqOpen : ''}`}>
                <button
                  className={`${styles.faqQ} ${openIdx === idx ? styles.faqOpen : ''}`}
                  aria-expanded={openIdx === idx}
                  onClick={() => setOpenIdx(openIdx === idx ? -1 : idx)}
                >
                  {item.q}
                  <i className="fas fa-plus" aria-hidden="true" />
                </button>
                <div className={styles.faqA} aria-hidden={openIdx !== idx}>
                  <p className={styles.faqAInner}>{item.a}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── TESTIMONIALS ─── */
function Testimonials() {
  return (
    <section className={styles.testimonials} aria-labelledby="testimonials-title">
      <div className={styles.wrap}>
        <header className={styles.testimonialsHead}>
          <p className={styles.pulseEyebrow}>NRI SUCCESS STORIES</p>
          <h2 id="testimonials-title" className={styles.testimonialsTitleWhite}>
            Real Overseas Buyers. <em>Real Returns.</em>
          </h2>
        </header>
        <ul className={styles.testimonialsGrid}>
          {NRI_TESTIMONIALS.map((t) => (
            <li key={t.id}>
              <article className={styles.testimonialCard}>
                <div className={styles.testimonialStars}>
                  {Array.from({ length: t.rating }, (_, i) => (
                    <i key={i} className="fas fa-star" aria-hidden="true" />
                  ))}
                </div>
                <p className={styles.testimonialText}>{t.text}</p>
                <div className={styles.testimonialFooter}>
                  <div className={styles.testimonialAvatar}>
                    <Image src={t.avatar} alt={t.name} fill style={{ objectFit: 'cover' }} />
                  </div>
                  <span>
                    <span className={styles.testimonialName}>{t.name}</span>
                    <span className={styles.testimonialLocation}>{t.location}</span>
                  </span>
                  <span className={styles.testimonialProp}>{t.property}</span>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ─── PRE-FOOTER CTA ─── */
function PreFooterCta() {
  const c = NRI_PRE_FOOTER;
  return (
    <section className={styles.preFooter} aria-labelledby="nri-cta-title">
      <div className={styles.preFooterBg} aria-hidden="true">
        <Image src={c.image} alt="" fill className={styles.preFooterImg} />
        <div className={styles.preFooterWash} />
      </div>
      <div className={`${styles.wrap} ${styles.preFooterInner}`}>
        <p className={styles.preFooterEyebrow}>
          <i className="fas fa-star" aria-hidden="true" />
          NRI DESK · ZERO PRESSURE CONSULTATION
        </p>
        <h2 id="nri-cta-title" className={styles.preFooterTitle}>
          {c.title}
        </h2>
        <p className={styles.preFooterSub}>{c.subtitle}</p>
        <div className={styles.preFooterBtns}>
          <Link href={c.primary.href} className={styles.btnGold}>
            {c.primary.label}
            <i className="fas fa-arrow-right" aria-hidden="true" />
          </Link>
          <Link href={c.secondary.href} className={styles.btnOutline}>
            {c.secondary.label}
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ─── ROOT ─── */
export default function NriHub() {
  return (
    <div className={styles.page}>
      <Hero />
      <MarketPulse />
      <Journey />
      <Corridors />
      <Calculator />
      <TaxCompliance />
      <Faqs />
      <Testimonials />
      <PreFooterCta />
    </div>
  );
}
