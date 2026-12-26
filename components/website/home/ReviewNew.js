"use client";
import { useEffect, useRef, useState } from "react";
import API_URLS from "@/config/apiconfig";
import styles from "../../../styles/ReviewNew.module.css";

const stories = [
  {
    id: "priya",
    name: "Priya S.",
    role: "Dubai Investor",
    title: "From Dreams to Dubai",
    quote: "We found our dream home with complete support.",
    duration: "02:48",
    poster:
      "https://images.unsplash.com/photo-1518684079-3c830dcef090?auto=format&fit=crop&w=1600&q=80",
    avatar:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=160&q=80",
    video: "/images/video/IMG_7304.MP4",
  },
  {
    id: "rohit",
    name: "Rohit M.",
    role: "Business Owner",
    title: "Our Investment Journey",
    quote: "Smooth process, a great team and the best off-plan options in Business Bay.",
    duration: "03:12",
    poster:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=900&q=80",
    avatar:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=160&q=80",
    video: "/images/video/IMG_7305.MP4",
  },
  {
    id: "anita",
    name: "Anita K.",
    role: "NRI Investor",
    title: "Why Dubai?",
    quote: "Clear communication and no pushy sales. We felt guided at every step.",
    duration: "02:36",
    poster:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=900&q=80",
    avatar:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=160&q=80",
    video: "/images/video/IMG_7306.MP4",
  },
  {
    id: "vikram",
    name: "Vikram & Neha",
    role: "New Homeowners",
    title: "Family's New Beginning",
    quote: "Our first family home in Dubai felt effortless from viewing to handover.",
    duration: "04:21",
    poster:
      "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=900&q=80",
    avatar:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=160&q=80",
    video: "/images/video/IMG_7307.MP4",
  },
  {
    id: "sanjeev",
    name: "Sanjeev P.",
    role: "Investors",
    title: "Investing for Tomorrow",
    quote: "Verified listings and well-organised site visits. They understand portfolio buyers.",
    duration: "03:45",
    poster:
      "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=900&q=80",
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=160&q=80",
    video: "/images/video/IMG_7304.MP4",
  },
];

const resolveSrc = (url = "") =>
  url.startsWith("http") || url.startsWith("/images/")
    ? url
    : `${process.env.API_URL}${url}`;

export default function ReviewSection() {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(null);
  const [clips, setClips] = useState(stories);
  const videoRefs = useRef({});

  useEffect(() => {
    fetch(`${API_URLS.REVIEW_GALLERY}?is_active=1`)
      .then((res) => res.json())
      .then((data) => {
        const list = Array.isArray(data) ? data : Array.isArray(data?.data) ? data.data : [];
        if (!list.length) return;
        setClips(
          stories.map((story, index) => ({
            ...story,
            title: list[index]?.name || story.title,
            video: list[index]?.video_url ? resolveSrc(list[index].video_url) : story.video,
          }))
        );
      })
      .catch(() => {});
  }, []);

  const featured = clips[active];
  const gridStories = clips.filter((_, index) => index !== active).slice(0, 4);

  const pauseAll = () => {
    Object.values(videoRefs.current).forEach((video) => video && video.pause());
    setPlaying(null);
  };

  const selectStory = (index) => {
    pauseAll();
    setActive(index);
  };

  const togglePlay = (id) => {
    const video = videoRefs.current[id];
    if (!video) return;

    Object.entries(videoRefs.current).forEach(([key, other]) => {
      if (other && key !== id) other.pause();
    });

    if (video.paused) {
      video.play().catch(() => {});
      setPlaying(id);
    } else {
      video.pause();
      setPlaying(null);
    }
  };

  const prevStory = () => selectStory((active - 1 + clips.length) % clips.length);
  const nextStory = () => selectStory((active + 1) % clips.length);

  return (
    <section className={styles.section}>
      <div className={styles.wrap}>
        <div className={styles.header}>
          <div className={styles.headerLeft}>
            <span className={styles.eyebrow}>CLIENT REVIEWS &amp; VIDEO STORIES</span>
            <h2 className={styles.title}>
              Real People. <em>Real Stories.</em>
            </h2>
            <p className={styles.subTitle}>
              Real experiences. Real dreams. Hear directly from our clients who
              found their perfect property in Dubai and beyond.
            </p>
          </div>

          <div className={styles.headerRight}>
            <div className={styles.ratingBlock}>
              <span className={styles.ratingNum}>4.8</span>
              <span className={styles.stars} aria-label="4.8 out of 5 stars">
                {Array.from({ length: 5 }).map((_, i) => (
                  <i key={i} className="fas fa-star" aria-hidden="true" />
                ))}
              </span>
            </div>
            <p className={styles.ratingCount}>Based on 2,500+ Client Reviews</p>
            <div className={styles.socialWatch}>
              <a href="https://www.youtube.com" target="_blank" rel="noreferrer" className={`${styles.socialBtn} ${styles.yt}`} aria-label="YouTube">
                <i className="fab fa-youtube" aria-hidden="true" />
              </a>
              <a href="https://www.instagram.com" target="_blank" rel="noreferrer" className={`${styles.socialBtn} ${styles.ig}`} aria-label="Instagram">
                <i className="fab fa-instagram" aria-hidden="true" />
              </a>
              <span>Watch on<br />YouTube &amp; Instagram</span>
            </div>
          </div>
        </div>

        <div className={styles.stage}>
          <article className={styles.featured} key={featured.id}>
            <img src={featured.poster} alt="" className={styles.poster} />
            <video
              ref={(el) => {
                videoRefs.current.featured = el;
              }}
              src={featured.video}
              poster={featured.poster}
              muted
              playsInline
              preload="metadata"
              onEnded={() => setPlaying(null)}
              className={playing === "featured" ? styles.videoOn : styles.videoOff}
            />
            <span className={styles.featuredShade} aria-hidden="true" />
            <div className={styles.featuredCopy}>
              <span className={styles.quoteMark} aria-hidden="true">“</span>
              <h3>{featured.title}</h3>
              <p>{featured.quote}</p>
            </div>
            <button
              type="button"
              className={styles.playBtn}
              onClick={() => togglePlay("featured")}
              aria-label={playing === "featured" ? "Pause story" : "Play story"}
            >
              <i className={`fas ${playing === "featured" ? "fa-pause" : "fa-play"}`} aria-hidden="true" />
            </button>
            <div className={styles.featuredPerson}>
              <img src={featured.avatar} alt="" />
              <div>
                <strong>{featured.name}</strong>
                <span>{featured.role}</span>
              </div>
            </div>
            <span className={styles.duration}>{featured.duration}</span>
          </article>

          <div className={styles.grid}>
            {gridStories.map((story) => (
              <article
                key={story.id}
                className={styles.mini}
                onClick={() => selectStory(clips.findIndex((item) => item.id === story.id))}
              >
                <img src={story.poster} alt="" className={styles.poster} />
                <video
                  ref={(el) => {
                    videoRefs.current[story.id] = el;
                  }}
                  src={story.video}
                  poster={story.poster}
                  muted
                  playsInline
                  preload="metadata"
                  onEnded={() => setPlaying(null)}
                  className={playing === story.id ? styles.videoOn : styles.videoOff}
                />
                <span className={styles.miniShade} aria-hidden="true" />
                <button
                  type="button"
                  className={styles.miniPlay}
                  onClick={(e) => {
                    e.stopPropagation();
                    togglePlay(story.id);
                  }}
                  aria-label={playing === story.id ? "Pause video" : "Play video"}
                >
                  <i className={`fas ${playing === story.id ? "fa-pause" : "fa-play"}`} aria-hidden="true" />
                </button>
                <div className={styles.miniCopy}>
                  <h4>{story.title}</h4>
                  <p>
                    {story.name} <span>{story.duration}</span>
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className={styles.strip}>
          <button type="button" className={styles.stripArrow} onClick={prevStory} aria-label="Previous story">
            <i className="fas fa-chevron-left" aria-hidden="true" />
          </button>
          <div className={styles.stripTrack} role="tablist" aria-label="Client stories">
            {clips.map((story, index) => (
              <button
                key={story.id}
                type="button"
                role="tab"
                aria-selected={index === active}
                className={`${styles.stripItem} ${index === active ? styles.stripActive : ""}`}
                onClick={() => selectStory(index)}
              >
                <img src={story.avatar} alt="" />
                <span>
                  <strong>{story.name}</strong>
                  <small>{story.role}</small>
                </span>
              </button>
            ))}
          </div>
          <button type="button" className={styles.stripArrow} onClick={nextStory} aria-label="Next story">
            <i className="fas fa-chevron-right" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
