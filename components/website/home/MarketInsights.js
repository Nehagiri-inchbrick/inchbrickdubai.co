import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import styles from '../../../styles/MarketInsights.module.css';

const areas = [
    {
        name: 'Dubai Marina',
        short: 'Marina',
        value: 11,
        heightPct: 58,
        from: 'rgba(188, 219, 202, 0.88)',
        to: 'rgba(79, 145, 117, 0.96)',
        nodeColor: '#8abca3',
        icon: 'yacht',
        bgPos: '15% center',
    },
    {
        name: 'Business Bay',
        short: 'Business\nBay',
        value: 13,
        heightPct: 68,
        from: 'rgba(255, 221, 128, 0.88)',
        to: 'rgba(182, 129, 35, 0.96)',
        nodeColor: '#f3c65f',
        icon: 'palm',
        bgPos: '35% center',
    },
    {
        name: 'Downtown Dubai',
        short: 'Downtown',
        value: 14,
        heightPct: 77,
        from: 'rgba(255, 154, 126, 0.88)',
        to: 'rgba(197, 85, 68, 0.96)',
        nodeColor: '#f3986c',
        icon: 'city',
        bgPos: '52% center',
    },
    {
        name: 'Palm Jumeirah',
        short: 'Palm',
        value: 16,
        heightPct: 92,
        from: 'rgba(69, 128, 194, 0.86)',
        to: 'rgba(26, 79, 139, 0.96)',
        nodeColor: '#1d4f82',
        featured: true,
        icon: 'tower',
        bgPos: '50% center',
    },
    {
        name: 'Dubai Hills Estate',
        short: 'Dubai Hills',
        value: 12,
        heightPct: 65,
        from: 'rgba(213, 156, 244, 0.86)',
        to: 'rgba(104, 67, 148, 0.96)',
        nodeColor: '#b785e0',
        icon: 'estate',
        bgPos: '78% center',
    },
];

const renderBarIcon = (type) => {
    switch (type) {
        case 'yacht':
            return (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M3 17h18l-2 3H5l-2-3Z" />
                    <path d="M6 17l3-7h7l2 7" />
                    <path d="M11 10V6l4 2-4 2" />
                </svg>
            );
        case 'palm':
            return (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 20v-9" />
                    <path d="M12 11c-2.5-3-6.5-3-8-1 2.5 0 4.5 1 8 1Z" />
                    <path d="M12 11c2.5-3 6.5-3 8-1-2.5 0-4.5 1-8 1Z" />
                    <path d="M12 11c-1.5-4-4.5-6-7-5 2 1.5 3.5 3 7 5Z" />
                    <path d="M12 11c1.5-4 4.5-6 7-5-2 1.5-3.5 3-7 5Z" />
                    <path d="M8 20h8" />
                </svg>
            );
        case 'city':
            return (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M4 20V10h4v10" />
                    <path d="M10 20V5l4-2v17" />
                    <path d="M16 20v-8h4v8" />
                    <path d="M2 20h20" />
                </svg>
            );
        case 'tower':
            return (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="7" y="4" width="10" height="16" rx="1" />
                    <path d="M10 8h4M10 11h4M10 14h4M12 17v3" />
                </svg>
            );
        case 'estate':
        default:
            return (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 20v-8" />
                    <path d="M12 12c-2-2.8-5.5-2.8-7-1 2 0 4 .8 7 1Z" />
                    <path d="M12 12c2-2.8 5.5-2.8 7-1-2 0-4 .8-7 1Z" />
                    <path d="M12 12c-1-3.5-3.5-5.2-6-4.5 1.8 1.2 3 2.5 6 4.5Z" />
                    <path d="M12 12c1-3.5 3.5-5.2 6-4.5-1.8 1.2-3 2.5-6 4.5Z" />
                    <path d="M7 20h10" />
                </svg>
            );
    }
};

const MarketInsights = () => {
    const ref = useRef(null);
    const [shown, setShown] = useState(false);
    const [hover, setHover] = useState(null);

    useEffect(() => {
        const node = ref.current;
        if (!node) return undefined;
        if (typeof IntersectionObserver === 'undefined') {
            setShown(true);
            return undefined;
        }
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setShown(true);
                    observer.disconnect();
                }
            },
            { threshold: 0.25 }
        );
        observer.observe(node);
        return () => observer.disconnect();
    }, []);

    // Build smooth cubic bezier SVG path connecting the tops of the 5 bars
    const pts = areas.map((a, i) => ({
        x: (i + 0.5) * (100 / areas.length),
        y: 100 - a.heightPct,
    }));

    const curvePath = pts.reduce((acc, pt, i, arr) => {
        if (i === 0) return `M ${pt.x} ${pt.y}`;
        const prev = arr[i - 1];
        const cx1 = prev.x + (pt.x - prev.x) * 0.45;
        const cy1 = prev.y;
        const cx2 = prev.x + (pt.x - prev.x) * 0.55;
        const cy2 = pt.y;
        return `${acc} C ${cx1} ${cy1}, ${cx2} ${cy2}, ${pt.x} ${pt.y}`;
    }, '');

    return (
        <section ref={ref} className={`${styles.section} ${shown ? styles.shown : ''}`} aria-labelledby="market-insights-title">
            {/* Full-bleed background skyline image + left gradient wash */}
            <div className={styles.bgMedia} aria-hidden="true">
                <Image
                    className={styles.skyline}
                    src="/images/market-skyline.jpg"
                    alt=""
                    fill
                    sizes="100vw"
                    priority={false}
                />
                <span className={styles.wash} />
            </div>

            {/* Top-right Dubai script watermark over the sky */}
            <div className={styles.dubaiWatermark} aria-hidden="true">
                <span className={styles.dubaiScript}>
                    Dubai
                    <svg className={styles.dubaiSwoosh} viewBox="0 0 120 16" fill="none">
                        <path d="M2 13C34 5 78 2 118 4" stroke="#b68a3a" strokeWidth="2.2" strokeLinecap="round" />
                    </svg>
                </span>
                <span className={styles.dubaiTagline}>
                    GROWTH TODAY.
                    <br />
                    VALUE TOMORROW.
                </span>
            </div>

            <div className={styles.wrap}>
                <div className={styles.layout}>
                    {/* ── Left Column: Editorial Copy + 3 Highlights + Gold Pill Button ── */}
                    <div className={styles.copy}>
                        <p className={styles.eyebrow}>
                            <span className={styles.rule} aria-hidden="true" />
                            MARKET INSIGHTS
                        </p>

                        <h2 className={styles.title} id="market-insights-title">
                            Top Areas.
                            <em>Stronger Returns.</em>
                        </h2>

                        <p className={styles.text}>
                            See where Dubai is growing fastest and which neighbourhoods are rewarding
                            early buyers, so every decision starts with real direction.
                        </p>

                        {/* 3 Feature Highlights */}
                        <div className={styles.highlights}>
                            <div className={styles.highlightItem}>
                                <span className={`${styles.highlightIcon} ${styles.iconGreen}`} aria-hidden="true">
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                                        <path d="M4 19h16" />
                                        <path d="M6 16v-4M10 16v-6M14 16v-8M18 16V7" />
                                        <path d="M5 10l5-4 4 2 5-4" />
                                        <path d="M16 4h3v3" />
                                    </svg>
                                </span>
                                <h3 className={styles.highlightTitle}>
                                    HIGHER
                                    <br />
                                    CAPITAL GROWTH
                                </h3>
                                <p className={styles.highlightDesc}>
                                    Leading areas with strong appreciation.
                                </p>
                            </div>

                            <div className={styles.highlightItem}>
                                <span className={`${styles.highlightIcon} ${styles.iconBlue}`} aria-hidden="true">
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                                        <path d="M12 21s-6-5.2-6-10a6 6 0 1 1 12 0c0 4.8-6 10-6 10Z" />
                                        <circle cx="12" cy="11" r="2.2" />
                                    </svg>
                                </span>
                                <h3 className={styles.highlightTitle}>
                                    PRIME
                                    <br />
                                    LOCATIONS
                                </h3>
                                <p className={styles.highlightDesc}>
                                    Well-connected &amp; future ready.
                                </p>
                            </div>

                            <div className={styles.highlightItem}>
                                <span className={`${styles.highlightIcon} ${styles.iconPurple}`} aria-hidden="true">
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                                        <circle cx="9" cy="8" r="2.5" />
                                        <circle cx="15.5" cy="9" r="2" />
                                        <path d="M4.5 18c0-2.5 2-4.2 4.5-4.2s4.5 1.7 4.5 4.2" />
                                        <path d="M14 18c.2-1.8 1.5-3.2 3.3-3.2 1.7 0 3.2 1.3 3.2 3.2" />
                                    </svg>
                                </span>
                                <h3 className={styles.highlightTitle}>
                                    STRONG
                                    <br />
                                    DEMAND
                                </h3>
                                <p className={styles.highlightDesc}>
                                    Growing communities and lifestyle appeal.
                                </p>
                            </div>
                        </div>

                        <Link href="/dubai-property-market" className={styles.cta}>
                            VIEW MARKET INSIGHTS
                            <span className={styles.ctaArrow} aria-hidden="true">&rarr;</span>
                        </Link>
                    </div>

                    {/* ── Center/Right Column: White Rounded Chart Card ── */}
                    <figure className={styles.chartCard} aria-label="Annual price growth in Dubai's top performing communities">
                        <div className={styles.chartHeader}>
                            <div className={styles.chartHeaderLeft}>
                                <span className={styles.chartEyebrow}>
                                    <span className={styles.chartRule} aria-hidden="true" />
                                    ANNUAL PRICE GROWTH
                                </span>
                                <figcaption className={styles.chartHeading}>
                                    Dubai&apos;s Top Performing
                                    <br />
                                    Communities
                                </figcaption>
                            </div>

                            {/* Average Growth Pill */}
                            <div className={styles.avgBadge}>
                                <span className={styles.avgIcon} aria-hidden="true">
                                    <svg viewBox="0 0 20 20" fill="none">
                                        <path d="M6 14L14 6M14 6H8M14 6V12" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                </span>
                                <div className={styles.avgText}>
                                    <span className={styles.avgLabel}>Average Growth</span>
                                    <span className={styles.avgValue}>
                                        <strong>+12%</strong> <em>(Top Areas)</em>
                                    </span>
                                </div>
                            </div>
                        </div>

                        {/* Plot Area */}
                        <div className={styles.plot}>
                            <svg className={styles.trendSvg} viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                                <path
                                    d={curvePath}
                                    fill="none"
                                    stroke="#e2c07d"
                                    strokeWidth="1.6"
                                    strokeLinecap="round"
                                    vectorEffect="non-scaling-stroke"
                                />
                            </svg>

                            <div className={styles.bars}>
                                {areas.map((area, i) => (
                                    <div
                                        className={`${styles.col} ${hover === i ? styles.hot : ''} ${area.featured ? styles.featuredCol : ''}`}
                                        key={area.name}
                                        style={{ '--i': i }}
                                        onMouseEnter={() => setHover(i)}
                                        onMouseLeave={() => setHover(null)}
                                    >
                                        <div
                                            className={styles.barWrap}
                                            style={{ height: `${area.heightPct}%` }}
                                        >
                                            <span className={styles.value}>+{area.value}%</span>
                                            <span
                                                className={styles.node}
                                                style={{ background: area.nodeColor }}
                                                aria-hidden="true"
                                            />
                                            <div
                                                className={styles.bar}
                                                style={{
                                                    '--bar-from': area.from,
                                                    '--bar-to': area.to,
                                                    '--bg-pos': area.bgPos,
                                                }}
                                            >
                                                <span className={styles.barPhoto} aria-hidden="true" />
                                                <span className={styles.barTint} aria-hidden="true" />
                                                <span className={styles.barIconCircle} aria-hidden="true">
                                                    {renderBarIcon(area.icon)}
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Area Labels Under Bars */}
                        <div className={styles.labels}>
                            {areas.map((area) => (
                                <span key={area.name} className={styles.labelItem} title={area.name}>
                                    {area.short}
                                </span>
                            ))}
                        </div>

                        {/* Bottom 3-Metric Summary Strip */}
                        <div className={styles.cardFooter}>
                            <div className={styles.footerMetric}>
                                <span className={styles.footerIcon} aria-hidden="true">
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                                        <path d="M4 20V8l6-3v15" />
                                        <path d="M10 20V11l6-2v11" />
                                        <path d="M16 20v-6h4v6" />
                                        <path d="M2 20h20" />
                                    </svg>
                                </span>
                                <div className={styles.footerText}>
                                    <strong className={styles.footerTitleGold}>5</strong>
                                    <span className={styles.footerSub}>Top Communities</span>
                                </div>
                            </div>

                            <div className={styles.footerMetric}>
                                <span className={styles.footerIcon} aria-hidden="true">
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                                        <path d="M3 18h18" />
                                        <path d="M5 14l4-4 4 3 6-6" />
                                        <path d="M15 7h4v4" />
                                    </svg>
                                </span>
                                <div className={styles.footerText}>
                                    <strong className={styles.footerTitleGold}>+11% to +16%</strong>
                                    <span className={styles.footerSub}>Annual Price Growth</span>
                                </div>
                            </div>

                            <div className={styles.footerMetric}>
                                <span className={styles.footerIcon} aria-hidden="true">
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                                        <path d="M12 21s-6-5.2-6-10a6 6 0 1 1 12 0c0 4.8-6 10-6 10Z" />
                                        <circle cx="12" cy="11" r="2.2" />
                                    </svg>
                                </span>
                                <div className={styles.footerText}>
                                    <strong className={styles.footerTitleDark}>Dubai</strong>
                                    <span className={styles.footerSub}>A Global Investment Hub</span>
                                </div>
                            </div>
                        </div>
                    </figure>
                </div>
            </div>
        </section>
    );
};

export default MarketInsights;
