import React from "react";
import Image from "next/image";
import Link from "next/link";
import styles from "../../styles/expo_new/EventsBanner.module.css";
import { imageKitLoader, expoDateFormat } from "@/helper/Helper";

const ACTIVE_STATUSES = ["ACTIVE", "ONGOING", "IN_PROGRESS", "RUNNING"];

/* Safe date string helper */
const safeDate = (date) => {
  if (!date) return "";
  try {
    const r = expoDateFormat(date);
    return Array.isArray(r) ? r.join(", ") : String(r || date);
  } catch {
    return String(date);
  }
};

/* Sort helper for upcoming events by first date ascending */
const getFirstDateMs = (eventDate) => {
  if (!eventDate) return Infinity;
  try {
    const first = String(eventDate).split(",")[0].trim();
    if (first.includes("-")) {
      const parts = first.split("-");
      if (parts.length === 3) {
        if (parts[0].length === 4) {
          return new Date(first).getTime() || Infinity;
        } else {
          const [d, m, y] = parts;
          return new Date(`${y}-${m}-${d}`).getTime() || Infinity;
        }
      }
    }
    const parsed = new Date(first).getTime();
    return isNaN(parsed) ? Infinity : parsed;
  } catch {
    return Infinity;
  }
};

function EventsBanner({ event = [], developer = [] }) {
  const normalizedEvents = Array.isArray(event)
    ? event.map((e) => ({ ...e, status: (e.status || "").toUpperCase() }))
    : [];

  /* ---- Active / Featured expo ---- */
  const activeEvent = normalizedEvents.find((e) =>
    ACTIVE_STATUSES.includes(e.status)
  );
  const featuredUpcoming = normalizedEvents.find(
    (e) => e.status === "UPCOMING" && Number(e.default_status) === 1
  );
  const featured = activeEvent || featuredUpcoming || normalizedEvents[0] || null;

  /* Data values matching user reference design with dynamic fallback */
  const eventCity = featured?.city || "Lagos";
  const eventEdition = featured?.edition || "3rd Edition";
  const eventVenue = featured?.venue || "Eko Hotels & Suites, Victoria Island, Lagos";
  const eventDateStr = featured?.eventDate
    ? safeDate(featured.eventDate)
    : "5th Dec 2026, 6th Dec 2026";

  /* Frame image (sunset Burj Khalifa palm or dynamic venue image) */
  const rawFrameImage = featured?.venue_img || featured?.thumbnail;
  const frameImage = rawFrameImage || "/images/dubai-frame-expo.jpg";
  const isCdnFrame = Boolean(rawFrameImage && !rawFrameImage.startsWith("/"));

  /* ---- Upcoming expos sorted date-wise (earliest first) ---- */
  const upcomingExpos = normalizedEvents
    .filter(
      (e) =>
        e.status === "UPCOMING" &&
        (featured ? e.id !== featured.id && e.slug !== featured.slug : true)
    )
    .sort((a, b) => getFirstDateMs(a.eventDate) - getFirstDateMs(b.eventDate));

  /* Next upcoming event for top-right card */
  const nextEvent = upcomingExpos[0] || null;
  const nextCity = nextEvent?.city
    ? nextEvent.country
      ? `${nextEvent.city}, ${nextEvent.country}`
      : nextEvent.city
    : "Lagos, Nigeria";
  const nextDate = nextEvent?.eventDate ? safeDate(nextEvent.eventDate) : "5–6 Dec 2026";

  /* ---- Top Developer logos ---- */
  const topDevelopers = Array.isArray(developer)
    ? developer.filter((d) => Boolean(d.logo)).slice(0, 8)
    : [];

  return (
    <>
      {/* ================= HERO BANNER SECTION ================= */}
      <section className={styles.bannerHero} id="home">
        {/* Clean Dubai Waterfront Skyline Background */}
        <div className={styles.bgImageWrapper}>
          <Image
            src="/images/dubai-skyline-bg.jpg"
            alt="Dubai Skyline Waterfront"
            fill
            priority
            className={styles.bgImage}
            sizes="100vw"
          />
          <div className={styles.bgOverlay} />
        </div>

        {/* Hero Content Container */}
        <div className={styles.container}>
          <div className={styles.heroGrid}>

            {/* ================= LEFT COLUMN ================= */}
            <div className={styles.leftCol}>
              {/* 1. Live Badge */}
              <div className={styles.liveBadge}>
                <span className={styles.targetWrapper}>
                  <span className={styles.targetRing} />
                  <span className={styles.targetDot} />
                </span>
                <span className={styles.liveBadgeText}>
                  LIVE NOW — {eventCity.toUpperCase()}
                </span>
              </div>

              {/* 2. Main Headline */}
              <h1 className={styles.headline}>
                <span className={styles.headlineLine1}>Dubai Property Expo</span>
                <span className={styles.headlineLine2}>
                  in {eventCity} – <span className={styles.goldEdition}>{eventEdition}</span>
                </span>
              </h1>

              {/* 3. Subtitle with Cursive Luxury Serif */}
              <p className={styles.subHeadline}>
                Experience <span className={styles.luxurySerif}>Dubai Luxury</span> &amp; Global Living
              </p>

              {/* 4. Three Event Detail Pills */}
              <div className={styles.eventPillsRow}>
                <div className={styles.eventPill}>
                  <i className={`fa-solid fa-location-dot ${styles.pillIcon}`} />
                  <span>{eventCity}</span>
                </div>

                <div className={styles.eventPill}>
                  <i className={`fa-solid fa-hotel ${styles.pillIcon}`} />
                  <span>{eventVenue}</span>
                </div>

                <div className={styles.eventPill}>
                  <i className={`fa-solid fa-calendar-days ${styles.pillIcon}`} />
                  <span>{eventDateStr}</span>
                </div>
              </div>

              {/* 5. Action Button & Three Perks Inline */}
              <div className={styles.actionPerksRow}>
                <Link href="/expo-invitation" className={styles.btnVip}>
                  <span>Get Free VIP Pass</span>
                  <i className="fa-solid fa-arrow-right" />
                </Link>

                <div className={styles.perksList}>
                  <div className={styles.perkItem}>
                    <i className={`fa-solid fa-crown ${styles.perkIcon}`} />
                    <span>Premium Properties</span>
                  </div>

                  <div className={styles.perkItem}>
                    <i className={`fa-solid fa-globe ${styles.perkIcon}`} />
                    <span>10-Year UAE Golden Visa</span>
                  </div>

                  <div className={styles.perkItem}>
                    <i className={`fa-solid fa-handshake-angle ${styles.perkIcon}`} />
                    <span>Expo-Exclusive Pricing</span>
                  </div>
                </div>
              </div>

              {/* 6. Subtle Gold Swoosh in the water reflection */}
              <div className={styles.swooshWrapper} aria-hidden="true">
                <svg viewBox="0 0 520 20" fill="none" className={styles.swooshSvg}>
                  <path
                    d="M 4 16 Q 260 2 516 16"
                    stroke="url(#goldSwooshGrad2)"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                  <defs>
                    <linearGradient id="goldSwooshGrad2" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#f0ce6e" stopOpacity="0" />
                      <stop offset="20%" stopColor="#f0ce6e" stopOpacity="0.75" />
                      <stop offset="50%" stopColor="#fceda6" stopOpacity="0.95" />
                      <stop offset="80%" stopColor="#f0ce6e" stopOpacity="0.75" />
                      <stop offset="100%" stopColor="#f0ce6e" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>
            </div>

            {/* ================= RIGHT COLUMN (3D TILTED FRAME & NEXT EVENT) ================= */}
            <div className={styles.rightCol}>
              <div className={styles.visualStage}>

                {/* Next Event Floating Badge Card */}
                <div className={styles.nextEventBox}>
                  <div className={styles.nextEventHeader}>
                    <i className="fa-solid fa-calendar-days" />
                    <span>Next Event</span>
                  </div>
                  <Link
                    href={nextEvent?.slug ? `/events/${nextEvent.slug}` : "/expo-invitation"}
                    className={styles.nextEventBody}
                  >
                    <div className={styles.nextEventDetails}>
                      <div className={styles.nextEventCity}>
                        <i className="fa-solid fa-location-dot" />
                        <span>{nextCity}</span>
                      </div>
                      <div className={styles.nextEventDate}>
                        <i className="fa-solid fa-calendar" />
                        <span>{nextDate}</span>
                      </div>
                    </div>
                    <div className={styles.nextEventArrow}>
                      <i className="fa-solid fa-arrow-right" />
                    </div>
                  </Link>
                </div>

                {/* Curved Golden Arrow from frame to Next Event box */}
                <div className={styles.curvedArrowWrap} aria-hidden="true">
                  <svg viewBox="0 0 90 60" fill="none" className={styles.curvedArrowSvg}>
                    <path
                      d="M 12 52 Q 45 10 76 18"
                      stroke="#f0ce6e"
                      strokeWidth="2.8"
                      strokeLinecap="round"
                      fill="none"
                    />
                    <polygon points="72,12 84,19 74,25" fill="#f0ce6e" />
                  </svg>
                </div>

                {/* 3D Tilted Perspective Frame with Glowing Gold Border */}
                <div className={styles.framePerspectiveWrap}>
                  <div className={styles.frameAmbientGlow} aria-hidden="true" />
                  <div className={styles.frameBackLayer} aria-hidden="true" />
                  <div className={styles.gold3dFrame}>
                    <div className={styles.frameInnerImageWrap}>
                      {isCdnFrame ? (
                        <Image
                          loader={imageKitLoader}
                          src={frameImage}
                          alt={featured?.eventName || "Dubai Expo"}
                          fill
                          priority
                          className={styles.frameImg}
                          sizes="(max-width: 992px) 100vw, 520px"
                        />
                      ) : (
                        <Image
                          src="/images/dubai-frame-expo.jpg"
                          alt="Dubai Burj Khalifa Sunset"
                          fill
                          priority
                          className={styles.frameImg}
                          sizes="(max-width: 992px) 100vw, 520px"
                        />
                      )}
                      <div className={styles.frameGlassShine} />
                      <div className={styles.frameCaptionBar}>
                        <span className={styles.frameCaptionTag}>
                          <i className="fa-solid fa-gem" /> VIP Showcase
                        </span>
                        <span className={styles.frameCaptionText}>
                          {eventCity} • Exclusive Waterfront &amp; Downtown Launches
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ================= DEVELOPER STRIP ================= */}
      {topDevelopers.length > 0 && (
        <div className={styles.developerStrip}>
          <div className={styles.developerContainer}>
            <div className={styles.stripHeader}>
              <span className={styles.stripLine} />
              <span className={styles.stripTitle}>
                Dubai&apos;s Leading Developers Partnered With Us
              </span>
              <span className={styles.stripLine} />
            </div>
            <div className={styles.developerRow}>
              {topDevelopers.map((dev, i) => (
                <div
                  key={dev.id || dev.slug || i}
                  className={styles.developerLogoItem}
                  title={dev.name}
                >
                  <Image
                    loader={imageKitLoader}
                    src={dev.logo}
                    alt={dev.name || "Dubai Developer"}
                    width={140}
                    height={38}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default EventsBanner;
