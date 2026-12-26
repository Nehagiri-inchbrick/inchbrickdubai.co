import Link from 'next/link';
import React, { useCallback, useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/router'; // ✅ Pages Router
import styles from "../../styles/SiteHeader.module.css";
import Image from 'next/image';
import { useSites } from '@/context/SiteProvider';
import { useAuth } from '@/helper/Auth';
import { imageKitLoader } from '@/helper/Helper';
import Translate from './common/Translate';
import { useCurrency } from '@/context/CurrencyProvider';

function Navbar() {
  const { user, handleLogout } = useAuth();
  const { siteSettings: sites } = useSites() || {};
  const [menuIcon, setMenuIcon] = useState(false);
  const [pastHero, setPastHero] = useState(false);
  const router = useRouter();
  const headerRef = useRef(null);
  const { currency, setCurrency } = useCurrency();

  const isTransparentHero =
    router.pathname === "/" || router.pathname === "/investment-opportunities";
  // Home & Invest: transparent over the hero, paper bar after it. Other pages: always paper bar.
  const solid = !isTransparentHero || pastHero || menuIcon;

  const getVal = (key, fallback = '') => sites?.[key] || fallback;

  const update = useCallback(() => {
    const hero = document.querySelector('[data-hero]');
    const limit = hero ? hero.offsetHeight - 90 : 0;
    setPastHero(window.scrollY > limit);
    const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    headerRef.current?.style.setProperty('--page-progress', Math.min(1, window.scrollY / max).toFixed(4));
  }, []);

  useEffect(() => {
    setMenuIcon(false);

    const OutSideEvent = (event) => {
      const optionsList = document.querySelector(".options-list");
      const selectedOption = document.querySelector(".selected-option");
      const toggle = headerRef.current?.querySelector(`.${styles.mobile_nav_btn}`);
      const content = headerRef.current?.querySelector(`.${styles.navContent}`);
      if (optionsList && !optionsList.contains(event.target) && !selectedOption?.contains(event.target)) {
        optionsList.style.display = "none";
      }
      if (toggle?.contains(event.target) || content?.contains(event.target)) return;
      setMenuIcon(false);
    };
    const onKey = (event) => {
      if (event.key === 'Escape') setMenuIcon(false);
    };

    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    window.addEventListener('click', OutSideEvent);
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
      window.removeEventListener('click', OutSideEvent);
      window.removeEventListener('keydown', onKey);
    };
  }, [router.pathname, update]);

  const handleChangeCurrency = (value) => {
    setCurrency(value);
    toggleDropdown();
  };

  const toggleDropdown = () => {
    const optionsList = document.querySelector('.options-list');
    if (optionsList) {
      optionsList.style.display =
        optionsList.style.display === 'block' ? 'none' : 'block';
    }
  };

  const navLink = (href, label) => (
    <li className={styles.nav_item}>
      <Link
        href={href}
        prefetch={false}
        className={`${styles.nav_link} ${router.pathname === href ? styles.active : ""}`}
        onClick={() => setMenuIcon(false)}
      >
        {label}
      </Link>
    </li>
  );

  return (
    <header
      ref={headerRef}
      className={[
        styles.header,
        isTransparentHero ? styles.overlay : "",
        solid ? styles.solid : "",
        menuIcon ? styles.open : "",
      ].join(" ")}
    >
      <div className={styles.wrap}>
        <Link className={styles.brand} href="/" aria-label="Inch & Brick Realty — home">
          <Image loader={imageKitLoader} src={`/common/logo.png`} alt="Inchbrick" width={100} height={100} priority />
        </Link>

        <div className={styles.navContent} id="site-menu">
          <nav aria-label="Primary" style={{ display: "contents" }}>
            <ul className={styles.navbar_nav}>
              <li className={styles.nav_item}>
                <Link
                  href="/"
                  className={`${styles.nav_link} ${router.pathname === "/" ? styles.active : ""}`}
                  onClick={() => setMenuIcon(false)}
                >
                  Home
                </Link>
              </li>
              {navLink("/events", `Expo ${new Date().getFullYear()}`)}
              {navLink("/investment-opportunities", "Invest")}
              {getVal("new_launch") !== "true" && navLink("/new-launch-projects", "New Launch")}
              {navLink("/blogs", "Blogs")}
            </ul>
          </nav>

          <div className={styles.navRight}>
            <div className={styles.account}>
              {user ? (
                <>
                  <Link href="/user/dashboard" prefetch={false} className={styles.btn_login}>
                    Dashboard
                  </Link>
                  <a href="#" className={styles.btn_cta} onClick={(e) => { e.preventDefault(); handleLogout?.(); }}>
                    Logout
                  </a>
                </>
              ) : (
                <>
                  <Link href="/login" className={styles.btn_login}>
                    Login
                  </Link>
                  <Link href="/signup" className={styles.btn_cta}>
                    Sign Up
                  </Link>
                </>
              )}
            </div>

            <div className={styles.utilities}>
              <div className="custom-dropdown">
                <div className="selected-option" onClick={toggleDropdown}>
                  <span className={`selected-flag flag-${currency}`}></span>
                  {currency}
                  <i className="fas fa-chevron-down" aria-hidden="true" />
                </div>
                <ul className="options-list">
                  {["AED", "USD", "CNY", "INR", "EUR", "GBP"].map((cur) => (
                    <li
                      key={cur}
                      className="option"
                      onClick={() => handleChangeCurrency(cur)}
                    >
                      <span className={`flag flag-${cur}`}></span>
                      <span className="currency">{cur}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className={styles.translateControl}>
                <Translate />
              </div>
            </div>
          </div>
        </div>

        <button
          type="button"
          className={styles.mobile_nav_btn}
          aria-label={menuIcon ? "Close menu" : "Open menu"}
          aria-expanded={menuIcon}
          aria-controls="site-menu"
          onClick={() => setMenuIcon((open) => !open)}
        >
          <span />
          <span />
        </button>
      </div>
    </header>
  );
}

export default Navbar;
