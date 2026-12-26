"use client";
import { useEffect, useRef, useState } from "react";
import API_URLS from "@/config/apiconfig";
import styles from "../../../styles/StoryVideos.module.css";

const fallbackVideos = [
  { id: 1, name: "Our first home and a new beginning", video_url: "/images/video/IMG_7304.MP4" },
  { id: 2, name: "Why we chose this community", video_url: "/images/video/IMG_7305.MP4" },
  { id: 3, name: "A smart investment for the future", video_url: "/images/video/IMG_7306.MP4" },
  { id: 4, name: "The best decision we ever made", video_url: "/images/video/IMG_7307.MP4" },
];

const CARDS_PER_SLIDE = 3;

const resolveSrc = (url = "") =>
  url.startsWith("http") || url.startsWith("/images/")
    ? url
    : `${process.env.API_URL}${url}`;

const VideoGrid = () => {
  const [videos, setVideos] = useState(fallbackVideos);
  const [playingIndex, setPlayingIndex] = useState(null);
  const [slideIndex, setSlideIndex] = useState(0);
  const videoRefs = useRef([]);

  useEffect(() => {
    fetch(`${API_URLS.REVIEW_GALLERY}?is_active=1`)
      .then((res) => res.json())
      .then((data) => {
        const list = Array.isArray(data) ? data : Array.isArray(data?.data) ? data.data : [];
        if (list.length > 0) setVideos(list);
      })
      .catch((err) => console.error("Error fetching client videos, using fallbacks:", err));
  }, []);

  const totalSlides = Math.ceil(videos.length / CARDS_PER_SLIDE);
  const visibleVideos = videos.slice(slideIndex * CARDS_PER_SLIDE, slideIndex * CARDS_PER_SLIDE + CARDS_PER_SLIDE);

  const goPrev = () => {
    // pause all before changing slide
    videoRefs.current.forEach((v) => v && v.pause());
    setPlayingIndex(null);
    setSlideIndex((i) => (i - 1 + totalSlides) % totalSlides);
  };

  const goNext = () => {
    videoRefs.current.forEach((v) => v && v.pause());
    setPlayingIndex(null);
    setSlideIndex((i) => (i + 1) % totalSlides);
  };

  const goTo = (i) => {
    videoRefs.current.forEach((v) => v && v.pause());
    setPlayingIndex(null);
    setSlideIndex(i);
  };

  const toggle = (index) => {
    const video = videoRefs.current[index];
    if (!video) return;

    videoRefs.current.forEach((other, i) => {
      if (other && i !== index) other.pause();
    });

    if (video.paused) {
      video.play().catch((err) => console.error("Video play failed:", err));
      setPlayingIndex(index);
    } else {
      video.pause();
      setPlayingIndex(null);
    }
  };

  return (
    <section className={styles.section}>
      <div className={styles.wrap}>
        {/* ── Header ── */}
        <div className={styles.header}>
          <div className={styles.headerLeft}>
            <span className={styles.eyebrow}>VIDEO STORIES</span>
            <h2 className={styles.title}>
              Homes. Dreams. <span>Real Stories.</span>
            </h2>
            <p className={styles.subTitle}>
              Watch our clients share their journey, their experience and why they chose us.
            </p>
          </div>

          {/* Arrow controls */}
          <div className={styles.arrows}>
            <button className={styles.arrowBtn} onClick={goPrev} aria-label="Previous videos">
              <i className="fas fa-arrow-left" aria-hidden="true" />
            </button>
            <span className={styles.slideCount}>
              {String(slideIndex + 1).padStart(2, "0")} / {String(totalSlides).padStart(2, "0")}
            </span>
            <button className={styles.arrowBtn} onClick={goNext} aria-label="Next videos">
              <i className="fas fa-arrow-right" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* ── 3-column slider ── */}
        <div className={styles.grid}>
          {visibleVideos.map((item, index) => (
            <div
              className={`${styles.card} ${playingIndex === index ? styles.playing : ""}`}
              key={item.id || index}
            >
              <video
                ref={(el) => (videoRefs.current[index] = el)}
                src={resolveSrc(item.video_url)}
                muted
                playsInline
                preload="metadata"
                onEnded={() => setPlayingIndex(null)}
              />
              <span className={styles.shade} />
              <button
                type="button"
                className={styles.playBtn}
                onClick={() => toggle(index)}
                aria-label={playingIndex === index ? "Pause video" : "Play video"}
              >
                <i className={`fas ${playingIndex === index ? "fa-pause" : "fa-play"}`} aria-hidden="true" />
              </button>
              <span className={styles.caption}>{item.name || "Client story"}</span>
            </div>
          ))}
        </div>

        {/* ── Dot indicators ── */}
        <div className={styles.dots}>
          {Array.from({ length: totalSlides }).map((_, i) => (
            <button
              key={i}
              className={`${styles.dot} ${i === slideIndex ? styles.dotActive : ""}`}
              onClick={() => goTo(i)}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default VideoGrid;
