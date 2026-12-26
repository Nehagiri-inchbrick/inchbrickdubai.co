import React from 'react';
import Link from 'next/link';
import Website from '../layouts/website';
import Cform from '@/components/website/contact/Cform';
import Map from '@/components/website/contact/Map';
import { fetchData, fetchWebsitePage } from '@/config/fetchApi';
import API_URLS from '@/config/apiconfig';
import { useSites } from '@/context/SiteProvider';
import styles from '@/styles/ContactLuxury.module.css';

const Index = ({ contactPage }) => {
  const { siteSettings: sites } = useSites() || {};
  const getVal = (key, fallback = '') => sites?.[key] || fallback;

  const dubaiAddress = getVal(
    'dubai_addr',
    'Office No: 514, Churchill Office Tower, Business Bay, Dubai, United Arab Emirates'
  );
  const dubaiPhone = getVal('dubai_contact', '+971 4 547 8900');
  const dubaiWhatsapp = getVal('dubai_whatsapp', '+971 50 123 4567');
  const dubaiEmail = getVal('dubai_mail', 'info@inchbrick.com');

  const indiaAddress = getVal('ind_addr', '101, Dwarka Sector - 12 A, New Delhi - 110078');
  const indiaPhone = getVal('india_contact', '+91 11 4567 8900');
  const indiaEmail = getVal('india_email', 'india@inchbrick.com');

  return (
    <div className={styles.pageWrapper}>
      <div className={styles.contactShell}>
        {/* 1. BANNERLESS SPLIT LAYOUT: LEFT CONTENT + RIGHT FORM */}
        <section className={styles.splitGrid}>
          {/* Left Column: Editorial Content */}
          <div className={styles.leftCol}>
            <div className={styles.metaRow}>
              <span>Contact</span>
              <span>Dubai · New Delhi</span>
            </div>

            <h1 className={styles.heroHeadline}>
              {contactPage?.title ? (
                contactPage.title
              ) : (
                <>
                  Let&apos;s talk about
                  <span className={styles.heroHeadlineMuted}>your Dubai home.</span>
                </>
              )}
            </h1>

            <p className={styles.heroLead}>
              {contactPage?.description ||
                'A few details are enough. Our senior advisors reply with curated options, floor plans, and a clear investment roadmap.'}
            </p>

            <div className={styles.stepsList}>
              <div className={styles.stepRow}>
                <span className={styles.stepNum}>01</span>
                <p className={styles.stepText}>
                  <strong>You write</strong> through the form, email, or WhatsApp desk.
                </p>
              </div>
              <div className={styles.stepRow}>
                <span className={styles.stepNum}>02</span>
                <p className={styles.stepText}>
                  <strong>We shortlist</strong> verified off-plan &amp; ready Dubai residences.
                </p>
              </div>
              <div className={styles.stepRow}>
                <span className={styles.stepNum}>03</span>
                <p className={styles.stepText}>
                  <strong>You receive</strong> pricing, payment plans &amp; ROI projections.
                </p>
              </div>
            </div>

            <div>
              <span className={styles.directLabel}>Prefer to write directly?</span>
              <div className={styles.directLinks}>
                <Link href={`mailto:${dubaiEmail}`} className={styles.directLink}>
                  {dubaiEmail}
                </Link>
                <Link
                  href={`https://wa.me/${dubaiWhatsapp.replace(/[^0-9]/g, '')}`}
                  target="_blank"
                  className={styles.directLink}
                >
                  WhatsApp ↗
                </Link>
              </div>
            </div>
          </div>

          {/* Right Column: Clean Form Card */}
          <div className={styles.formPanel}>
            <Cform page="contact" />
          </div>
        </section>

        {/* 2. BOTTOM OFFICES & MAP */}
        <section className={styles.bottomSection}>
          <div className={styles.bottomHeader}>
            <div>
              <span className={styles.bottomEyebrow}>Our Offices</span>
              <h2 className={styles.bottomTitle}>Visit Us in Dubai or New Delhi</h2>
            </div>
            <p className={styles.bottomSub}>Monday – Saturday · 9:30 AM to 7:00 PM</p>
          </div>

          <div className={styles.officesMapGrid}>
            <div className={styles.officeStack}>
              <div className={`${styles.officeCard} ${styles.officeCardDark}`}>
                <div className={styles.officeTop}>
                  <div className={styles.officeTitleGroup}>
                    <span className={styles.officeNum}>01</span>
                    <h3 className={styles.officeName}>Dubai Headquarters</h3>
                  </div>
                  <span className={styles.officeBadge}>UAE HQ</span>
                </div>
                <p className={styles.officeAddr}>{dubaiAddress}</p>
                <div className={styles.officeMetaRow}>
                  <Link href={`tel:${dubaiPhone}`}>
                    <i className="fas fa-phone-alt" aria-hidden="true" /> {dubaiPhone}
                  </Link>
                  <Link href={`mailto:${dubaiEmail}`}>
                    <i className="fas fa-envelope" aria-hidden="true" /> {dubaiEmail}
                  </Link>
                </div>
              </div>

              <div className={styles.officeCard}>
                <div className={styles.officeTop}>
                  <div className={styles.officeTitleGroup}>
                    <span className={styles.officeNum}>02</span>
                    <h3 className={styles.officeName}>India Advisory Office</h3>
                  </div>
                  <span className={styles.officeBadge}>New Delhi</span>
                </div>
                <p className={styles.officeAddr}>{indiaAddress}</p>
                <div className={styles.officeMetaRow}>
                  <Link href={`tel:${indiaPhone}`}>
                    <i className="fas fa-phone-alt" aria-hidden="true" /> {indiaPhone}
                  </Link>
                  <Link href={`mailto:${indiaEmail}`}>
                    <i className="fas fa-envelope" aria-hidden="true" /> {indiaEmail}
                  </Link>
                </div>
              </div>
            </div>

            <div className={styles.mapCard}>
              <div className={styles.mapTopBar}>
                <span className={styles.mapBarTitle}>Churchill Office Tower · Business Bay, Dubai</span>
                <Link
                  href="https://maps.google.com/?q=Churchill+Office+Tower+Business+Bay+Dubai"
                  target="_blank"
                  className={styles.mapDirectionsLink}
                >
                  Open in Maps ↗
                </Link>
              </div>
              <div className={styles.mapContainer}>
                <Map />
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Index;

Index.getLayout = function getLayout(page) {
  const { props } = page;
  return <Website meta={props.meta}>{page}</Website>;
};

export const getStaticProps = async () => {
  try {
    const [contactPage, meta] = await Promise.all([
      fetchWebsitePage('contact-us').catch(() => null),
      fetchData(API_URLS.META, { slug: 'contact-us', columns: 'title,description,slug' }).catch(() => ({
        data: [],
      })),
    ]);

    return {
      props: {
        contactPage: contactPage ?? null,
        meta: meta?.data?.[0] ?? null,
      },
      revalidate: 30,
    };
  } catch (error) {
    return { props: { contactPage: null, meta: null }, revalidate: 10 };
  }
};
