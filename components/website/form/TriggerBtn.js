import React from 'react';
import Link from 'next/link';
import styles from '../../../styles/Trigger.module.css';
import { useSites } from '@/context/SiteProvider';

const TriggerBtn = () => {
  const { siteSettings: sites } = useSites() || {};
  const getVal = (key, fallback = '') => sites?.[key] || fallback;

  const phone = getVal('dubai_contact', '+97145478900');
  const whatsapp = getVal('dubai_whatsapp', '971501234567').replace(/[^0-9]/g, '');
  const email = getVal('dubai_mail', 'info@inchbrick.com');
  const instagram = getVal('instagram', 'https://www.instagram.com/inchbrick');
  const linkedin = getVal('linkedin', 'https://www.linkedin.com/company/inchbrick');

  return (
    <aside className={styles.triggerRail} aria-label="Quick contact and social links">
      <Link
        href={`tel:${phone}`}
        className={`${styles.railItem} ${styles.phone}`}
        aria-label="Call Dubai HQ"
      >
        <i className="fas fa-phone-alt" aria-hidden="true" />
        <span className={styles.railLabel}>Call</span>
      </Link>

      <Link
        href={`https://api.whatsapp.com/send?phone=${whatsapp}`}
        target="_blank"
        rel="noreferrer"
        className={`${styles.railItem} ${styles.whatsapp}`}
        aria-label="Chat on WhatsApp"
      >
        <i className="fab fa-whatsapp" aria-hidden="true" />
        <span className={styles.railLabel}>WhatsApp</span>
      </Link>

      <Link
        href={`mailto:${email}`}
        className={`${styles.railItem} ${styles.envelope}`}
        aria-label="Email Inch & Brick"
      >
        <i className="far fa-envelope" aria-hidden="true" />
        <span className={styles.railLabel}>Email</span>
      </Link>

      <span className={styles.railDivider} aria-hidden="true" />

      <Link
        href={instagram}
        target="_blank"
        rel="noreferrer"
        className={`${styles.railItem} ${styles.instagram}`}
        aria-label="Instagram"
      >
        <i className="fab fa-instagram" aria-hidden="true" />
        <span className={styles.railLabel}>Instagram</span>
      </Link>

      <Link
        href={linkedin}
        target="_blank"
        rel="noreferrer"
        className={`${styles.railItem} ${styles.linkedin}`}
        aria-label="LinkedIn"
      >
        <i className="fab fa-linkedin-in" aria-hidden="true" />
        <span className={styles.railLabel}>LinkedIn</span>
      </Link>
    </aside>
  );
};

export default TriggerBtn;
