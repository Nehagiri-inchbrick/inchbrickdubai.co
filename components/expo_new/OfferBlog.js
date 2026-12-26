import React, { useState } from "react";
import Link from "next/link";
import { formatEventDatesWithSuffix, formatExpoDate } from "@/helper/Helper";

const OfferBlog = ({ event }) => {
  const [closed, setClosed] = useState(false);

  if (!event || event.length === 0 || closed) {
    return null;
  }

  const currentExpo = event[0];
  const expoDateOpt = currentExpo?.eventDate ? formatEventDatesWithSuffix(currentExpo.eventDate) : "";
  const frmDate = expoDateOpt ? formatExpoDate(expoDateOpt) : "Upcoming Exclusive Event";

  return (
    <div className="container">
      <aside className="ad-light-wrapper" aria-label="Dubai Property Expo Advertisement">
        {/* Decorative corner brackets (sharp) */}
        <div className="corner-bracket bracket-tl" />
        <div className="corner-bracket bracket-tr" />
        <div className="corner-bracket bracket-bl" />
        <div className="corner-bracket bracket-br" />

        {/* Subtle geometric background watermark */}
        <div className="ad-light-pattern" />

        <div className="ad-light-content">
          {/* Column 1: Eyebrow + Event Title & Venue */}
          <div className="col-info">
            <div className="ad-pill-row">
              <span className="ad-label">ADVERTISEMENT</span>
              <span className="live-status">
                <span className="live-square" />
                OFFICIAL INVITATION
              </span>
              {currentExpo.city && <span className="city-pill">{currentExpo.city.toUpperCase()}</span>}
            </div>

            <h2 className="ad-main-heading">
              DUBAI PROPERTY EXPO <span>{currentExpo.city ? `• ${currentExpo.city}` : ""}</span>
            </h2>

            <div className="ad-venue">
              <i className="fas fa-map-pin" />
              <span>{currentExpo.venue || "Luxury Hotel & Convention Center"}</span>
            </div>
          </div>

          {/* Column 2: Date + Guaranteed Yield (Sharp Bento in Light) */}
          <div className="col-stats">
            <div className="stat-card">
              <span className="stat-label">
                <i className="far fa-calendar-alt" /> DATES
              </span>
              <strong className="stat-value">{frmDate}</strong>
            </div>

            <div className="stat-card gold-stat-card">
              <span className="stat-label gold-label">
                <i className="fas fa-shield-alt" /> RENTAL YIELD
              </span>
              <strong className="stat-value gold-value">8% – 15% ROI</strong>
              <small className="stat-note">100% Freehold Ownership</small>
            </div>
          </div>

          {/* Column 3: Sharp Buttons */}
          <div className="col-cta">
            <a
              href="/expo-invitation"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-pass"
            >
              <span>CLAIM FREE VIP PASS</span>
              <i className="fas fa-arrow-right" />
            </a>

            <Link
              href={`/events/${currentExpo.slug || ""}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-details"
            >
              <span>EXPLORE EVENT</span>
              <i className="fas fa-external-link-alt" />
            </Link>
          </div>
        </div>

        {/* Sharp Dismiss Button */}
        <button
          type="button"
          onClick={() => setClosed(true)}
          className="btn-close-ad"
          aria-label="Close Advertisement"
          title="Dismiss"
        >
          <i className="fas fa-times" />
        </button>
      </aside>

      <style jsx>{`
        .ad-light-wrapper {
          position: relative;
          background: #ffffff;
          border: none;
          border-radius: 0px; /* Sharp corners */
          padding: 22px 48px 22px 28px;
          margin: 22px 0 32px;
          overflow: hidden;
          box-shadow: 0 10px 30px rgba(197, 160, 89, 0.12), 0 4px 12px rgba(0, 0, 0, 0.04);
        }

        /* Subtle golden grid watermark */
        .ad-light-pattern {
          position: absolute;
          inset: 0;
          background-image: 
            linear-gradient(rgba(197, 160, 89, 0.07) 1px, transparent 1px),
            linear-gradient(90deg, rgba(197, 160, 89, 0.07) 1px, transparent 1px);
          background-size: 20px 20px;
          pointer-events: none;
          z-index: 1;
        }

        /* Sharp corner brackets */
        .corner-bracket {
          position: absolute;
          width: 10px;
          height: 10px;
          pointer-events: none;
          z-index: 3;
        }

        .bracket-tl {
          top: 0;
          left: 0;
          border-top: 3px solid #8e6c1e;
          border-left: 3px solid #8e6c1e;
        }

        .bracket-tr {
          top: 0;
          right: 0;
          border-top: 3px solid #8e6c1e;
          border-right: 3px solid #8e6c1e;
        }

        .bracket-bl {
          bottom: 0;
          left: 0;
          border-bottom: 3px solid #8e6c1e;
          border-left: 3px solid #8e6c1e;
        }

        .bracket-br {
          bottom: 0;
          right: 0;
          border-bottom: 3px solid #8e6c1e;
          border-right: 3px solid #8e6c1e;
        }

        .ad-light-content {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 26px;
          position: relative;
          z-index: 2;
        }

        /* Column 1 */
        .col-info {
          flex: 1.3;
          min-width: 0;
        }

        .ad-pill-row {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 7px;
        }

        .ad-label {
          font-size: 0.62rem;
          font-weight: 900;
          letter-spacing: 1.8px;
          color: #ffffff;
          background: #8e6c1e;
          padding: 3px 7px;
          border-radius: 0px; /* Sharp */
          display: inline-block;
        }

        .live-status {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-size: 0.68rem;
          font-weight: 800;
          color: #8e6c1e;
          letter-spacing: 1.2px;
        }

        .live-square {
          width: 6px;
          height: 6px;
          background: #d4af37;
          display: inline-block;
          box-shadow: 0 0 5px #d4af37;
        }

        .city-pill {
          font-size: 0.65rem;
          font-weight: 800;
          color: #111111;
          background: #f4edd4;
          padding: 2px 8px;
          border-radius: 0px; /* Sharp */
          border: 1px solid #d4af37;
          letter-spacing: 0.5px;
        }

        .ad-main-heading {
          font-size: 1.42rem;
          font-weight: 900;
          color: #111111;
          line-height: 1.2;
          margin: 0 0 6px;
          letter-spacing: -0.01em;
        }

        .ad-main-heading span {
          color: #8e6c1e;
          font-weight: 700;
        }

        .ad-venue {
          display: flex;
          align-items: center;
          gap: 6px;
          font-size: 0.82rem;
          color: #555555;
          font-weight: 500;
        }

        .ad-venue i {
          color: #8e6c1e;
          font-size: 0.76rem;
        }

        /* Column 2 */
        .col-stats {
          display: flex;
          align-items: stretch;
          gap: 12px;
          flex: 1.35;
          border-left: 1px solid rgba(197, 160, 89, 0.35);
          border-right: 1px solid rgba(197, 160, 89, 0.35);
          padding: 0 22px;
        }

        .stat-card {
          background: #fbfbfd;
          border: 1px solid rgba(0, 0, 0, 0.08);
          border-radius: 0px; /* Sharp */
          padding: 10px 14px;
          display: flex;
          flex-direction: column;
          justify-content: center;
          flex: 1;
        }

        .gold-stat-card {
          background: #fdfaf2;
          border: 1px solid #d4af37;
        }

        .stat-label {
          font-size: 0.65rem;
          font-weight: 800;
          letter-spacing: 1px;
          color: #777777;
          margin-bottom: 3px;
          display: flex;
          align-items: center;
          gap: 5px;
        }

        .gold-label {
          color: #8e6c1e;
        }

        .stat-value {
          font-size: 0.95rem;
          font-weight: 800;
          color: #111111;
          line-height: 1.2;
        }

        .gold-value {
          font-size: 1.05rem;
          font-weight: 900;
          color: #8e6c1e;
        }

        .stat-note {
          font-size: 0.68rem;
          color: #666666;
          margin-top: 2px;
          font-weight: 500;
        }

        /* Column 3 */
        .col-cta {
          display: flex;
          flex-direction: column;
          gap: 8px;
          min-width: 195px;
        }

        .btn-pass {
          background: linear-gradient(135deg, #d4af37 0%, #b88d37 100%);
          color: #ffffff !important;
          border: 1px solid #b88d37;
          border-radius: 0px; /* Sharp */
          padding: 11px 18px;
          font-size: 0.78rem;
          font-weight: 900;
          letter-spacing: 1.2px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          text-decoration: none !important;
          transition: all 0.25s ease;
          box-shadow: 0 4px 14px rgba(184, 141, 55, 0.3);
        }

        .btn-pass:hover {
          background: #111111;
          border-color: #111111;
          color: #f7e2a9 !important;
          transform: translateY(-2px);
          box-shadow: 0 8px 20px rgba(0, 0, 0, 0.2);
        }

        .btn-details {
          background: transparent;
          color: #111111 !important;
          border: 1.5px solid #111111;
          border-radius: 0px; /* Sharp */
          padding: 8px 18px;
          font-size: 0.72rem;
          font-weight: 800;
          letter-spacing: 1px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          text-decoration: none !important;
          transition: all 0.2s ease;
        }

        .btn-details:hover {
          background: #111111;
          color: #ffffff !important;
        }

        /* Sharp Dismiss Button */
        .btn-close-ad {
          position: absolute;
          top: 0;
          right: 0;
          width: 32px;
          height: 32px;
          background: #f4f5f8;
          border: none;
          border-left: 1px solid #d4af37;
          border-bottom: 1px solid #d4af37;
          border-radius: 0px; /* Sharp */
          color: #666666;
          font-size: 0.78rem;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.2s ease;
          z-index: 5;
        }

        .btn-close-ad:hover {
          background: #8e6c1e;
          color: #ffffff;
        }

        /* Responsive */
        @media (max-width: 991px) {
          .ad-light-content {
            flex-direction: column;
            align-items: stretch;
            gap: 16px;
          }

          .col-stats {
            border: none;
            padding: 0;
          }

          .col-cta {
            flex-direction: row;
          }

          .col-cta a {
            flex: 1;
          }
        }

        @media (max-width: 600px) {
          .ad-light-wrapper {
            padding: 18px 16px;
          }

          .ad-main-heading {
            font-size: 1.25rem;
          }

          .col-stats {
            flex-direction: column;
          }

          .col-cta {
            flex-direction: column;
          }
        }
      `}</style>
    </div>
  );
};

export default OfferBlog;
