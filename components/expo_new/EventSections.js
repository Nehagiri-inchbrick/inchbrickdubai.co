import React, { useState, useMemo, useRef, useEffect, useCallback } from "react";
import styles from "../../styles/expo_new/EventSections.module.css";
import Image from "next/image";
import Link from "next/link";
import { expoDateFormat, imageKitLoader } from "@/helper/Helper";
import { staticBlurDataUrl } from "@/utils/staticBlurDataUrl";

const ACTIVE_STATUSES = ["ACTIVE", "ONGOING", "IN_PROGRESS", "RUNNING"];

const normalizeStatus = (status) =>
  typeof status === "string" ? status.trim().toUpperCase() : "";

const getEventDateString = (date) => {
  if (!date) return "";
  try {
    const formatted = expoDateFormat(date);
    return Array.isArray(formatted)
      ? formatted.join(", ")
      : String(formatted || date);
  } catch (err) {
    return String(date || "");
  }
};

/* Sort helper for upcoming events date-wise */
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

/* Helper for country flag */
const getCountryFlag = (country = "", city = "") => {
  const str = `${country} ${city}`.toLowerCase();
  if (str.includes("nigeria") || str.includes("lagos") || str.includes("abuja")) return "🇳🇬";
  if (str.includes("united kingdom") || str.includes("london") || str.includes("uk")) return "🇬🇧";
  if (str.includes("india") || str.includes("mumbai") || str.includes("delhi")) return "🇮🇳";
  if (str.includes("ghana") || str.includes("accra")) return "🇬🇭";
  if (str.includes("kenya") || str.includes("nairobi")) return "🇰🇪";
  if (str.includes("uae") || str.includes("dubai")) return "🇦🇪";
  if (str.includes("south africa")) return "🇿🇦";
  return "🌐";
};

/* Curated premier sold-out international past expos across countries */
const CURATED_PAST_EXPOS = [
  {
    id: "past-london-1",
    eventName: "Dubai Luxury Property Showcase – London Mayfair Edition",
    country: "United Kingdom",
    city: "London",
    flag: "🇬🇧",
    venue: "The Dorchester, Park Lane, Mayfair",
    eventDate: "12th Oct 2024, 13th Oct 2024",
    slug: "dubai-property-expo-london-2024",
    image: "/images/dubai-frame-expo.jpg",
    attendees: "1,200+ Investors",
    developersCount: "14 Developers",
    salesHighlight: "£42M+ Allocated",
  },
  {
    id: "past-lagos-1",
    eventName: "Dubai Real Estate & Living Expo – Lagos 2nd Edition",
    country: "Nigeria",
    city: "Lagos",
    flag: "🇳🇬",
    venue: "Eko Hotels & Suites, Victoria Island",
    eventDate: "28th Sep 2024, 29th Sep 2024",
    slug: "dubai-property-expo-lagos-2024",
    image: "/images/dubai-skyline-bg.jpg",
    attendees: "1,850+ Investors",
    developersCount: "16 Developers",
    salesHighlight: "AED 65M+ Booked",
  },
  {
    id: "past-mumbai-1",
    eventName: "Dubai Mega Property Investment Conclave – Mumbai",
    country: "India",
    city: "Mumbai",
    flag: "🇮🇳",
    venue: "The Taj Mahal Palace, Colaba",
    eventDate: "17th Aug 2024, 18th Aug 2024",
    slug: "dubai-property-expo-mumbai-2024",
    image: "/images/banner.jpg",
    attendees: "2,100+ Investors",
    developersCount: "18 Developers",
    salesHighlight: "₹240 Cr+ Inquiries",
  },
  {
    id: "past-abuja-1",
    eventName: "Dubai Capital & Residency Expo – Abuja",
    country: "Nigeria",
    city: "Abuja",
    flag: "🇳🇬",
    venue: "Transcorp Hilton Abuja, Maitama",
    eventDate: "06th Jul 2024, 07th Jul 2024",
    slug: "dubai-property-expo-abuja-2024",
    image: "/images/events-hero-banner.jpg",
    attendees: "980+ Investors",
    developersCount: "12 Developers",
    salesHighlight: "AED 38M+ Booked",
  },
  {
    id: "past-accra-1",
    eventName: "Dubai Prime Real Estate Showcase – Accra",
    country: "Ghana",
    city: "Accra",
    flag: "🇬🇭",
    venue: "Mövenpick Ambassador Hotel, Independence Ave",
    eventDate: "15th Jun 2024, 16th Jun 2024",
    slug: "dubai-property-expo-accra-2024",
    image: "/images/hero-residence-night.jpg",
    attendees: "850+ Investors",
    developersCount: "10 Developers",
    salesHighlight: "AED 28M+ Allocated",
  },
  {
    id: "past-delhi-1",
    eventName: "Dubai High-Net-Worth Property Conclave – New Delhi",
    country: "India",
    city: "New Delhi",
    flag: "🇮🇳",
    venue: "The Oberoi, Dr Zakir Hussain Marg",
    eventDate: "20th Apr 2024, 21st Apr 2024",
    slug: "dubai-property-expo-delhi-2024",
    image: "/images/market-skyline.jpg",
    attendees: "1,450+ Investors",
    developersCount: "15 Developers",
    salesHighlight: "₹180 Cr+ Inquiries",
  },
];

/* ========================================================
   1. VIP EXPO PERKS (WHY ATTEND OUR EXPO)
   ======================================================== */
export const ExpoPerks = ({ section = null }) => {
  const perks = [
    {
      icon: "fa-solid fa-handshake-simple",
      title: "Direct Developer Access",
      desc: "Meet authorized senior directors from Emaar, Damac, Sobha & Danube with zero intermediary markups.",
    },
    {
      icon: "fa-solid fa-tags",
      title: "Expo-Exclusive Pricing",
      desc: "Unlock on-spot price reductions, 1% monthly payment schedules, and 100% waived Dubai Land Department (DLD) fees.",
    },
    {
      icon: "fa-solid fa-passport",
      title: "UAE Golden Visa Liaison",
      desc: "Receive complimentary government visa processing for you and your family on qualifying investments of AED 2M+.",
    },
    {
      icon: "fa-solid fa-plane-departure",
      title: "Complimentary Dubai Trip",
      desc: "Reserve an off-plan residence at the expo and receive reimbursed round-trip flight tickets and luxury 5-star hotel stays.",
    },
  ];

  return (
    <section className={`${styles.section} ${styles.sectionLight}`} style={{ paddingBottom: "20px" }}>
      <div className={styles.container}>
        <div className={styles.sectionHeaderCenter}>
          <div className={`${styles.sectionKicker} ${styles.sectionKickerCenter}`}>
            VIP Buyer Privileges
          </div>
          <h2 className={styles.sectionTitle}>
            {section?.sectionHeading || (
              <>
                Why Attend The <em>Dubai Property Expo</em>
              </>
            )}
          </h2>
          <p className={styles.sectionDesc} style={{ margin: "0 auto" }}>
            {section?.sectionSubHeading ||
              "Experience an elite real estate showcase featuring world-class properties, private consultation lounges, and investment advisory under one roof."}
          </p>
        </div>

        <div className={styles.perksGrid}>
          {perks.map((perk, i) => (
            <div key={i} className={styles.perkCard}>
              <div className={styles.perkCardNumber}>0{i + 1}</div>
              <div className={styles.perkIconWrapper}>
                <i className={perk.icon} />
              </div>
              <h3 className={styles.perkTitle}>{perk.title}</h3>
              <p className={styles.perkDesc}>{perk.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

/* ========================================================
   2. EXPLORE OUR GLOBAL SHOWCASES (SHORT & UNIQUE PAST SLIDER)
   Compact architectural slider with city-filmstrip scrubber
   ======================================================== */
export const EventsMasterSection = ({ events = [], section = null }) => {
  const [selectedCountry, setSelectedCountry] = useState("ALL");
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const trackRef = useRef(null);

  /* Extract API past events */
  const apiPastEvents = useMemo(() => {
    const rawEvents = Array.isArray(events) ? events : [];
    return rawEvents
      .filter((e) => {
        const s = normalizeStatus(e.status);
        return s === "COMPLETED" || s === "PAST";
      })
      .map((e) => {
        const rawImage = e.venue_img || e.thumbnail;
        return {
          id: e.id || e.slug,
          eventName: e.eventName || `Dubai Property Showcase in ${e.city}`,
          country:
            e.country ||
            (e.city?.toLowerCase().includes("lagos")
              ? "Nigeria"
              : e.city?.toLowerCase().includes("london")
              ? "United Kingdom"
              : "UAE"),
          city: e.city || "Dubai",
          flag: getCountryFlag(e.country, e.city),
          venue: e.venue || "Luxury Hotel & Convention Centre",
          eventDate: getEventDateString(e.eventDate) || "Concluded Showcase",
          slug: e.slug || "",
          image: rawImage || "/images/dubai-skyline-bg.jpg",
          isCdnImage: Boolean(rawImage && !rawImage.startsWith("/")),
          attendees: e.attendees || "1,000+ Investors",
          developersCount: e.developersCount || "12+ Developers",
          salesHighlight: e.salesHighlight || "Sold Out",
        };
      });
  }, [events]);

  /* Combined past events */
  const allPastList = useMemo(() => {
    const apiSlugs = new Set(apiPastEvents.map((e) => e.slug || e.eventName));
    return [
      ...apiPastEvents,
      ...CURATED_PAST_EXPOS.filter(
        (c) => !apiSlugs.has(c.slug) && !apiSlugs.has(c.eventName)
      ),
    ];
  }, [apiPastEvents]);

  /* Build country filter pills */
  const countryTabs = useMemo(() => {
    const counts = {};
    allPastList.forEach((e) => {
      const c = e.country || "Other";
      counts[c] = (counts[c] || 0) + 1;
    });

    const tabs = [{ id: "ALL", label: "All", count: allPastList.length, flag: "🌐" }];

    Object.keys(counts).forEach((country) => {
      tabs.push({
        id: country,
        label: country === "United Kingdom" ? "UK" : country,
        count: counts[country],
        flag: getCountryFlag(country, ""),
      });
    });

    return tabs;
  }, [allPastList]);

  /* Filtered past list */
  const filteredPast = useMemo(() => {
    if (selectedCountry === "ALL") return allPastList;
    return allPastList.filter(
      (e) => (e.country || "").toUpperCase() === selectedCountry.toUpperCase()
    );
  }, [allPastList, selectedCountry]);

  /* Scroll slider to specific card index */
  const scrollToSlide = useCallback(
    (idx) => {
      if (!filteredPast.length) return;
      const safeIdx = ((idx % filteredPast.length) + filteredPast.length) % filteredPast.length;
      setActiveIndex(safeIdx);
      const track = trackRef.current;
      if (!track) return;
      const cardEl = track.children[safeIdx];
      if (cardEl) {
        track.scrollTo({
          left: cardEl.offsetLeft - track.offsetLeft,
          behavior: "smooth",
        });
      }
    },
    [filteredPast.length]
  );

  /* Reset to first slide when filter changes */
  const handleSelectCountry = (countryId) => {
    setSelectedCountry(countryId);
    setActiveIndex(0);
    if (trackRef.current) {
      trackRef.current.scrollTo({ left: 0, behavior: "smooth" });
    }
  };

  /* Sync activeIndex when user manually scrolls/swipes */
  const handleTrackScroll = () => {
    const track = trackRef.current;
    if (!track || !track.children.length) return;
    const scrollLeft = track.scrollLeft;
    let closestIdx = 0;
    let minDiff = Infinity;
    Array.from(track.children).forEach((child, idx) => {
      const diff = Math.abs(child.offsetLeft - track.offsetLeft - scrollLeft);
      if (diff < minDiff) {
        minDiff = diff;
        closestIdx = idx;
      }
    });
    if (closestIdx !== activeIndex) {
      setActiveIndex(closestIdx);
    }
  };

  /* Subtle auto-advance every 5s when not hovered */
  useEffect(() => {
    if (isPaused || filteredPast.length <= 1) return;
    const timer = setInterval(() => {
      scrollToSlide(activeIndex + 1);
    }, 5000);
    return () => clearInterval(timer);
  }, [isPaused, activeIndex, filteredPast.length, scrollToSlide]);

  return (
    <section
      className={`${styles.section} ${styles.sectionLight} ${styles.pastSectionCompact}`}
      id="events"
    >
      <div className={styles.container}>
        {/* Compact Top Bar: Heading + Country Pills + Arrow Controls */}
        <div className={styles.pastHeaderRow}>
          <div className={styles.pastHeaderLeft}>
            <div className={styles.sectionKicker} style={{ marginBottom: "6px" }}>
              {section?.sectionSubHeading || "PROVEN SUCCESS • PAST SHOWCASES"}
            </div>
            <h2 className={styles.sectionTitle} style={{ marginBottom: "0" }}>
              {section?.sectionHeading || (
                <>
                  Explore Our <em>Global Showcases</em>
                </>
              )}
            </h2>
          </div>

          <div className={styles.pastHeaderRight}>
            {/* Compact Country Pills */}
            <div className={styles.pastTabListCompact}>
              {countryTabs.map((tab) => {
                const isActive = selectedCountry === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => handleSelectCountry(tab.id)}
                    className={`${styles.pastTabBtn} ${
                      isActive ? styles.pastTabBtnActive : ""
                    }`}
                  >
                    <span className={styles.pastTabFlag}>{tab.flag}</span>
                    <span className={styles.pastTabLabel}>{tab.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Counter + Prev/Next Buttons */}
            <div className={styles.sliderControls}>
              <span className={styles.sliderCounter}>
                <strong>{String(activeIndex + 1).padStart(2, "0")}</strong>
                <span>/</span>
                <span>{String(filteredPast.length).padStart(2, "0")}</span>
              </span>
              <button
                type="button"
                aria-label="Previous showcase"
                className={styles.sliderArrowBtn}
                onClick={() => scrollToSlide(activeIndex - 1)}
              >
                <i className="fa-solid fa-arrow-left" />
              </button>
              <button
                type="button"
                aria-label="Next showcase"
                className={styles.sliderArrowBtn}
                onClick={() => scrollToSlide(activeIndex + 1)}
              >
                <i className="fa-solid fa-arrow-right" />
              </button>
            </div>
          </div>
        </div>

        {/* Unique Architectural Horizontal Slider */}
        <div
          className={styles.sliderStage}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <div
            ref={trackRef}
            className={styles.pastSliderTrack}
            onScroll={handleTrackScroll}
          >
            {filteredPast.map((item, idx) => {
              const isSpotlight = idx === activeIndex;
              return (
                <article
                  key={item.id}
                  onClick={() => setActiveIndex(idx)}
                  className={`${styles.pastSlideCard} ${
                    isSpotlight ? styles.pastSlideCardActive : ""
                  }`}
                >
                  {/* Gold Corner Accent */}
                  <span className={styles.slideCornerAccent} aria-hidden="true" />

                  {/* Compact Visual */}
                  <div className={styles.pastSlideVisual}>
                    <div className={styles.soldOutBadge}>
                      <i className="fa-solid fa-crown" />
                      <span>Sold Out</span>
                    </div>

                    <div className={styles.pastCityPill}>
                      <span>{item.flag}</span>
                      <span>
                        {item.city}, {item.country}
                      </span>
                    </div>

                    {item.isCdnImage ? (
                      <Image
                        loader={imageKitLoader}
                        src={item.image}
                        alt={item.eventName}
                        fill
                        placeholder="blur"
                        blurDataURL={staticBlurDataUrl()}
                        className={styles.pastExpoImg}
                        sizes="(max-width: 768px) 88vw, (max-width: 1200px) 46vw, 32vw"
                      />
                    ) : (
                      <Image
                        src={item.image}
                        alt={item.eventName}
                        fill
                        className={styles.pastExpoImg}
                        sizes="(max-width: 768px) 88vw, (max-width: 1200px) 46vw, 32vw"
                      />
                    )}
                    <div className={styles.pastExpoVisualOverlay} />
                  </div>

                  {/* Compact Body */}
                  <div className={styles.pastSlideBody}>
                    <div className={styles.pastSlideTopMeta}>
                      <span className={styles.pastSlideDate}>
                        <i className="fa-regular fa-calendar" /> {item.eventDate}
                      </span>
                      <span className={styles.pastSlideHighlight}>
                        {item.salesHighlight || "Sold Out"}
                      </span>
                    </div>

                    <h3 className={styles.pastSlideTitle}>{item.eventName}</h3>

                    <div className={styles.pastSlideVenue}>
                      <i className="fa-solid fa-location-dot" />
                      <span>{item.venue}</span>
                    </div>

                    <div className={styles.pastSlideFooter}>
                      <div className={styles.pastSlideMetrics}>
                        <span>{item.attendees || "1,000+"}</span>
                        <span className={styles.metricDot}>•</span>
                        <span>{item.developersCount || "14+ Developers"}</span>
                      </div>

                      <Link
                        href={item.slug ? `/events/${item.slug}` : "#gallery"}
                        className={styles.pastSlideLink}
                      >
                        <span>Highlights</span>
                        <i className="fa-solid fa-arrow-right" />
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* Unique Interactive City Filmstrip Scrubber */}
        {filteredPast.length > 1 && (
          <div className={styles.cityScrubber}>
            {filteredPast.map((item, idx) => {
              const isCurrent = idx === activeIndex;
              return (
                <button
                  key={`scrubber-${item.id}`}
                  type="button"
                  onClick={() => scrollToSlide(idx)}
                  className={`${styles.cityScrubberItem} ${
                    isCurrent ? styles.cityScrubberItemActive : ""
                  }`}
                >
                  <span className={styles.scrubberFlag}>{item.flag}</span>
                  <span className={styles.scrubberCity}>{item.city}</span>
                  <span className={styles.scrubberBar} />
                </button>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};

/* Quick Stats, VIP CTA, etc. */
export const QuickStats = ({ pastCount = 0, cityCount = 0 }) => (
  <section className={`${styles.section} ${styles.sectionAlt}`} style={{ paddingTop: "20px", paddingBottom: "50px" }}>
    <div className={styles.container}>
      <div className={styles.quickStats}>
        <div className={styles.quickStatItem}>
          <i className={`fa-solid fa-calendar-check ${styles.quickStatIcon}`} />
          <div className={styles.quickStatNum}>
            {pastCount > 0 ? pastCount : 50}<span>+</span>
          </div>
          <div className={styles.quickStatLabel}>Global Expos Hosted</div>
        </div>

        <div className={styles.quickStatItem}>
          <i className={`fa-solid fa-globe ${styles.quickStatIcon}`} />
          <div className={styles.quickStatNum}>
            {cityCount > 0 ? cityCount : 15}<span>+</span>
          </div>
          <div className={styles.quickStatLabel}>International Cities</div>
        </div>

        <div className={styles.quickStatItem}>
          <i className={`fa-solid fa-users ${styles.quickStatIcon}`} />
          <div className={styles.quickStatNum}>
            10K<span>+</span>
          </div>
          <div className={styles.quickStatLabel}>Qualified Investors</div>
        </div>

        <div className={styles.quickStatItem}>
          <i className={`fa-solid fa-building-circle-check ${styles.quickStatIcon}`} />
          <div className={styles.quickStatNum}>
            200<span>+</span>
          </div>
          <div className={styles.quickStatLabel}>Luxury Projects</div>
        </div>
      </div>
    </div>
  </section>
);

export const VipPassCta = ({ section = null }) => (
  <section className={`${styles.section} ${styles.sectionLight}`} style={{ paddingTop: "20px", paddingBottom: "60px" }}>
    <div className={styles.container}>
      <div className={styles.vipCtaWrapper}>
        <div className={styles.vipCtaGrid}>
          <div>
            <div className={styles.sectionKicker} style={{ color: "#dfb48d" }}>
              Private Investor Invitation
            </div>
            <h2 className={styles.vipCtaTitle}>
              {section?.sectionHeading || (
                <>
                  Can&apos;t Find An Event In Your City? <em>Request A Private Briefing.</em>
                </>
              )}
            </h2>
            <p className={styles.vipCtaDesc}>
              {section?.sectionSubHeading ||
                "Our senior Dubai portfolio managers travel regularly for private consultations. Get personalized off-plan project previews, customized payment schedules, and Golden Visa advisory tailored to your wealth goals."}
            </p>
          </div>

          <div className={styles.vipCtaActions}>
            <Link href="/expo-invitation" className={styles.vipCtaBtn}>
              <span>Reserve Complimentary Pass</span>
              <i className="fa-solid fa-arrow-right" />
            </Link>
            <div className={styles.vipCtaNote}>
              <i className="fa-solid fa-shield-halved" /> 100% Free Consultation • Zero Brokerage Fee
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

/* Backwards-compatible stubs */
export const CurrentEvents = () => null;
export const UpcomingEvents = () => null;
export const PastEvents = () => null;
