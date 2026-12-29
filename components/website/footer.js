"use client";

import React from "react";
import Link from "next/link";
import { useSites } from "@/context/SiteProvider";
import styles from "../../styles/Footer.module.css";

const seoDirectory = [
  {
    category: "Properties for Sale in Dubai",
    links: [
      { label: "Buy Property in Dubai", href: "/buy-property-in-dubai" },
      { label: "Apartments for Sale in Dubai", href: "/residential-properties/apartment" },
      { label: "Villas for Sale in Dubai", href: "/residential-properties/villa" },
      { label: "Penthouses for Sale in Dubai", href: "/residential-properties/penthouse" },
      { label: "Townhouses for Sale in Dubai", href: "/residential-properties/townhouse" },
      { label: "Ready to Move Properties", href: "/ready-to-move-properties" },
      { label: "Rent Properties in Dubai", href: "/rent-properties-in-dubai" },
      { label: "Sell Your Dubai Property", href: "/sell-property-in-dubai" },
    ],
  },
  {
    category: "Prime Dubai Communities",
    links: [
      { label: "Downtown Dubai Properties", href: "/location-in-dubai/downtown-dubai" },
      { label: "Dubai Marina Real Estate", href: "/location-in-dubai/dubai-marina" },
      { label: "Palm Jumeirah Villas & Suites", href: "/location-in-dubai/palm-jumeirah" },
      { label: "Business Bay Apartments", href: "/location-in-dubai/business-bay" },
      { label: "Dubai Hills Estate Homes", href: "/location-in-dubai/dubai-hills-estate" },
      { label: "Dubai Creek Harbour", href: "/location-in-dubai/dubai-creek-harbour" },
      { label: "Jumeirah Village Circle (JVC)", href: "/location-in-dubai/jumeirah-village-circle" },
      { label: "All Dubai Locations", href: "/location-in-dubai" },
    ],
  },
  {
    category: "Off-Plan & Top Developers",
    links: [
      { label: "Off-Plan Properties in Dubai", href: "/off-plan-properties-in-dubai" },
      { label: "New Launch Projects Dubai", href: "/new-launch-projects" },
      { label: "Emaar Properties Dubai", href: "/top-real-estate-developer-in-dubai/emaar" },
      { label: "DAMAC Properties Dubai", href: "/top-real-estate-developer-in-dubai/damac" },
      { label: "Sobha Realty Projects", href: "/top-real-estate-developer-in-dubai/sobha" },
      { label: "Binghatti Developers", href: "/top-real-estate-developer-in-dubai/binghatti" },
      { label: "Danube Properties", href: "/top-real-estate-developer-in-dubai/danube" },
      { label: "All Dubai Developers", href: "/top-real-estate-developer-in-dubai" },
    ],
  },
  {
    category: "Investor Guides & Resources",
    links: [
      { label: "Dubai Property Market Report", href: "/dubai-property-market" },
      { label: "UAE Golden Visa Property Guide", href: "/blogs/how-to-get-dubai-golden-visa-2" },
      { label: "100% Tax-Free Rental Yields", href: "/blogs/100-tax-free-income-in-dubai" },
      { label: "Freehold Property Areas in Dubai", href: "/blogs/what-is-a-freehold-property-in-dubai" },
      { label: "Dubai Real Estate Expo & Events", href: "/events" },
      { label: "Compare Dubai Properties", href: "/property-compare" },
      { label: "Interactive Property Map", href: "/map" },
      { label: "Dubai Buyer FAQs", href: "/dubai-real-estate-faqs" },
    ],
  },
];

const popularTags = [
  { label: "Waterfront Villas Dubai", href: "/buy-property-in-dubai" },
  { label: "1% Payment Plan Off-Plan", href: "/off-plan-properties-in-dubai" },
  { label: "Golden Visa Eligible Homes", href: "/buy-property-in-dubai" },
  { label: "High ROI Apartments Dubai", href: "/dubai-property-market" },
  { label: "Burj Khalifa View Penthouses", href: "/location-in-dubai/downtown-dubai" },
  { label: "Palm Jebel Ali Beach Villas", href: "/off-plan-properties-in-dubai" },
  { label: "Zero Commission Launches", href: "/new-launch-projects" },
  { label: "Post-Handover Payment Plans", href: "/off-plan-properties-in-dubai" },
  { label: "Luxury Branded Residences", href: "/residential-properties" },
];

export default function Footer() {
  const { siteSettings: sites } = useSites() || {};
  const currentYear = new Date().getFullYear();

  const getVal = (key, fallback = "") => sites?.[key] || fallback;

  return (
    <>
      <footer className={styles.footerMaster}>
        <div className={styles.wrap}>
          {/* ── 1. Top Corporate Brand & Direct Contact Strip ── */}
          <div className={styles.topStrip}>
            <div className={styles.brandIntro}>
              <div className={styles.brandWordmark}>
                <strong>INCH &amp; BRICK</strong>
                <span>REALTY · DUBAI</span>
              </div>
              <span className={styles.brandDivider} aria-hidden="true" />
              <p className={styles.brandTagline}>
                RERA-Certified Real Estate Advisory &amp; Investment Management in Dubai, UAE.
              </p>
            </div>

            <div className={styles.topMetrics}>
              <div className={styles.trustChip}>
                <i className="fas fa-shield-alt" aria-hidden="true" />
                <span>RERA &amp; DLD Regulated</span>
              </div>
              <Link
                href="#"
                data-bs-toggle="modal"
                data-bs-target="#triggerFrm"
                className={styles.consultBtn}
              >
                <span>Speak with an Advisor</span>
                <i className="fas fa-arrow-right" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* ── 2. Primary Navigation & Global Offices Grid ── */}
          <div className={styles.mainGrid}>
            {/* Col 1: About & Socials */}
            <div className={styles.aboutCol}>
              <h5 className={styles.colTitle}>About Inch &amp; Brick</h5>
              <p className={styles.aboutText}>
                We represent discerning local and international buyers across Dubai&apos;s premier freehold communities — offering direct developer pricing, transparent legal advisory, and end-to-end portfolio management.
              </p>

              <div className={styles.contactQuick}>
                {getVal("email") && (
                  <a href={`mailto:${getVal("email")}`} className={styles.contactItem}>
                    <i className="far fa-envelope" aria-hidden="true" />
                    <span>{getVal("email")}</span>
                  </a>
                )}
                {getVal("phone") && (
                  <a href={`tel:${getVal("phone")}`} className={styles.contactItem}>
                    <i className="fas fa-phone-alt" aria-hidden="true" />
                    <span>{getVal("phone")}</span>
                  </a>
                )}
              </div>

              <div className={styles.socialRack}>
                <a href={getVal("linkedin", "#")} target="_blank" rel="noreferrer" aria-label="LinkedIn" className={styles.socItem}>
                  <i className="fab fa-linkedin-in" />
                </a>
                <a href={getVal("instagram", "#")} target="_blank" rel="noreferrer" aria-label="Instagram" className={styles.socItem}>
                  <i className="fab fa-instagram" />
                </a>
                <a href={getVal("yt", "#")} target="_blank" rel="noreferrer" aria-label="YouTube" className={styles.socItem}>
                  <i className="fab fa-youtube" />
                </a>
                <a href={getVal("fb", "#")} target="_blank" rel="noreferrer" aria-label="Facebook" className={styles.socItem}>
                  <i className="fab fa-facebook-f" />
                </a>
                <a href={getVal("twitter", "#")} target="_blank" rel="noreferrer" aria-label="X" className={styles.socItem}>
                  <svg viewBox="0 0 24 24" width="13" height="13" fill="currentColor" aria-hidden="true">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                  </svg>
                </a>
              </div>
            </div>

            {/* Col 2: Quick Links */}
            <div className={styles.linkCol}>
              <h5 className={styles.colTitle}>Company</h5>
              <ul className={styles.navList}>
                <li><Link href="/about-us">About Us</Link></li>
                <li><Link href="/agent-profile">Our Advisory Team</Link></li>
                <li><Link href="/career-opportunities">Careers</Link></li>
                <li><Link href="/press-release">Press &amp; Media</Link></li>
                <li><Link href="/events">Global Property Expos</Link></li>
                <li><Link href="/blogs">News &amp; Insights</Link></li>
                <li><Link href="/contact-us">Contact Us</Link></li>
              </ul>
            </div>

            {/* Col 3: Services & Tools */}
            <div className={styles.linkCol}>
              <h5 className={styles.colTitle}>Client Services</h5>
              <ul className={styles.navList}>
                <li><Link href="/buy-property-in-dubai">Property Acquisition</Link></li>
                <li><Link href="/off-plan-properties-in-dubai">Off-Plan Advisory</Link></li>
                <li><Link href="/sell-property-in-dubai">Property Valuation &amp; Sale</Link></li>
                <li><Link href="/rent-properties-in-dubai">Leasing &amp; Rentals</Link></li>
                <li><Link href="/property-compare">Compare Residences</Link></li>
                <li><Link href="/map">Interactive Dubai Map</Link></li>
                <li><Link href="/tourism-place-in-dubai">Dubai Lifestyle Guide</Link></li>
              </ul>
            </div>

            {/* Col 4: Global Offices */}
            <div className={styles.officeCol}>
              <h5 className={styles.colTitle}>Global Offices</h5>

              <div className={styles.officeBlock}>
                <span className={styles.officeBadge}>UAE HQ</span>
                <strong className={styles.officeCity}>Dubai Headquarters</strong>
                <p className={styles.locAddr}>
                  {getVal("dubai_addr", "Office No: 514, Churchill Office Tower, Business Bay, Dubai, United Arab Emirates")}
                </p>
              </div>

              <div className={styles.officeBlock}>
                <span className={styles.officeBadge}>INDIA</span>
                <strong className={styles.officeCity}>India Advisory Office</strong>
                <p className={styles.locAddr}>
                  {getVal("ind_addr", "101, Dwarka Sector - 12 A, New Delhi - 110078")}
                </p>
              </div>
            </div>
          </div>

          {/* ── 3. Structured SEO Sitemap Directory (4 Columns + Popular Searches) ── */}
          <div className={styles.seoSection} aria-label="Dubai Real Estate Directory">
            <div className={styles.seoHeader}>
              <span className={styles.seoEyebrow}>EXPLORE DUBAI REAL ESTATE</span>
              <span className={styles.seoLine} aria-hidden="true" />
            </div>

            <div className={styles.seoGrid}>
              {seoDirectory.map((group) => (
                <div className={styles.seoCol} key={group.category}>
                  <h6 className={styles.seoHeading}>{group.category}</h6>
                  <ul className={styles.seoList}>
                    {group.links.map((item) => (
                      <li key={item.label}>
                        <Link href={item.href}>{item.label}</Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Popular Search Tags Row */}
            <div className={styles.popularSearches}>
              <span className={styles.popularLabel}>Popular Searches:</span>
              <div className={styles.tagCloud}>
                {popularTags.map((tag, i) => (
                  <React.Fragment key={tag.label}>
                    <Link href={tag.href} className={styles.seoTag}>
                      {tag.label}
                    </Link>
                    {i < popularTags.length - 1 && (
                      <span className={styles.tagSep} aria-hidden="true">|</span>
                    )}
                  </React.Fragment>
                ))}
              </div>
            </div>
          </div>

          {/* ── 4. Bottom Legal & Copyright Bar ── */}
          <div className={styles.footerBottom}>
            <p className={styles.copyright}>
              © {currentYear} <strong>Inch &amp; Brick Realty LLC</strong>. All Rights Reserved.
            </p>

            <div className={styles.legalLinks}>
              <Link href="/privacy-policy">Privacy Policy</Link>
              <span className={styles.legalDot} aria-hidden="true">·</span>
              <Link href="/terms-and-condition">Terms &amp; Conditions</Link>
              <span className={styles.legalDot} aria-hidden="true">·</span>
              <Link href="/dubai-real-estate-faqs">FAQs</Link>
              <span className={styles.legalDot} aria-hidden="true">·</span>
              <Link href="/location-in-dubai">Sitemap</Link>
            </div>
          </div>
        </div>
      </footer>

      {/* Mobile Sticky Bottom Bar */}
      <div className="footerNav">
        <Link href="/" className="footeranchor"><i className="fa fa-home" /> Home</Link>
        <Link href="/residential-properties" className="footeranchor"><i className="fas fa-building" /> Buy</Link>
        <Link href="/contact-us" className="footeranchor"><i className="fas fa-tags" /> Sell</Link>
      </div>
    </>
  );
}
