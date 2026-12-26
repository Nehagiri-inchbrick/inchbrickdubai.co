import React, { useState } from 'react';
import Head from 'next/head';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { imageKitLoader } from '@/helper/Helper';
import styles from '../styles/Thanks.module.css';

const Thanks = () => {
  const router = useRouter();
  const refCode = typeof router.query?.code === 'string' ? router.query.code : '';
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    if (!refCode || typeof navigator === 'undefined') return;
    navigator.clipboard.writeText(refCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <>
      <Head>
        <title>Thank You | Inch &amp; Brick Realty</title>
        <meta
          name="description"
          content="Thank you for contacting Inch & Brick Realty. Our Dubai real estate advisory team will connect with you shortly."
        />
        <link rel="icon" href={`${process.env.API_URL}/common/favicon.ico`} />
      </Head>

      <div className={styles.pageWrapper}>
        <div className={styles.shell}>
          <div className={styles.card}>
            <div className={styles.topRow}>
              <Link href="/">
                <Image
                  loader={imageKitLoader}
                  src="/common/black-logo.png"
                  title="Inchbrick Logo"
                  alt="Inch & Brick Realty"
                  className={styles.logoImg}
                  width={136}
                  height={44}
                />
              </Link>
              <span className={styles.locationText}>Dubai · New Delhi</span>
            </div>

            <h1 className={styles.title}>Thank you. We&apos;ve received your inquiry.</h1>
            <p className={styles.lead}>
              One of our real estate advisors in Dubai will review your message and reach out with
              relevant properties and pricing details.
            </p>

            <div className={styles.detailsTable}>
              {refCode && (
                <div className={styles.detailRow}>
                  <span className={styles.detailLabel}>Reference Number</span>
                  <span className={styles.detailValue}>
                    <span>{refCode}</span>
                    <button type="button" onClick={handleCopy} className={styles.copyBtn}>
                      {copied ? 'Copied' : 'Copy'}
                    </button>
                  </span>
                </div>
              )}
              <div className={styles.detailRow}>
                <span className={styles.detailLabel}>Expected Response</span>
                <span className={styles.detailValue}>Within 24 hours</span>
              </div>
              <div className={styles.detailRow}>
                <span className={styles.detailLabel}>Direct Email</span>
                <span className={styles.detailValue}>
                  <Link href="mailto:info@inchbrick.com">info@inchbrick.com</Link>
                </span>
              </div>
            </div>

            <div className={styles.actionsRow}>
              <Link href="/new-launch-projects" className={styles.primaryBtn}>
                View New Launches
              </Link>
              <Link href="/" className={styles.secondaryBtn}>
                Back to Home
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Thanks;
