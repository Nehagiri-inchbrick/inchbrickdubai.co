"use client";
import React from 'react';
import Link from 'next/link';
import styles from '../../../styles/WhyDubaiShowcase.module.css';

const promises = [
    {
        title: "Verified\nProperties",
        desc: "Every listing is RERA-checked and personally verified.",
        icon: "shield",
        watermark: "building",
    },
    {
        title: "Best Price\nGuarantee",
        desc: "Transparent pricing direct from Dubai's top developers.",
        icon: "tag",
        watermark: "prism",
    },
    {
        title: "Mortgage\nAssistance",
        desc: "UAE bank tie-ups, fast pre-approvals and full documentation.",
        icon: "bank",
        watermark: "skyline",
    },
    {
        title: "Legal Support",
        desc: "End-to-end SPA review and DLD registration assistance.",
        icon: "legal",
        watermark: "contract",
    },
    {
        title: "Guided Site Visits",
        desc: "Free visits with local experts before you decide.",
        icon: "pin",
        watermark: "palms",
    },
    {
        title: "Overseas Buyer Desk",
        desc: "Virtual tours, power-of-attorney and remote buying made easy.",
        icon: "desk",
        watermark: "plane",
    },
];

const dubaiPerks = [
    { label: "Golden Visa",        icon: "burj",   link: "/blogs/how-to-get-dubai-golden-visa-2" },
    { label: "100% Tax Free",      icon: "tax",    link: "/blogs/100-tax-free-income-in-dubai" },
    { label: "Freehold Ownership", icon: "home",   link: "/blogs/what-is-a-freehold-property-in-dubai" },
    { label: "Safest City",        icon: "safe",   link: "/blogs/which-is-the-safest-city-in-the-world-dubai-as-per-reports" },
    { label: "High Appreciation",  icon: "growth", link: "/blogs/dubai-real-estate" },
];

const renderCardIcon = (type) => {
    switch (type) {
        case "shield":
            return (
                <svg viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M14 3.5L5.5 7.2v6.6c0 5.6 3.6 10.4 8.5 11.7 4.9-1.3 8.5-6.1 8.5-11.7V7.2L14 3.5Z" />
                    <path d="M10.5 14.2l2.4 2.4 4.8-4.8" />
                </svg>
            );
        case "tag":
            return (
                <svg viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M14.8 4.5H22a1.5 1.5 0 0 1 1.5 1.5v7.2a1.5 1.5 0 0 1-.44 1.06l-8.6 8.6a1.5 1.5 0 0 1-2.12 0l-7.2-7.2a1.5 1.5 0 0 1 0-2.12l8.6-8.6A1.5 1.5 0 0 1 14.8 4.5Z" />
                    <circle cx="19" cy="9" r="1.2" fill="currentColor" />
                    <path d="M11.5 13.5h4M11.5 16h3M12 13.5l2.5 4.5" />
                </svg>
            );
        case "bank":
            return (
                <svg viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M4.5 11L14 5l9.5 6H4.5Z" />
                    <path d="M7.5 11v8.5M11.8 11v8.5M16.2 11v8.5M20.5 11v8.5" />
                    <path d="M5.5 19.5h17M4 22.5h20" />
                </svg>
            );
        case "legal":
            return (
                <svg viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M7 4.5h9.5L21 9v13.5a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1v-17a1 1 0 0 1 1-1Z" />
                    <path d="M16 4.5V9h4.5" />
                    <path d="M9.5 12h6M9.5 15.5h4.5M9.5 19h3" />
                    <path d="M19.5 15.5l-3 1.3v2.5c0 2 1.3 3.6 3 4.2 1.7-.6 3-2.2 3-4.2v-2.5l-3-1.3Z" fill="#f7f4ec" />
                    <path d="M18.3 19.2l.9.9 1.8-1.8" />
                </svg>
            );
        case "pin":
            return (
                <svg viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M14 24s-7-6.2-7-12a7 7 0 1 1 14 0c0 5.8-7 12-7 12Z" />
                    <circle cx="14" cy="12" r="2.8" />
                </svg>
            );
        case "desk":
        default:
            return (
                <svg viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="14" cy="9.5" r="3" />
                    <circle cx="8" cy="11.5" r="2.2" />
                    <circle cx="20" cy="11.5" r="2.2" />
                    <path d="M8.5 21v-1.5a5.5 5.5 0 0 1 11 0V21" />
                    <path d="M4.5 21v-1a3.8 3.8 0 0 1 4-3.6" />
                    <path d="M23.5 21v-1a3.8 3.8 0 0 0-4-3.6" />
                </svg>
            );
    }
};

const renderWatermark = (type) => {
    switch (type) {
        case "building":
            return (
                <svg className={styles.watermarkSvg} viewBox="0 0 120 90" fill="none">
                    <path d="M45 90L75 18L112 38V90H45Z" fill="#1b2430" fillOpacity="0.06" />
                    <path d="M45 90L75 18M75 18L112 38M75 18V90M55 90L75 40L105 56M63 90L75 60L98 72" stroke="#1b2430" strokeOpacity="0.12" strokeWidth="1" />
                </svg>
            );
        case "prism":
            return (
                <svg className={styles.watermarkSvg} viewBox="0 0 120 90" fill="none">
                    <path d="M65 85L48 45L88 25L108 65L65 85Z" fill="#1b2430" fillOpacity="0.05" />
                    <path d="M78 88L95 30L118 52L78 88Z" stroke="#1b2430" strokeOpacity="0.12" strokeWidth="1" />
                </svg>
            );
        case "skyline":
            return (
                <svg className={styles.watermarkSvg} viewBox="0 0 120 90" fill="none">
                    <path d="M25 90V68H38V90M42 90V52H56V90M62 90V60H74V90M80 90V38L88 26V90M94 90V14L97 4L100 14V90M105 90V48H116V90" stroke="#1b2430" strokeOpacity="0.13" strokeWidth="1.1" />
                </svg>
            );
        case "contract":
            return (
                <svg className={styles.watermarkSvg} viewBox="0 0 120 90" fill="none">
                    <rect x="42" y="28" width="52" height="58" rx="3" transform="rotate(-12 42 28)" stroke="#1b2430" strokeOpacity="0.12" strokeWidth="1.1" />
                    <path d="M52 42L84 35M55 52L86 45M58 62L78 57" stroke="#1b2430" strokeOpacity="0.12" strokeWidth="1.1" />
                    <path d="M76 74L104 38L109 42L81 78L74 80L76 74Z" fill="#1b2430" fillOpacity="0.1" />
                </svg>
            );
        case "palms":
            return (
                <svg className={styles.watermarkSvg} viewBox="0 0 120 90" fill="none">
                    <path d="M52 90Q54 68 50 54M50 54Q38 48 32 54M50 54Q40 40 34 42M50 54Q60 40 66 44M50 54Q62 48 68 55" stroke="#1b2430" strokeOpacity="0.12" strokeWidth="1.4" strokeLinecap="round" />
                    <path d="M86 90Q88 58 82 36M82 36Q66 28 58 36M82 36Q70 18 60 22M82 36Q96 18 106 24M82 36Q98 28 108 38" stroke="#1b2430" strokeOpacity="0.14" strokeWidth="1.6" strokeLinecap="round" />
                </svg>
            );
        case "plane":
        default:
            return (
                <svg className={styles.watermarkSvg} viewBox="0 0 120 90" fill="none">
                    <path d="M22 46L58 38L44 22L50 20L72 35L96 29C101 28 105 30 103 33L80 42L68 62L62 63L67 45L42 50L34 58L30 57L34 48L22 46Z" fill="#1b2430" fillOpacity="0.12" />
                </svg>
            );
    }
};

const renderPerkIcon = (type) => {
    switch (type) {
        case "burj":
            return (
                <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M10 2v16M7 18h6M8 18v-5h4v5M8.8 13V8.5h2.4V13M9.4 8.5V5h1.2v3.5" />
                </svg>
            );
        case "tax":
            return (
                <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="15" y1="5" x2="5" y2="15" />
                    <circle cx="6.5" cy="6.5" r="2" />
                    <circle cx="13.5" cy="13.5" r="2" />
                </svg>
            );
        case "home":
            return (
                <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M3 9.5L10 3.5l7 6" />
                    <path d="M5 8v8.5h10V8" />
                    <path d="M8.5 16.5v-4h3v4" />
                </svg>
            );
        case "safe":
            return (
                <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M10 2.5L4 5.2v4.8c0 4.1 2.6 7.6 6 8.5 3.4-.9 6-4.4 6-8.5V5.2L10 2.5Z" />
                    <path d="M7.5 10.2l1.8 1.8 3.4-3.4" />
                </svg>
            );
        case "growth":
        default:
            return (
                <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M4 16v-3M8 16v-5M12 16v-7M16 16V7" />
                    <path d="M4 10l4-3 3 1.5 5-4.5" />
                    <path d="M13 4h3v3" />
                </svg>
            );
    }
};

const WhyDubaiShowcase = () => (
    <section className={styles.section}>
        {/* Top-Right Illuminated Dubai Night Skyline Backdrop */}
        <div className={styles.skylineBackdrop} aria-hidden="true" />
        <div className={styles.skylineFade} aria-hidden="true" />

        <div className={styles.wrap}>
            {/* ── Header Row ── */}
            <div className={styles.topBar}>
                <div className={styles.titleBlock}>
                    <span className={styles.eyebrow}>WHY INCHBRICK</span>
                    <h2 className={styles.title}>
                        Building Trust. <em>Delivering Results.</em>
                    </h2>
                    <p className={styles.intro}>
                        Your dream property in Dubai, backed by expert guidance, verified listings
                        <br />
                        and end-to-end support — every step of the way.
                    </p>
                </div>

                <Link href="#" data-bs-toggle="modal" data-bs-target="#triggerFrm" className={styles.cta}>
                    <span>Speak with an advisor</span>
                    <i className="fas fa-arrow-right" aria-hidden="true" />
                </Link>
            </div>

            {/* ── 6 Cream Feature Cards Grid ── */}
            <div className={styles.cardsGrid}>
                {promises.map((item) => (
                    <div className={styles.card} key={item.title}>
                        <div className={styles.cardIcon}>
                            {renderCardIcon(item.icon)}
                        </div>

                        <h3 className={styles.cardTitle}>{item.title}</h3>
                        <p className={styles.cardDesc}>{item.desc}</p>

                        <span className={styles.cardRule} aria-hidden="true" />
                        {renderWatermark(item.watermark)}
                    </div>
                ))}
            </div>

            {/* ── Bottom WHY DUBAI Perk Bar ── */}
            <div className={styles.perkBar}>
                <span className={styles.perkLineLeft} aria-hidden="true" />
                <span className={styles.perkLabel}>WHY DUBAI</span>

                <div className={styles.perks}>
                    {dubaiPerks.map((p) => (
                        <Link href={p.link} key={p.label} className={styles.perk}>
                            <span className={styles.perkIcon} aria-hidden="true">
                                {renderPerkIcon(p.icon)}
                            </span>
                            <span>{p.label}</span>
                        </Link>
                    ))}
                </div>

                <span className={styles.perkLineRight} aria-hidden="true" />
            </div>
        </div>
    </section>
);

export default WhyDubaiShowcase;
