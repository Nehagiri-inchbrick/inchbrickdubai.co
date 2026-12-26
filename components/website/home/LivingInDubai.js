import Link from 'next/link';
import styles from '../../../styles/LivingInDubai.module.css';

const collections = [
    {
        title: 'Waterfront Living',
        description: 'Marina, beachfront and creek-side homes with open water views.',
        icon: 'fa-water',
        href: '/location-in-dubai',
    },
    {
        title: 'Golden Visa Homes',
        description: 'Qualifying properties that open the door to 10-year residency.',
        icon: 'fa-passport',
        href: '/buy-property-in-dubai',
    },
    {
        title: 'Luxury Living',
        description: 'Penthouses and signature towers in the most refined addresses.',
        icon: 'fa-gem',
        href: '/buy-property-in-dubai',
    },
    {
        title: 'Family Villas',
        description: 'Spacious gated communities with schools and parks nearby.',
        icon: 'fa-house-user',
        href: '/buy-property-in-dubai',
    },
    {
        title: 'Off-Plan Launches',
        description: 'Early-access projects with flexible post-handover payment plans.',
        icon: 'fa-city',
        href: '/off-plan-properties-in-dubai',
    },
    {
        title: 'Golf Communities',
        description: 'Championship fairways and resort-style living on your doorstep.',
        icon: 'fa-golf-ball',
        href: '/buy-property-in-dubai',
    },
    {
        title: 'Wellness Living',
        description: 'Green, walkable neighbourhoods built around health and calm.',
        icon: 'fa-spa',
        href: '/buy-property-in-dubai',
    },
    {
        title: 'Ready to Move',
        description: 'Completed homes you can view, buy and move into quickly.',
        icon: 'fa-key',
        href: '/ready-to-move-properties',
    },
];

const LivingInDubai = () => (
    <section className={styles.section}>
        <div className="container">
            <div className={styles.header}>
                <div>
                    <span className={styles.eyebrow}>CURATED LIFESTYLE COLLECTIONS</span>
                    <h2 className={styles.heading}>Choose a home around <span>your life.</span></h2>
                </div>
                <p className={styles.intro}>
                    Everyone has a different idea of the perfect home. Start with what matters
                    to you and we will show you what fits across Dubai.
                </p>
            </div>

            <nav className={styles.grid} aria-label="Explore Dubai homes by lifestyle">
                {collections.map((item, index) => (
                    <Link href={item.href} className={styles.tile} key={item.title}>
                        <span className={styles.tileTop}>
                            <span className={styles.iconWrap}>
                                <i className={`fas ${item.icon}`} aria-hidden="true" />
                            </span>
                            <span className={styles.number}>{String(index + 1).padStart(2, '0')}</span>
                        </span>
                        <span className={styles.tileTitle}>{item.title}</span>
                        <span className={styles.tileDescription}>{item.description}</span>
                        <span className={styles.arrow} aria-hidden="true">↗</span>
                    </Link>
                ))}
            </nav>
        </div>
    </section>
);

export default LivingInDubai;
