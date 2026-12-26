import React, { useEffect, useState, useMemo } from 'react';
import { Form, Formik } from 'formik';
import { ContactSchema } from '@/schema/ContactSchema';
import API_URLS from '@/config/apiconfig';
import TextField from '@/form/TextField';
import TextAreaField from '@/form/TextAreaField';
import { mobileInput } from '@/helper/Helper';
import { useSites } from '@/context/SiteProvider';

const STARTING_CARDS = [
  {
    title: 'Buy Property in Dubai',
    sub: 'Ready villas & apartments',
  },
  {
    title: 'Off-Plan Investment',
    sub: '1% monthly & new launches',
  },
  {
    title: 'UAE Golden Visa',
    sub: '10-year residency advisory',
  },
];

const Cform = ({ page }) => {
  const { siteSettings: sites } = useSites() || {};
  const [dialCode, setDialCode] = useState('+91');
  const [submitError, setSubmitError] = useState('');
  const [submittedCode, setSubmittedCode] = useState('');

  const subjectCards = useMemo(() => {
    const raw = sites?.contact_subjects;
    if (typeof raw === 'string' && raw.trim()) {
      const items = raw.split(',').map((s) => s.trim()).filter(Boolean).slice(0, 3);
      if (items.length === 3) {
        return items.map((title, i) => ({
          title,
          sub: STARTING_CARDS[i]?.sub || 'Tailored advisory',
        }));
      }
    }
    return STARTING_CARDS;
  }, [sites?.contact_subjects]);

  const defaultValue = {
    name: '',
    email: '',
    mobile: '',
    subject: subjectCards[0]?.title || 'Buy Property in Dubai',
    page: page || 'contact',
    message: '',
  };

  useEffect(() => {
    const cleanup = mobileInput('cmobile', setDialCode);
    return cleanup;
  }, []);

  const handleSubmit = async (value, action) => {
    setSubmitError('');
    try {
      const modifiedValues = {
        ...value,
        mobile: `${dialCode}${value.mobile}`,
      };
      const response = await fetch(`${API_URLS.CONTACT}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(modifiedValues),
      });
      const res = await response.json();
      if (res.status === true) {
        const refCode = res?.data?.code || '';
        setSubmittedCode(refCode);
        action.resetForm();
        const target = refCode ? `/thank-you?code=${encodeURIComponent(refCode)}` : '/thank-you';
        setTimeout(() => {
          window.location.href = target;
        }, 1200);
      } else {
        setSubmitError(res.message || 'Unable to submit your message. Please try again.');
      }
    } catch (error) {
      setSubmitError('Network error while sending your message. Please try again.');
    } finally {
      action.setSubmitting(false);
    }
  };

  return (
    <>
      <Formik
        enableReinitialize
        initialValues={defaultValue}
        onSubmit={handleSubmit}
        validationSchema={ContactSchema}
      >
        {({ isSubmitting, values, setFieldValue }) => (
          <Form className="contactFormWrap">
            {/* 1. 3-Card Selector */}
            <div className="fieldBlock">
              <span className="fieldTitle">What are you looking for?</span>
              <div className="cardsRow">
                {subjectCards.map((card) => {
                  const isActive = values.subject === card.title;
                  return (
                    <button
                      key={card.title}
                      type="button"
                      className={`selectCard ${isActive ? 'selectCardActive' : ''}`}
                      onClick={() => setFieldValue('subject', card.title)}
                    >
                      <span className="selectCardTitle">{card.title}</span>
                      <span className="selectCardSub">{card.sub}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 2. Two-Column Inputs */}
            <div className="formGrid">
              <div>
                <TextField type="text" name="name" label="Your name" />
              </div>
              <div>
                <TextField type="text" name="email" label="Email address" />
              </div>
              <div>
                <TextField type="tel" name="mobile" id="cmobile" label="Phone / WhatsApp" />
              </div>
              <div>
                <TextField type="text" name="subject" label="Subject" />
              </div>
            </div>

            <TextAreaField name="message" label="Tell us about your requirements" />
            <TextField type="hidden" name="page" label="" />

            {submitError && <div className="submitError">{submitError}</div>}
            {submittedCode && (
              <div className="submitSuccess">
                Inquiry submitted! Reference Code: <strong>{submittedCode}</strong>
              </div>
            )}

            <button type="submit" disabled={isSubmitting} className="submitBtn">
              {isSubmitting ? 'Sending...' : 'Send Inquiry →'}
            </button>
          </Form>
        )}
      </Formik>
      <style jsx>{`
        .fieldBlock {
          margin-bottom: 18px;
        }
        .fieldTitle {
          display: block;
          font-size: 13px;
          font-weight: 500;
          color: #111315;
          margin-bottom: 10px;
        }
        .cardsRow {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 10px;
        }
        .selectCard {
          text-align: left;
          padding: 12px 13px;
          border-radius: 10px;
          border: 1px solid #e6e5e0;
          background: #f7f7f5;
          cursor: pointer;
          transition: all 0.2s ease;
          display: flex;
          flex-direction: column;
          gap: 3px;
        }
        .selectCard:hover {
          border-color: #111315;
        }
        .selectCardActive {
          background: #111315;
          border-color: #111315;
        }
        .selectCardTitle {
          font-size: 12.5px;
          font-weight: 600;
          color: #111315;
          line-height: 1.25;
        }
        .selectCardActive .selectCardTitle {
          color: #ffffff;
        }
        .selectCardSub {
          font-size: 11px;
          color: #7c7a74;
          line-height: 1.3;
        }
        .selectCardActive .selectCardSub {
          color: rgba(255, 255, 255, 0.72);
        }
        .formGrid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 0 14px;
        }
        .submitSuccess {
          background: #ecfdf5;
          border: 1px solid #a7f3d0;
          color: #065f46;
          padding: 10px 14px;
          border-radius: 10px;
          font-size: 13px;
          margin-bottom: 14px;
        }
        .submitError {
          background: #fef2f2;
          border: 1px solid #fecaca;
          color: #b91c1c;
          padding: 10px 14px;
          border-radius: 10px;
          font-size: 13px;
          margin-bottom: 14px;
        }
        :global(.contactFormWrap label) {
          font-size: 13px;
          font-weight: 500;
          color: #111315;
          margin-bottom: 6px;
          display: block;
        }
        :global(.contactFormWrap input.form-control),
        :global(.contactFormWrap textarea.form-control) {
          width: 100%;
          padding: 11px 14px;
          border: 1px solid #e6e5e0;
          border-radius: 10px;
          font-size: 14px;
          color: #111315;
          background: #f3f3f1;
          box-shadow: none;
          transition: border-color 0.2s ease, background 0.2s ease;
        }
        :global(.contactFormWrap input.form-control:focus),
        :global(.contactFormWrap textarea.form-control:focus) {
          border-color: #111315;
          background: #ffffff;
          outline: none;
        }
        :global(.contactFormWrap .iti) {
          width: 100%;
          display: block;
        }
        :global(.contactFormWrap .iti__flag-container) {
          z-index: 2;
        }
        :global(.contactFormWrap #cmobile) {
          padding-left: 92px !important;
        }
        :global(.contactFormWrap .error) {
          font-size: 12px;
          color: #dc2626;
          margin-top: 4px;
        }
        .submitBtn {
          background: #111315;
          color: #ffffff;
          padding: 13px 24px;
          border: none;
          border-radius: 999px;
          font-weight: 600;
          font-size: 14px;
          cursor: pointer;
          transition: opacity 0.2s ease;
          width: 100%;
          margin-top: 4px;
        }
        .submitBtn:hover:not(:disabled) {
          opacity: 0.9;
        }
        .submitBtn:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }
        @media (max-width: 640px) {
          .cardsRow,
          .formGrid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </>
  );
};

export default Cform;
