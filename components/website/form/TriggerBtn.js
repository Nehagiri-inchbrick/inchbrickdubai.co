import React from 'react';
import styles from '../../../styles/Trigger.module.css';
import { useSites } from '@/context/SiteProvider';
import Link from 'next/link';
const TriggerBtn = () => {
  const { siteSettings: sites } = useSites() || {};
  const getVal = (key, fallback = '') => sites?.[key] || fallback;

  if (!sites || Object.keys(sites).length === 0) {
    return null; // Or return a skeleton loader if you prefer
  }

  return (
    <div
      className={styles.triggerRail}
      aria-label="Contact options"
    >
      <Link
        href={`tel:${getVal('dubai_contact')}`}
        className={`${styles.railItem} ${styles.phone}`}
        aria-label="Call us"
      >
        <i className="fas fa-phone"></i>
        <span>Call</span>
      </Link>
      <Link
        href={`https://api.whatsapp.com/send?phone=${getVal("dubai_whatsapp")}`}
        className={`${styles.railItem} ${styles.whatsapp}`}
        aria-label="Chat on WhatsApp"
      >
        <i className="fab fa-whatsapp"></i>
        <span>WhatsApp</span>
      </Link>
      <Link
        href={`mailto:${getVal('dubai_mail')}`}
        className={`${styles.railItem} ${styles.envelope}`}
        aria-label="Send us an email"
      >
        <i className="far fa-envelope"></i>
        <span>Email</span>
      </Link>
    </div>
  );
};

export default TriggerBtn;
