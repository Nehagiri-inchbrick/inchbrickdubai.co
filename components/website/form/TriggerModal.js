import React from 'react';
import TriggerFrm from '../form/TriggerFrm';
import { useSites } from '@/context/SiteProvider';
import Link from 'next/link';
import styles from '@/styles/TriggerModal.module.css';

const TriggerModal = () => {
  const { siteSettings: sites } = useSites() || {};
  const whatsapp = String(sites?.dubai_whatsapp || '').replace(/\D/g, '');

  return (
    <div className={`modal fade ${styles.modalRoot}`} id="triggerFrm" tabIndex="-1" aria-labelledby="triggerModalTitle" aria-hidden="true">
      <div className={`modal-dialog modal-dialog-centered ${styles.modalDialog}`}>
        <div className={`modal-content ${styles.modalContent}`}>
          <div className={styles.modalHeader}>
            <div>
              <span className={styles.eyebrow}>Dedicated property support</span>
              <h2 id="triggerModalTitle">Let&apos;s find the right property</h2>
              <p>Share your details and our Dubai property specialist will get in touch.</p>
            </div>
            <button type="button" className={styles.closeButton} data-bs-dismiss="modal" aria-label="Close enquiry form">
              <i className="fas fa-times" aria-hidden="true"></i>
            </button>
          </div>
          <div className={styles.modalBody}>
            <TriggerFrm id="tModalMobile" className={styles.inquiryForm} />
            {whatsapp && (
              <>
                <div className={styles.divider}><span>or contact us directly</span></div>
                <Link
                  href={`https://wa.me/${whatsapp}`}
                  title={sites.dubai_whatsapp}
                  className={styles.whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <i className="fab fa-whatsapp" aria-hidden="true"></i>
                  Continue on WhatsApp
                  <i className="fas fa-arrow-right" aria-hidden="true"></i>
                </Link>
              </>
            )}
            <p className={styles.privacyNote}><i className="fas fa-lock" aria-hidden="true"></i> Your information is kept private and secure.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TriggerModal;
