"use client";
import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import styles from '../../../styles/DeveloperShowcase.module.css';
import { imageKitLoader } from '@/helper/Helper';

const fallbackProjects = [
    {
        slug: 'emaar-beachfront',
        title: 'Address Residences The Bay',
        city: 'Emaar Beachfront, Dubai',
        minAmount: 3400000,
        developerName: 'Emaar Properties',
        tag: 'Waterfront Icon',
        thumbnail: '/images/baystar-g-5.jpg',
        remote: false,
    },
    {
        slug: 'sobha-hartland-ii',
        title: 'Sobha Hartland II Estates',
        city: 'MBR City, Dubai',
        minAmount: 4600000,
        developerName: 'Sobha Realty',
        tag: 'Lagoon Sanctuary',
        thumbnail: '/images/villa2.jpg',
        remote: false,
    },
    {
        slug: 'palm-jebel-ali',
        title: 'Palm Jebel Ali Beach Villas',
        city: 'Palm Jebel Ali, Dubai',
        minAmount: 18500000,
        developerName: 'Nakheel',
        tag: 'Signature Villas',
        thumbnail: '/images/villa.webp',
        remote: false,
    },
    {
        slug: 'downtown-views',
        title: 'Downtown Views Signature',
        city: 'Downtown Dubai',
        minAmount: 2900000,
        developerName: 'Emaar Properties',
        tag: 'Skyline Living',
        thumbnail: '/images/apartment.webp',
        remote: false,
    },
];

const DeveloperShowcase = ({ data, projects }) => {
    const developers = Array.isArray(data) ? data : [];
    const apiProjects = Array.isArray(projects)
        ? projects
              .filter((item) => item && item.slug && item.title)
              .slice(0, 4)
              .map((item, idx) => ({
                  ...item,
                  developerName:
                      item.Developer?.name ||
                      item.developer?.name ||
                      ['Emaar Properties', 'DAMAC Properties', 'Sobha Realty', 'Binghatti'][idx % 4],
                  tag: item.PCategory?.title || ['Prime Launch', 'Iconic Tower', 'Luxury Residence', 'Investor Pick'][idx % 4],
                  remote: Boolean(item.thumbnail),
              }))
        : [];

    const projectList = apiProjects.length >= 4 ? apiProjects : fallbackProjects;

    // Duplicate the logo list so the marquee loops seamlessly
    const logos = developers.length > 0
        ? [...developers, ...developers, ...developers, ...developers]
        : [];

    return (
        <section className={styles.showcaseSection}>
            {/* Subtle Warm Architectural Grid Accents */}
            <span className={styles.bgOrbLeft} aria-hidden="true" />
            <span className={styles.bgOrbRight} aria-hidden="true" />

            <div className={styles.wrap}>
                {/* ── Editorial Header Row + Partner Metrics ── */}
                <div className={styles.headerRow}>
                    <div className={styles.titleWrapper}>
                        <span className={styles.subTitle}>MASTER DEVELOPERS</span>
                        <h2 className={styles.titleMain}>
                            Visionary Builders. <span>Landmark Addresses.</span>
                        </h2>
                        <p className={styles.intro}>
                            Direct access to Dubai&apos;s most celebrated master developers — giving you priority unit selection and zero-commission launch offers.
                        </p>
                    </div>

                    <div className={styles.headerRight}>
                        <div className={styles.statsPill}>
                            <div className={styles.statItem}>
                                <strong>25+</strong>
                                <span>Tier-1 Partners</span>
                            </div>
                            <span className={styles.statDivider} aria-hidden="true" />
                            <div className={styles.statItem}>
                                <strong>0%</strong>
                                <span>Buyer Commission</span>
                            </div>
                            <span className={styles.statDivider} aria-hidden="true" />
                            <div className={styles.statItem}>
                                <strong>100%</strong>
                                <span>DLD Escrow Protected</span>
                            </div>
                        </div>

                        <Link href="/top-real-estate-developer-in-dubai" className={styles.headerLink}>
                            <span>Explore all developers</span>
                            <span className={styles.headerLinkCircle} aria-hidden="true">
                                <i className="fas fa-arrow-right" />
                            </span>
                        </Link>
                    </div>
                </div>
            </div>

            {/* ── Elevated White Logo Marquee Cards ── */}
            {logos.length > 0 && (
                <div className={styles.sliderContainer}>
                    <div className={styles.maskOverlayLeft} aria-hidden="true" />
                    <div className={styles.maskOverlayRight} aria-hidden="true" />
                    <div className={styles.marqueeRow}>
                        <div className={`${styles.marquee} ${styles.scrollLeft}`}>
                            {logos.map((item, idx) => (
                                <Link
                                    href={`/top-real-estate-developer-in-dubai/${item.slug}`}
                                    key={`dev-${idx}`}
                                    className={styles.logoCard}
                                    title={item.name || 'Dubai Master Developer'}
                                >
                                    <div className={styles.logoImgWrap}>
                                        <Image
                                            loader={imageKitLoader}
                                            src={item.logo || '/images/developer-placeholder.png'}
                                            alt={item.name || 'Developer'}
                                            width={140}
                                            height={64}
                                            className={styles.logoImage}
                                            sizes="140px"
                                        />
                                    </div>
                                    {item.name && (
                                        <span className={styles.logoName}>
                                            {item.name}
                                            <i className="fas fa-arrow-up" aria-hidden="true" />
                                        </span>
                                    )}
                                </Link>
                            ))}
                        </div>
                    </div>
                </div>
            )}

            {/* ── 4 Landmark Address Showcase Cards (Light Ivory Theme) ── */}
            {projectList.length > 0 && (
                <div className={styles.wrap}>
                    <div className={styles.subHeader}>
                        <span className={styles.subHeaderLabel}>SIGNATURE DEVELOPER RELEASES</span>
                        <span className={styles.subHeaderLine} aria-hidden="true" />
                    </div>

                    <div className={styles.projectRow}>
                        {projectList.map((project, idx) => {
                            const price = Number(project.minAmount);
                            const href = project.remote
                                ? `/properties/${project.slug}`
                                : '/off-plan-properties-in-dubai';

                            return (
                                <Link
                                    href={href}
                                    key={`${project.slug}-${idx}`}
                                    className={styles.projectCard}
                                >
                                    <div className={styles.projectImage}>
                                        <Image
                                            {...(project.remote ? { loader: imageKitLoader } : {})}
                                            src={project.thumbnail || '/images/banner.jpg'}
                                            alt={project.title}
                                            fill
                                            sizes="(max-width: 767px) 100vw, (max-width: 991px) 50vw, 25vw"
                                        />
                                        <span className={styles.imageShade} aria-hidden="true" />
                                        <span className={styles.projectTag}>{project.tag}</span>
                                        <span className={styles.devPill}>{project.developerName}</span>
                                    </div>

                                    <div className={styles.projectBody}>
                                        <span className={styles.projectLoc}>
                                            <svg width="12" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                <path d="M12 21s-6-5.2-6-10a6 6 0 1 1 12 0c0 4.8-6 10-6 10Z" />
                                                <circle cx="12" cy="11" r="2.2" />
                                            </svg>
                                            {project.city || project.PCategory?.title || 'Dubai, UAE'}
                                        </span>

                                        <h3 className={styles.projectTitle}>{project.title}</h3>

                                        <div className={styles.projectFooter}>
                                            <div className={styles.priceBlock}>
                                                <small>Starting From</small>
                                                <span className={styles.projectPrice}>
                                                    {price > 0
                                                        ? `AED ${price.toLocaleString('en-US')}`
                                                        : 'Price on Request'}
                                                </span>
                                            </div>

                                            <span className={styles.cardArrow} aria-hidden="true">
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
                                        </div>
                                    </div>
                                </Link>
                            );
                        })}
                    </div>
                </div>
            )}
        </section>
    );
};

export default DeveloperShowcase;
