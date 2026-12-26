import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import styles from '../../../styles/LookingFor.module.css';

const paths = [
    {
        id: 'buy',
        label: 'Buy',
        title: 'Find a home made for your life',
        text: 'From skyline penthouses to serene beachfront villas, we handpick RERA-verified homes and guide you effortlessly to handover.',
        points: ['100% Verified Homes', 'Zero-Hassle Mortgages', 'Golden Visa Eligible'],
        cta: 'Explore homes to buy',
        href: '/buy-property-in-dubai',
        image: '/images/intent/buy.jpg',
        alt: 'Modern Dubai villa with pool at sunset',
    },
    {
        id: 'rent',
        label: 'Rent',
        title: 'Step in and start living',
        text: 'Move-in-ready residences in Dubai\u2019s most vibrant neighbourhoods, with transparent leases and private viewings on your schedule.',
        points: ['Flexible Cheques', 'Same-Day Viewings', 'Dedicated Concierge'],
        cta: 'Browse luxury rentals',
        href: '/rent-properties-in-dubai',
        image: '/images/intent/rent.jpg',
        alt: 'Bright apartment living room overlooking Dubai Marina',
    },
    {
        id: 'offplan',
        label: 'Off-Plan',
        title: 'Invest ahead of the skyline',
        text: 'Unlock VIP day-one pricing, 1% monthly plans, and high capital growth directly from Dubai\u2019s Tier-1 master developers.',
        points: ['0% Commission', 'Flexible Payment Plans', 'Early-Bird Units'],
        cta: 'Discover new launches',
        href: '/off-plan-properties-in-dubai',
        image: '/images/intent/offplan.jpg',
        alt: 'New Dubai tower nearing completion at dusk',
    },
    {
        id: 'invest',
        label: 'Invest',
        title: 'Turn real estate into real wealth',
        text: 'Earn up to 8\u201310% tax-free rental yields with data-backed property picks and a clear strategy for long-term appreciation.',
        points: ['High Rental Yields', '100% Tax-Free Returns', 'Exit Strategy Built-In'],
        cta: 'See investment picks',
        href: '/dubai-property-market',
        image: '/images/intent/invest.jpg',
        alt: 'Downtown Dubai skyline at blue hour',
    },
    {
        id: 'sell',
        label: 'Sell',
        title: 'Command the price your home deserves',
        text: 'Precision valuation, cinematic marketing, and direct access to global cash buyers so your property sells faster and stronger.',
        points: ['Instant Valuation', 'Global Buyer Network', 'Seamless Transfer'],
        cta: 'Book a free valuation',
        href: '/sell-property-in-dubai',
        image: '/images/intent/sell.jpg',
        alt: 'Elegant penthouse entrance with a brass key on a console',
    },
];

const LookingFor = () => {
    const [active, setActive] = useState(0);

    return (
        <section className={styles.section} aria-labelledby="looking-for-title">
            <div className={styles.wrap}>
                <header className={styles.header}>
                    <div>
                        <p className={styles.eyebrow}>
                            <span className={styles.rule} aria-hidden="true" />
                            Tailored to Your Goal
                        </p>
                        <h2 className={styles.title} id="looking-for-title">
                            How would you like to <em>begin?</em>
                        </h2>
                    </div>
                    <p className={styles.intro}>
                        Whether you are buying your forever home or building a high-yield portfolio,
                        pick your goal and let our specialists craft the rest.
                    </p>
                </header>

                <div className={styles.panels}>
                    {paths.map((item, index) => {
                        const isActive = index === active;
                        return (
                            <article
                                key={item.id}
                                className={`${styles.panel} ${isActive ? styles.active : ''}`}
                                onMouseEnter={() => setActive(index)}
                                onFocus={() => setActive(index)}
                                onClick={() => setActive(index)}
                            >
                                <Image
                                    className={styles.photo}
                                    src={item.image}
                                    alt={item.alt}
                                    fill
                                    sizes="(max-width: 991px) 100vw, 60vw"
                                />
                                <span className={styles.veil} aria-hidden="true" />

                                <span className={styles.number}>{String(index + 1).padStart(2, '0')}</span>
                                <span className={styles.tab} aria-hidden="true">{item.label}</span>

                                <div className={styles.body}>
                                    <span className={styles.kicker}>I want to {item.label.toLowerCase()}</span>
                                    <h3 className={styles.panelTitle}>{item.title}</h3>
                                    <p className={styles.text}>{item.text}</p>
                                    <ul className={styles.points}>
                                        {item.points.map((point) => (
                                            <li key={point}>{point}</li>
                                        ))}
                                    </ul>
                                    <Link href={item.href} className={styles.cta} tabIndex={isActive ? 0 : -1}>
                                        {item.cta}
                                        <span aria-hidden="true">&rarr;</span>
                                    </Link>
                                </div>
                            </article>
                        );
                    })}
                </div>

                <div className={styles.advisor}>
                    <p className={styles.advisorText}>
                        Unsure which move fits best? <span>Get a personalised 1-on-1 Dubai property roadmap in 15 minutes.</span>
                    </p>
                    <div className={styles.advisorActions}>
                        <Link href="/contact-us" className={styles.primary}>Book Free Consultation</Link>
                        <Link href="/dubai-real-estate-faqs" className={styles.ghost}>Buyer&apos;s Guide &amp; FAQs</Link>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default LookingFor;
