import React, { useState, useMemo } from "react";
import Link from "next/link";
import styles from "../../styles/expo_new/UpcomingGlobalEvents.module.css";
import { expoDateFormat } from "@/helper/Helper";

/* Helper to safely format date string */
const formatSafeDate = (date) => {
  if (!date) return "";
  try {
    const formatted = expoDateFormat(date);
    return Array.isArray(formatted)
      ? formatted.join(", ")
      : String(formatted || date);
  } catch {
    return String(date || "");
  }
};

/* Helper to parse dates into timestamp for strict chronological sorting */
const parseDateToMs = (dateStr) => {
  if (!dateStr) return Infinity;
  try {
    const first = String(dateStr).split(",")[0].trim();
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
    const t = new Date(first).getTime();
    return isNaN(t) ? Infinity : t;
  } catch {
    return Infinity;
  }
};

/* Helper to extract Month, Days, and Year for the luxury calendar badge */
const getCalendarBadge = (dateStr) => {
  const months = [
    "JAN", "FEB", "MAR", "APR", "MAY", "JUN",
    "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"
  ];
  try {
    if (!dateStr) return { month: "DEC", day: "05–06", year: "2026" };

    const first = String(dateStr).split(",")[0].trim();
    if (first.includes("-")) {
      const parts = first.split("-");
      if (parts.length === 3) {
        let d, m, y;
        if (parts[0].length === 4) {
          [y, m, d] = parts;
        } else {
          [d, m, y] = parts;
        }
        const mIdx = parseInt(m, 10) - 1;
        const month = months[mIdx] || "EXPO";

        const allDays = String(dateStr)
          .split(",")
          .map((s) => {
            const p = s.trim().split("-");
            return p.length === 3 ? (p[0].length === 4 ? p[2] : p[0]) : "";
          })
          .filter(Boolean);

        const day = allDays.length > 1 ? `${allDays[0]}–${allDays[allDays.length - 1]}` : d;
        return { month, day, year: y };
      }
    }
    const dateObj = new Date(first);
    if (!isNaN(dateObj.getTime())) {
      return {
        month: months[dateObj.getMonth()],
        day: String(dateObj.getDate()).padStart(2, "0"),
        year: String(dateObj.getFullYear()),
      };
    }
  } catch {
    // fallback
  }
  return { month: "EXPO", day: "2026", year: "DUBAI" };
};

/* Curated premier international upcoming expos across multiple countries */
const CURATED_GLOBAL_EXPOS = [
  {
    id: "timeline-1",
    eventName: "Dubai Luxury Property Showcase – Lagos 3rd Edition",
    country: "Nigeria",
    flag: "🇳🇬",
    city: "Lagos",
    venue: "Eko Hotels & Suites, Victoria Island",
    eventDate: "05-12-2026, 06-12-2026",
    timing: "10:00 AM – 08:00 PM (Free Entry)",
    slug: "dubai-property-expo-lagos-2026",
    statusBadge: "Next Event",
  },
  {
    id: "timeline-2",
    eventName: "Dubai Elite Real Estate Expo – London Mayfair",
    country: "United Kingdom",
    flag: "🇬🇧",
    city: "London",
    venue: "The May Fair Hotel, Stratton St, Mayfair",
    eventDate: "16-01-2027, 17-01-2027",
    timing: "10:30 AM – 07:30 PM (Free Entry)",
    slug: "dubai-property-expo-london-2027",
    statusBadge: "RSVP Open",
  },
  {
    id: "timeline-3",
    eventName: "Dubai Mega Property Investment Expo – Mumbai",
    country: "India",
    flag: "🇮🇳",
    city: "Mumbai",
    venue: "The St. Regis Mumbai, Lower Parel",
    eventDate: "23-01-2027, 24-01-2027",
    timing: "10:00 AM – 08:00 PM (Free Entry)",
    slug: "dubai-property-expo-mumbai-2027",
    statusBadge: "Selling Fast",
  },
  {
    id: "timeline-4",
    eventName: "Dubai Capital & Living Expo – Abuja Grand Edition",
    country: "Nigeria",
    flag: "🇳🇬",
    city: "Abuja",
    venue: "Transcorp Hilton Abuja, Aguiyi Ironsi St",
    eventDate: "06-02-2027, 07-02-2027",
    timing: "10:00 AM – 07:00 PM (Free Entry)",
    slug: "dubai-property-expo-abuja-2027",
    statusBadge: "RSVP Open",
  },
  {
    id: "timeline-5",
    eventName: "Dubai Luxury Living Exhibition – Accra",
    country: "Ghana",
    flag: "🇬🇭",
    city: "Accra",
    venue: "Kempinski Hotel Gold Coast City, Gamel Abdul Nasser Ave",
    eventDate: "14-02-2027, 15-02-2027",
    timing: "11:00 AM – 08:00 PM (Free Entry)",
    slug: "dubai-property-expo-accra-2027",
    statusBadge: "Pre-Register",
  },
  {
    id: "timeline-6",
    eventName: "Dubai Premier Property Expo – New Delhi",
    country: "India",
    flag: "🇮🇳",
    city: "New Delhi",
    venue: "The Leela Palace, Chanakyapuri, Diplomatic Enclave",
    eventDate: "27-02-2027, 28-02-2027",
    timing: "10:00 AM – 08:00 PM (Free Entry)",
    slug: "dubai-property-expo-delhi-2027",
    statusBadge: "RSVP Open",
  },
  {
    id: "timeline-7",
    eventName: "Dubai Real Estate & Golden Visa Show – Nairobi",
    country: "Kenya",
    flag: "🇰🇪",
    city: "Nairobi",
    venue: "Villa Rosa Kempinski, Chiromo Road",
    eventDate: "13-03-2027, 14-03-2027",
    timing: "10:30 AM – 07:30 PM (Free Entry)",
    slug: "dubai-property-expo-nairobi-2027",
    statusBadge: "Upcoming",
  },
];

/* Helper to map country names to flags */
const getCountryFlag = (country = "") => {
  const c = country.toLowerCase();
  if (c.includes("nigeria")) return "🇳🇬";
  if (c.includes("united kingdom") || c.includes("uk") || c.includes("london")) return "🇬🇧";
  if (c.includes("india")) return "🇮🇳";
  if (c.includes("ghana")) return "🇬🇭";
  if (c.includes("kenya")) return "🇰🇪";
  if (c.includes("uae") || c.includes("dubai")) return "🇦🇪";
  if (c.includes("singapore")) return "🇸🇬";
  if (c.includes("saudi") || c.includes("ksa")) return "🇸🇦";
  if (c.includes("south africa")) return "🇿🇦";
  return "🌐";
};

export default function UpcomingGlobalEvents({ events = [] }) {
  const [selectedCountry, setSelectedCountry] = useState("ALL");

  /* Merge API events with curated global expos so the timeline is rich */
  const allEvents = useMemo(() => {
    const rawEvents = Array.isArray(events) ? events : [];
    const upcomingFromApi = rawEvents
      .filter((e) => (e.status || "").toUpperCase() === "UPCOMING")
      .map((e) => ({
        id: e.id || e.slug,
        eventName: e.eventName || `Dubai Property Expo in ${e.city}`,
        country: e.country || (e.city?.toLowerCase().includes("lagos") ? "Nigeria" : e.city?.toLowerCase().includes("london") ? "United Kingdom" : "UAE"),
        flag: getCountryFlag(e.country || e.city),
        city: e.city || "Dubai",
        venue: e.venue || "Luxury Hotel & Convention Centre",
        eventDate: e.eventDate || "",
        timing: e.timing || "10:00 AM – 08:00 PM (Free Entry)",
        slug: e.slug || "",
        statusBadge: e.statusBadge || "RSVP Open",
      }));

    const apiSlugs = new Set(upcomingFromApi.map((e) => e.slug || e.eventName));
    const merged = [
      ...upcomingFromApi,
      ...CURATED_GLOBAL_EXPOS.filter((c) => !apiSlugs.has(c.slug) && !apiSlugs.has(c.eventName)),
    ];

    // Strict chronological date sort (earliest first)
    return merged.sort(
      (a, b) => parseDateToMs(a.eventDate) - parseDateToMs(b.eventDate)
    );
  }, [events]);

  /* Build unique countries list for interactive filter pills */
  const countryTabs = useMemo(() => {
    const counts = {};
    allEvents.forEach((ev) => {
      const c = ev.country || "Other";
      counts[c] = (counts[c] || 0) + 1;
    });

    const tabs = [
      { id: "ALL", label: "All Destinations", count: allEvents.length, flag: "🌐" },
    ];

    Object.keys(counts).forEach((country) => {
      tabs.push({
        id: country,
        label: country,
        count: counts[country],
        flag: getCountryFlag(country),
      });
    });

    return tabs;
  }, [allEvents]);

  /* Filter events by selected country */
  const filteredEvents = useMemo(() => {
    if (selectedCountry === "ALL") return allEvents;
    return allEvents.filter(
      (ev) => (ev.country || "").toUpperCase() === selectedCountry.toUpperCase()
    );
  }, [allEvents, selectedCountry]);

  return (
    <section className={styles.timelineSection} id="upcoming-timeline">
      <div className={styles.container}>

        {/* Compact Header */}
        <div className={styles.compactHeader}>
          <div className={styles.headerLeft}>
            <div className={styles.kicker}>
              <span className={styles.kickerDot} />
              <span>UPCOMING EXPO SCHEDULE</span>
            </div>
            <h2 className={styles.title}>
              Global Showcases <em>Timeline</em>
            </h2>
            <p className={styles.subtitle}>
              Date-wise schedule of upcoming Dubai property exhibitions across premier financial capitals.
            </p>
          </div>

          {/* Country Filter Tabs */}
          <div className={styles.countryFilters}>
            {countryTabs.map((tab) => {
              const isActive = selectedCountry === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setSelectedCountry(tab.id)}
                  className={`${styles.filterBtn} ${isActive ? styles.filterBtnActive : ""}`}
                >
                  <span>{tab.flag}</span>
                  <span className={styles.filterBtnLabel}>{tab.label}</span>
                  <span className={styles.filterCount}>{tab.count}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Chronological Timeline Container (Short & No Images) */}
        <div className={styles.timelineTrack}>
          {filteredEvents.map((item, index) => {
            const cal = getCalendarBadge(item.eventDate);
            const dateStr = formatSafeDate(item.eventDate);
            const isFirst = index === 0;

            return (
              <div key={item.id} className={`${styles.timelineRow} ${isFirst ? styles.timelineRowFirst : ""}`}>
                {/* 1. Date Milestone Block */}
                <div className={styles.dateBlock}>
                  <div className={styles.dateBox}>
                    <span className={styles.dateMonth}>{cal.month}</span>
                    <span className={styles.dateDay}>{cal.day}</span>
                    <span className={styles.dateYear}>{cal.year}</span>
                  </div>
                </div>

                {/* 2. Timeline Node & Connector Line */}
                <div className={styles.nodeColumn}>
                  <div className={styles.nodeDot}>
                    <span className={styles.nodePulse} />
                  </div>
                  <div className={styles.nodeLine} />
                </div>

                {/* 3. Event Content Card (Image-Free, Clean & Professional) */}
                <div className={styles.eventCard}>
                  <div className={styles.cardHeader}>
                    {/* Location Badge */}
                    <div className={styles.locationPill}>
                      <span className={styles.flagIcon}>{item.flag}</span>
                      <span className={styles.cityText}><strong>{item.city}</strong>, {item.country}</span>
                    </div>

                    {/* Status Pill */}
                    {item.statusBadge && (
                      <span className={styles.statusPill}>
                        {item.statusBadge}
                      </span>
                    )}
                  </div>

                  {/* Event Title */}
                  <h3 className={styles.eventName}>{item.eventName}</h3>

                  {/* Venue & Time Meta */}
                  <div className={styles.metaRow}>
                    <div className={styles.metaItem}>
                      <i className="fa-solid fa-hotel" />
                      <span>{item.venue}</span>
                    </div>
                    <div className={styles.metaItem}>
                      <i className="fa-solid fa-calendar-days" />
                      <span>{dateStr}</span>
                    </div>
                    <div className={styles.metaItem}>
                      <i className="fa-solid fa-clock" />
                      <span>{item.timing}</span>
                    </div>
                  </div>

                  {/* Highlights Row */}
                  <div className={styles.highlightsRow}>
                    <span className={styles.highlightTag}>
                      <i className="fa-solid fa-check" /> 0% Tax Free
                    </span>
                    <span className={styles.highlightTag}>
                      <i className="fa-solid fa-check" /> 10-Yr Golden Visa
                    </span>
                    <span className={styles.highlightTag}>
                      <i className="fa-solid fa-check" /> Direct Developer Pricing
                    </span>
                  </div>
                </div>

                {/* 4. Action Button Column */}
                <div className={styles.actionCol}>
                  <Link href="/expo-invitation" className={styles.btnVip}>
                    <span>Claim Free VIP Pass</span>
                    <i className="fa-solid fa-arrow-right" />
                  </Link>
                  <Link
                    href={item.slug ? `/events/${item.slug}` : "/expo-invitation"}
                    className={styles.linkDetails}
                  >
                    <span>View Event Details</span>
                    <i className="fa-solid fa-chevron-right" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
