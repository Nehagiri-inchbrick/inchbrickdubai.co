"use client";
import React, { useState, useEffect, useMemo, useCallback } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { imageKitLoader } from '@/helper/Helper';
import styles from '../../../styles/FeaturedProjectsSlider.module.css';

const hdArchitecturalImages = [
    '/images/hero-residence-day.jpg',
    'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=2400&q=90',
    'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=2400&q=90',
    'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=2400&q=90',
];

const curatedFallbacks = [
    {
        id: 'fp-1',
        title: 'Bayz Apartments',
        location: 'Business Bay, Dubai',
        category: 'OFF-PLAN',
        price: 'AED 765,000',
        config: '1, 2 & 3 BR',
        configSub: 'Luxury Residences',
        image: hdArchitecturalImages[0],
        href: '/off-plan-properties-in-dubai',
        remote: false,
    },
    {
        id: 'fp-2',
        title: 'Address Residences The Bay',
        location: 'Emaar Beachfront, Dubai',
        category: 'OFF-PLAN',
        price: 'AED 3,400,000',
        config: '1, 2 & 3 BR',
        configSub: 'Branded Apartments',
        image: hdArchitecturalImages[1],
        href: '/off-plan-properties-in-dubai',
        remote: false,
    },
    {
        id: 'fp-3',
        title: 'Palm Jebel Ali Villas',
        location: 'Palm Jebel Ali, Dubai',
        category: 'FEATURED',
        price: 'AED 18,500,000',
        config: '5, 6 & 7 BR',
        configSub: 'Waterfront Villas',
        image: hdArchitecturalImages[2],
        href: '/buy-property-in-dubai',
        remote: false,
    },
    {
        id: 'fp-4',
        title: 'Sobha Hartland II Estates',
        location: 'MBR City, Dubai',
        category: 'READY TO MOVE',
        price: 'AED 4,600,000',
        config: '4 & 5 BR',
        configSub: 'Lagoon Villas',
        image: hdArchitecturalImages[3],
        href: '/buy-property-in-dubai',
        remote: false,
    },
];

const normalizeProject = (item, categoryLabel, idx) => {
    if (!item || !item.title) return null;
    const priceNum = Number(item.minAmount || item.startingPrice) || null;
    const formattedPrice = priceNum
        ? `AED ${priceNum.toLocaleString('en-US')}`
        : 'AED 765,000';

    return {
        id: `${categoryLabel}-${item.slug || idx}`,
        title: item.title,
        location: item.city || item.Location?.title || 'Dubai, UAE',
        category: categoryLabel.toUpperCase(),
        price: formattedPrice,
        config: '1, 2 & 3 BR',
        configSub: item.PCategory?.title || 'Luxury Residences',
        image: hdArchitecturalImages[idx % hdArchitecturalImages.length],
        href: item.slug ? `/properties/${item.slug}` : '/buy-property-in-dubai',
        remote: false,
    };
};

const FeaturedProjectsSlider = ({ featured = [], offplan = [], readyProperty = [], trending = [] }) => {
    const [activeIndex, setActiveIndex] = useState(0);
    const [direction, setDirection] = useState('next');
    const [paused, setPaused] = useState(false);

    const projects = useMemo(() => {
        const rawList = [
            ...(Array.isArray(offplan) ? offplan.slice(0, 2).map((item) => ({ item, cat: 'Off-Plan' })) : []),
            ...(Array.isArray(featured) ? featured.slice(0, 2).map((item) => ({ item, cat: 'Featured' })) : []),
            ...(Array.isArray(readyProperty) ? readyProperty.slice(0, 1).map((item) => ({ item, cat: 'Ready to Move' })) : []),
        ];

        const list = rawList
            .map(({ item, cat }, idx) => normalizeProject(item, cat, idx))
            .filter(Boolean);

        if (list.length === 0 && Array.isArray(trending) && trending.length > 0) {
            return trending
                .slice(0, 4)
                .map((i, idx) => normalizeProject(i, 'Off-Plan', idx))
                .filter(Boolean);
        }

        return list.length >= 3 ? list.slice(0, 4) : curatedFallbacks;
    }, [featured, offplan, readyProperty, trending]);

    const goToSlide = useCallback(
        (nextIdx, dir = 'next') => {
            setDirection(dir);
            setActiveIndex((nextIdx + projects.length) % projects.length);
        },
        [projects.length]
    );

    const handlePrev = useCallback(() => {
        goToSlide(activeIndex - 1, 'prev');
    }, [activeIndex, goToSlide]);

    const handleNext = useCallback(() => {
        goToSlide(activeIndex + 1, 'next');
    }, [activeIndex, goToSlide]);

    useEffect(() => {
        if (paused || projects.length < 2) return undefined;
        const timer = setInterval(() => {
            handleNext();
        }, 5500);
        return () => clearInterval(timer);
    }, [paused, projects.length, handleNext]);

    const current = projects[activeIndex] || projects[0];

    if (!current) return null;

    return (
        <section
            className={styles.section}
            aria-labelledby="featured-projects-heading"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
        >
            {/* ── Full-Height 100vh Slider Stage with Integrated Curved Top Header ── */}
            <div className={styles.sliderStage}>
                {/* Curved Cream Header Band Overlapping the Top of the Full-Height Photo */}
                <div className={styles.headerOverlay}>
                    <svg
                        className={styles.headerShapeSvg}
                        viewBox="0 0 1440 220"
                        preserveAspectRatio="none"
                        aria-hidden="true"
                    >
                        <path
                            d="M0,0 L1440,0 L1440,186 C1060,188 370,214 148,215 C84,216 44,162 0,152 Z"
                            fill="#f8f6f0"
                        />
                    </svg>

                    <div className={styles.wrap}>
                        <div className={styles.header}>
                            <div className={styles.headerLeft}>
                                <span className={styles.eyebrow}>SPOTLIGHT COLLECTION</span>
                                <h2 className={styles.title} id="featured-projects-heading">
                                    Signature <em>Residences.</em>
                                </h2>
                                <p className={styles.subTitle}>
                                    Architectural icons crafted for elevated living and lasting value.
                                </p>
                            </div>

                            <Link href="/buy-property-in-dubai" className={styles.viewAllLink}>
                                <span>Explore all residences</span>
                                <i className="fas fa-arrow-right" aria-hidden="true" />
                            </Link>
                        </div>
                    </div>
                </div>

                {/* Layered Full-Bleed Slides */}
                <div className={styles.slidesContainer}>
                    {projects.map((item, idx) => {
                        const isActive = idx === activeIndex;
                        return (
                            <div
                                key={item.id}
                                className={`${styles.slide} ${isActive ? styles.slideActive : ''} ${
                                    direction === 'prev' ? styles.fromLeft : styles.fromRight
                                }`}
                                aria-hidden={!isActive}
                            >
                                <Image
                                    {...(item.remote ? { loader: imageKitLoader } : {})}
                                    src={item.image}
                                    alt={item.title}
                                    fill
                                    priority={idx === 0}
                                    quality={95}
                                    unoptimized
                                    sizes="100vw"
                                    className={styles.slideImage}
                                />
                                <span className={styles.cinematicShade} aria-hidden="true" />
                            </div>
                        );
                    })}
                </div>

                {/* Left & Right Circular Edge Arrow Buttons */}
                <button
                    type="button"
                    className={`${styles.edgeArrow} ${styles.edgeArrowLeft}`}
                    onClick={handlePrev}
                    aria-label="Previous project"
                >
                    <i className="fas fa-arrow-left" aria-hidden="true" />
                </button>
                <button
                    type="button"
                    className={`${styles.edgeArrow} ${styles.edgeArrowRight}`}
                    onClick={handleNext}
                    aria-label="Next project"
                >
                    <i className="fas fa-arrow-right" aria-hidden="true" />
                </button>

                {/* Main Overlay Content (Aligned with page gutter) */}
                <div className={styles.overlayWrap}>
                    <div className={styles.overlayInner}>
                        {/* Left Editorial Overlay + Dark Glass Pricing Bar */}
                        <div className={styles.leftContent} key={current.id}>
                            <span className={styles.categoryBadge}>{current.category}</span>

                            <h3 className={styles.projectTitle}>{current.title}</h3>

                            <p className={styles.projectLocation}>
                                <svg
                                    width="14"
                                    height="16"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="1.9"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    aria-hidden="true"
                                >
                                    <path d="M12 21s-6-5.2-6-10a6 6 0 1 1 12 0c0 4.8-6 10-6 10Z" />
                                    <circle cx="12" cy="11" r="2.3" />
                                </svg>
                                {current.location}
                            </p>

                            <p className={styles.projectTagline}>
                                MODERN LIVING <span>|</span> PRIME LOCATION <span>|</span> LUXURY RESIDENCES
                            </p>

                            {/* Dark Frosted Glass Info Pill */}
                            <div className={styles.glassInfoBar}>
                                {/* Price Metric */}
                                <div className={styles.metricBlock}>
                                    <span className={styles.metricIconCoins} aria-hidden="true">
                                        <svg viewBox="0 0 32 32" fill="none">
                                            <ellipse cx="13" cy="11" rx="8" ry="4" fill="#e5c583" />
                                            <path d="M5 11v5c0 2.2 3.6 4 8 4s8-1.8 8-4v-5c0 2.2-3.6 4-8 4s-8-1.8-8-4Z" fill="#c79e54" />
                                            <ellipse cx="20" cy="17" rx="7" ry="3.5" fill="#f0d79e" />
                                            <path d="M13 17v5c0 1.9 3.1 3.5 7 3.5s7-1.6 7-3.5v-5c0 1.9-3.1 3.5-7 3.5s-7-1.6-7-3.5Z" fill="#b3883e" />
                                        </svg>
                                    </span>
                                    <div className={styles.metricText}>
                                        <strong className={styles.metricMain}>{current.price}</strong>
                                        <span className={styles.metricSub}>Onwards</span>
                                    </div>
                                </div>

                                <span className={styles.metricDivider} aria-hidden="true" />

                                {/* Bedroom Configuration Metric */}
                                <div className={styles.metricBlock}>
                                    <span className={styles.metricIconBed} aria-hidden="true">
                                        <svg viewBox="0 0 28 24" fill="none" stroke="#d9b675" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                                            <path d="M3 18v-5a2 2 0 0 1 2-2h18a2 2 0 0 1 2 2v5" />
                                            <path d="M5 11V7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v4" />
                                            <path d="M8 11V8h4v3M16 11V8h4v3" />
                                            <path d="M2 18h24M4 18v3M24 18v3" />
                                        </svg>
                                    </span>
                                    <div className={styles.metricText}>
                                        <strong className={styles.metricMain}>{current.config}</strong>
                                        <span className={styles.metricSub}>{current.configSub}</span>
                                    </div>
                                </div>

                                {/* View Details Button */}
                                <Link href={current.href} className={styles.viewDetailsBtn}>
                                    <span className={styles.viewDetailsCircle}>
                                        <svg width="13" height="13" viewBox="0 0 16 16" fill="none">
                                            <path
                                                d="M4.5 11.5L11.5 4.5M11.5 4.5H5.5M11.5 4.5V10.5"
                                                stroke="currentColor"
                                                strokeWidth="1.7"
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                            />
                                        </svg>
                                    </span>
                                    <span className={styles.viewDetailsLabel}>
                                        View
                                        <br />
                                        Details
                                    </span>
                                </Link>
                            </div>
                        </div>

                        {/* Bottom Bar: Left Dash Indicators + Right Floating Video Preview Card */}
                        <div className={styles.bottomRow}>
                            <div className={styles.dotsRow} role="tablist" aria-label="Featured project slides">
                                {projects.map((proj, idx) => {
                                    const isCurrent = idx === activeIndex;
                                    return (
                                        <button
                                            key={proj.id}
                                            type="button"
                                            role="tab"
                                            aria-selected={isCurrent}
                                            aria-label={`Slide ${idx + 1}: ${proj.title}`}
                                            className={`${styles.dotBtn} ${isCurrent ? styles.dotBtnActive : ''}`}
                                            onClick={() => goToSlide(idx, idx > activeIndex ? 'next' : 'prev')}
                                        />
                                    );
                                })}
                            </div>

                            {/* Bottom-Right Floating Glass Video Card */}
                            <Link href={current.href} className={styles.videoPreviewCard}>
                                <div className={styles.videoThumb}>
                                    <Image
                                        {...(current.remote ? { loader: imageKitLoader } : {})}
                                        src={current.image}
                                        alt={current.title}
                                        fill
                                        unoptimized
                                        sizes="160px"
                                    />
                                </div>

                                <div className={styles.videoCardInfo}>
                                    <span className={styles.videoCardLoc}>
                                        <svg width="10" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                            <path d="M12 21s-6-5.2-6-10a6 6 0 1 1 12 0c0 4.8-6 10-6 10Z" />
                                            <circle cx="12" cy="11" r="2.2" />
                                        </svg>
                                        {current.location}
                                    </span>
                                    <strong className={styles.videoCardTitle}>{current.title}</strong>
                                    <span className={styles.videoCardSub}>Luxury Redefined</span>
                                </div>

                                <div className={styles.watchVideoWrap}>
                                    <span className={styles.watchPlayCircle} aria-hidden="true">
                                        <svg width="10" height="12" viewBox="0 0 12 14" fill="none">
                                            <path d="M2 1.8L10.2 7L2 12.2V1.8Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
                                        </svg>
                                    </span>
                                    <span className={styles.watchLabel}>Watch Video</span>
                                </div>
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default FeaturedProjectsSlider;
