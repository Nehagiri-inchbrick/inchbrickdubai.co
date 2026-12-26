import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import styles from "../../../styles/HeroIntro.module.css";

const searchTabs = [
  { key: "buy", label: "Buy", action: "/buy-property-in-dubai" },
  { key: "rent", label: "Rent", action: "/rent-properties-in-dubai" },
  { key: "offplan", label: "Off-Plan", action: "/off-plan-properties-in-dubai" },
  { key: "invest", label: "Invest", action: "/new-launch-projects" },
];

// The opening plays once per full page load; client-side navigation back home skips it.
let introPlayed = false;

const Banner = () => {
  const [showIntro, setShowIntro] = useState(() => !introPlayed);
  const [activeTab, setActiveTab] = useState(searchTabs[0]);

  const heroRef = useRef(null);
  const entranceRef = useRef(null);
  const surfaceRef = useRef(null);
  const lightRef = useRef(null);
  const identityRef = useRef(null);
  const strokeRef = useRef(null);
  const orbitRef = useRef(null);
  const materialRef = useRef(null);
  const bearingRef = useRef(null);
  const nameRef = useRef(null);
  const layerRef = useRef(null);
  const contentRef = useRef(null);
  const sideRef = useRef(null);
  const cueRef = useRef(null);
  const reframeRef = useRef(null);
  const finishRef = useRef(() => {});

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const hero = heroRef.current;
    const html = document.documentElement;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const state = { presence: 1, night: 0 };
    const publish = () => {
      hero.style.setProperty("--hero-presence", state.presence);
      hero.style.setProperty("--hero-night", state.night);
    };

    let introTimeline = null;
    let safety = null;
    let finished = !showIntro;
    const previousOverflow = html.style.overflow;

    // 1. Scroll-driven hero: copy lifts away, the day image dims into night,
    //    the photograph fades out and the brand name takes its place.
    let heroTimeline = null;
    if (!reduced) {
      heroTimeline = gsap
        .timeline({
          scrollTrigger: {
            trigger: hero,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.65,
            invalidateOnRefresh: true,
          },
        })
        .to(contentRef.current, { y: -50, opacity: 0, ease: "none", duration: 0.24 }, 0.15)
        .to([sideRef.current, cueRef.current], { opacity: 0, duration: 0.2 }, 0)
        // immediateRender is off so the scroll timeline never overrides the opening's fade-in.
        .fromTo(state, { night: 0 }, { night: 1, duration: 0.39, ease: "sine.inOut", onUpdate: publish, immediateRender: false }, 0.04)
        .fromTo(state, { presence: 1 }, { presence: 0.28, duration: 0.34, ease: "sine.inOut", onUpdate: publish, immediateRender: false }, 0.66)
        .to(reframeRef.current, { opacity: 1, duration: 0.17 }, 0.82);
    }

    // 2. Entrance: the mark draws itself, then the dark surface wipes upward.
    const finish = () => {
      if (finished) return;
      finished = true;
      clearTimeout(safety);
      introTimeline?.kill();
      gsap.set(layerRef.current, { clearProps: "opacity,transform" });
      state.presence = 1;
      state.night = 0;
      publish();
      html.style.overflow = previousOverflow;
      introPlayed = true;
      setShowIntro(false);
      ScrollTrigger.refresh();
    };
    finishRef.current = finish;

    if (showIntro) {
      if (reduced) {
        finish();
      } else {
        html.style.overflow = "hidden";
        safety = setTimeout(finish, 4200);

        gsap.set(surfaceRef.current, { opacity: 1, clipPath: "inset(0% 0% 0% 0%)" });
        gsap.set(lightRef.current, { opacity: 0, xPercent: -100 });
        gsap.set(identityRef.current, { opacity: 1, y: 0 });
        gsap.set(layerRef.current, { opacity: 0 });
        state.presence = 0;
        state.night = 0;
        publish();

        introTimeline = gsap
          .timeline({ onComplete: finish })
          .fromTo(strokeRef.current, { strokeDasharray: 1, strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.2, ease: "power2.inOut" })
          .fromTo(orbitRef.current, { strokeDasharray: 1, strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.1, ease: "power2.out" }, 0.2)
          .fromTo(materialRef.current, { opacity: 0 }, { opacity: 1, duration: 0.9 }, 0.3)
          .fromTo(bearingRef.current, { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }, 0.55)
          .fromTo(nameRef.current, { opacity: 0, y: 12, clipPath: "inset(0 100% 0 0)" }, { opacity: 1, y: 0, clipPath: "inset(0 0% 0 0)", duration: 1, ease: "power3.out" }, 0.55)
          .to(lightRef.current, { opacity: 0.8, xPercent: 150, duration: 2.1, ease: "sine.inOut" }, 0.3)
          .to(identityRef.current, { y: -18, opacity: 0, duration: 0.5 }, 1.9)
          .to(surfaceRef.current, { clipPath: "inset(0% 0% 100% 0%)", duration: 1.25, ease: "power4.inOut" }, 2.05)
          .to(lightRef.current, { opacity: 0, duration: 0.3 }, 2.15)
          .to(state, { presence: 1, duration: 1.25, ease: "power2.inOut", onUpdate: publish }, 2.1)
          .fromTo(layerRef.current, { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 1, ease: "power3.out" }, 2.45);
      }
    }

    const onKeyDown = (event) => {
      if (event.key === "Escape") finish();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      clearTimeout(safety);
      introTimeline?.kill();
      heroTimeline?.scrollTrigger?.kill();
      heroTimeline?.kill();
      html.style.overflow = previousOverflow;
    };
    // The opening is decided once per mount.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <>
      {showIntro && (
        <>
          <div className={styles.entrance} ref={entranceRef} aria-hidden="true">
            <div className={styles.entranceSurface} ref={surfaceRef} />
            <div className={styles.entranceLight} ref={lightRef} />
            <div className={styles.entranceIdentity} ref={identityRef}>
              <span className={styles.eyebrow}>WELCOME TO</span>
              <svg className={styles.entranceSymbol} viewBox="0 0 120 140" fill="none">
                <defs>
                  <linearGradient id="hero-crystal" x1="15" y1="125" x2="105" y2="17" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#7b5a3d" />
                    <stop offset=".3" stopColor="#d9b98d" />
                    <stop offset=".5" stopColor="#fff4de" />
                    <stop offset=".7" stopColor="#c79a6c" />
                    <stop offset="1" stopColor="#f1dcc0" />
                  </linearGradient>
                </defs>
                <path ref={materialRef} d="M15 68 60 17 105 68H91L60 36 29 68Z" fill="url(#hero-crystal)" />
                <path ref={strokeRef} d="M15 68 60 17 105 68M24 68V123H96V68" stroke="#d9b98d" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" pathLength="1" />
                <g ref={bearingRef} stroke="#d9b98d" strokeWidth="1" strokeLinecap="round">
                  <path d="M24 88H96M24 106H96" />
                  <path d="M52 88V106M76 106V123M40 106V123" />
                  <path d="M64 68V88M40 88V68" opacity=".55" />
                </g>
                <path ref={orbitRef} d="M35 132a50 50 0 0 0 52-90" stroke="#d9b98d" strokeWidth=".7" strokeLinecap="round" pathLength="1" />
              </svg>
              <div className={styles.entranceName} ref={nameRef}>
                <strong>INCH &amp; BRICK</strong>
                <small>REALTY</small>
              </div>
              <span className={styles.entranceCaption}>DUBAI&apos;S PREMIER REAL ESTATE AGENCY</span>
            </div>
          </div>
          <button type="button" className={styles.skipIntro} onClick={() => finishRef.current()}>
            Skip intro <span aria-hidden="true">↗</span>
          </button>
        </>
      )}

      <section className={styles.hero} ref={heroRef} data-hero aria-labelledby="hero-title">
        <div className={styles.sticky}>
          <div className={styles.imageFrame}>
            <Image
              className={styles.image}
              src="/images/hero-residence-day.jpg"
              alt="Luxury residential tower in Dubai at sunset"
              fill
              priority
              sizes="100vw"
            />
            <div className={styles.nightLayer} aria-hidden="true">
              <Image
                className={styles.image}
                src="/images/hero-residence-night.jpg"
                alt=""
                fill
                loading="eager"
                sizes="100vw"
              />
            </div>
            <div className={styles.shade} />
          </div>

          <div className={styles.layer} ref={layerRef}>
            <div className={styles.content} ref={contentRef}>
              <p className={styles.location}>
                <span />
                DUBAI · CURATED LUXURY LIVING
              </p>
              <h1 id="hero-title">
                <span>OWN YOUR PIECE OF</span>
                <em>Dubai&apos;s skyline.</em>
              </h1>

              <div className={styles.searchDock}>
                <div className={styles.searchTabs} role="tablist" aria-label="Search type">
                  {searchTabs.map((tab) => (
                    <button
                      key={tab.key}
                      type="button"
                      role="tab"
                      aria-selected={activeTab.key === tab.key}
                      className={`${styles.searchTab} ${activeTab.key === tab.key ? styles.searchTabActive : ""}`}
                      onClick={() => setActiveTab(tab)}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>

                <form action={activeTab.action} method="get" className={styles.propertySearch}>
                  <label className={styles.searchField}>
                    <span className={styles.fieldIcon} aria-hidden="true">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 21s-6-5.2-6-10a6 6 0 1 1 12 0c0 4.8-6 10-6 10Z" />
                        <circle cx="12" cy="11" r="2.2" />
                      </svg>
                    </span>
                    <span className={styles.fieldBody}>
                      <small>Community / Location</small>
                      <select name="city" defaultValue="">
                        <option value="">All Prime Locations</option>
                        <option>Downtown Dubai</option>
                        <option>Dubai Marina</option>
                        <option>Palm Jumeirah</option>
                        <option>Business Bay</option>
                        <option>Dubai Hills Estate</option>
                        <option>Dubai Creek Harbour</option>
                      </select>
                    </span>
                    <i className={`fas fa-chevron-down ${styles.fieldCaret}`} aria-hidden="true" />
                  </label>

                  <label className={styles.searchField}>
                    <span className={styles.fieldIcon} aria-hidden="true">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M3 10.5L12 3l9 7.5" />
                        <path d="M5 9v11h14V9" />
                        <path d="M9.5 20v-6h5v6" />
                      </svg>
                    </span>
                    <span className={styles.fieldBody}>
                      <small>Residence Type</small>
                      <select name="type" defaultValue="">
                        <option value="">All Property Types</option>
                        <option>Luxury Apartment</option>
                        <option>Waterfront Villa</option>
                        <option>Sky Penthouse</option>
                        <option>Park Townhouse</option>
                      </select>
                    </span>
                    <i className={`fas fa-chevron-down ${styles.fieldCaret}`} aria-hidden="true" />
                  </label>

                  <label className={styles.searchField}>
                    <span className={styles.fieldIcon} aria-hidden="true">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="12" cy="12" r="9" />
                        <path d="M14.5 9.5c-.5-1-1.5-1.5-2.7-1.5-1.6 0-2.8.9-2.8 2.2 0 1.4 1.2 1.9 2.8 2.3 1.6.4 2.7 1 2.7 2.4 0 1.4-1.2 2.3-2.8 2.3-1.3 0-2.4-.6-2.9-1.7M12 6.5v11" />
                      </svg>
                    </span>
                    <span className={styles.fieldBody}>
                      <small>Price Range</small>
                      <select name="budget" defaultValue="">
                        <option value="">Any Budget (AED)</option>
                        <option>Under AED 1M</option>
                        <option>AED 1M – 3M</option>
                        <option>AED 3M – 5M</option>
                        <option>AED 5M – 10M</option>
                        <option>AED 10M+</option>
                      </select>
                    </span>
                    <i className={`fas fa-chevron-down ${styles.fieldCaret}`} aria-hidden="true" />
                  </label>

                  <button className={styles.searchButton} type="submit">
                    <span>Find Residences</span>
                    <span className={styles.searchBtnCircle} aria-hidden="true">
                      <i className="fas fa-search" />
                    </span>
                  </button>
                </form>
              </div>

              <div className={styles.bottom}>
                <p>
                  Handpicked waterfront residences, iconic penthouses &amp;
                  <br />
                  high-yield investments tailored to your vision.
                </p>
                <div className={styles.bottomActions}>
                  <Link href={activeTab.action} className={styles.explore}>
                    <span>Explore Collection</span>
                    <span className={styles.exploreArrow} aria-hidden="true">→</span>
                  </Link>
                  <Link
                    href="#triggerFrm"
                    data-bs-toggle="modal"
                    data-bs-target="#triggerFrm"
                    className={styles.advisorCta}
                  >
                    <i className="far fa-comment-dots" aria-hidden="true" />
                    Speak to an advisor
                  </Link>
                </div>
              </div>
            </div>

            <div className={styles.side} ref={sideRef} aria-hidden="true">
              PRIME LOCATIONS · TIMELESS VALUE · A BETTER TOMORROW
            </div>

            <div className={styles.cue} ref={cueRef} aria-hidden="true">
              <span>EXPLORE</span>
              <div>
                <i />
              </div>
            </div>
          </div>

          <div className={styles.reframe} ref={reframeRef} aria-hidden="true">
            {/* Architectural Wireframe & Skyline Backdrop Behind Brand Frame */}
            <svg
              className={styles.reframeArchitecture}
              viewBox="0 0 1200 540"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <defs>
                <linearGradient id="archGold" x1="600" y1="20" x2="600" y2="540" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#f2d8a7" stopOpacity="0.55" />
                  <stop offset="65%" stopColor="#c89d58" stopOpacity="0.24" />
                  <stop offset="100%" stopColor="#c89d58" stopOpacity="0" />
                </linearGradient>
                <radialGradient id="archGlow" cx="50%" cy="55%" r="48%">
                  <stop offset="0%" stopColor="#d9b274" stopOpacity="0.22" />
                  <stop offset="100%" stopColor="#d9b274" stopOpacity="0" />
                </radialGradient>
              </defs>

              {/* Soft golden architectural halo */}
              <ellipse cx="600" cy="300" rx="460" ry="210" fill="url(#archGlow)" />

              {/* Geometric compass arcs */}
              <path d="M220 520 A 410 410 0 0 1 980 520" stroke="url(#archGold)" strokeWidth="0.9" strokeDasharray="4 6" />
              <path d="M310 520 A 310 310 0 0 1 890 520" stroke="url(#archGold)" strokeWidth="0.8" />

              {/* Left wing towers */}
              <path
                d="M170 520V350H235V520M255 520V295L310 265V520M330 520V320H390V520M410 520V235H468V520"
                stroke="url(#archGold)"
                strokeWidth="1.1"
              />
              <path
                d="M255 335H310M255 375H310M255 415H310M410 275H468M410 315H468M410 355H468M410 395H468"
                stroke="url(#archGold)"
                strokeWidth="0.75"
              />

              {/* Centerpiece stepped spire & structural grid */}
              <path
                d="M600 18V82M592 82H608V135H582V195H618V135H608M568 195H632V270H552V360H648V270H632M534 360H666V520H534V360Z"
                stroke="url(#archGold)"
                strokeWidth="1.25"
              />
              <path
                d="M600 82V520M568 270V520M632 270V520M552 360V520M648 360V520M534 405H666M534 450H666M534 490H666"
                stroke="url(#archGold)"
                strokeWidth="0.8"
              />

              {/* Right wing towers */}
              <path
                d="M732 520V245L792 215V520M812 520V310H872V520M892 520V280L948 255V520M968 520V360H1030V520"
                stroke="url(#archGold)"
                strokeWidth="1.1"
              />
              <path
                d="M732 265H792M732 305H792M732 345H792M732 385H792M892 310H948M892 350H948M892 390H948"
                stroke="url(#archGold)"
                strokeWidth="0.75"
              />

              {/* Horizon base line */}
              <line x1="90" y1="520" x2="1110" y2="520" stroke="url(#archGold)" strokeWidth="1" />
            </svg>

            <div className={styles.reframeInner}>
              <span className={styles.reframeEyebrow}>WELCOME TO</span>
              <p>INCH &amp; BRICK</p>
              <span className={styles.reframeIndex}>DUBAI&apos;S PREMIER REAL ESTATE AGENCY</span>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Banner;
