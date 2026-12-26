// Header component for the site, using SiteHeader.module.css for styling
import React from 'react';
import styles from '../../styles/SiteHeader.module.css';
import Link from 'next/link';

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.wrap}>
        {/* Brand */}
        <Link href="/" className={styles.brand}>
          <strong>INCH &amp; BRICK</strong>
          <span>REALTY · DUBAI</span>
        </Link>
        {/* Simple navigation placeholder */}
        <nav className={styles.navContent}>
          <ul className={styles.navbar_nav}>
            <li className={styles.nav_item}>
              <Link href="/" className={styles.nav_link}>Home</Link>
            </li>
            <li className={styles.nav_item}>
              <Link href="/buy-property-in-dubai" className={styles.nav_link}>Buy</Link>
            </li>
            <li className={styles.nav_item}>
              <Link href="/sell-property-in-dubai" className={styles.nav_link}>Sell</Link>
            </li>
            <li className={styles.nav_item}>
              <Link href="/contact-us" className={styles.nav_link}>Contact</Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
