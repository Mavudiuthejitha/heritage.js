"use client";
import React, { useState } from "react";

/* same helper used in server; re-declare here for client usage */
function toYouTubeEmbed(url) {
  if (!url) return null;
  try {
    if (url.includes("youtube.com/embed/")) return url;
    const short = url.match(/youtu\.be\/([a-zA-Z0-9_-]{6,})/);
    if (short) return `https://www.youtube.com/embed/${short[1]}`;
    const watch = url.match(/[?&]v=([a-zA-Z0-9_-]{6,})/);
    if (watch) return `https://www.youtube.com/embed/${watch[1]}?rel=0`;
    return url;
  } catch (e) {
    return null;
  }
}

export default function HeroPlayer({ initialVideo, initialImage, gallery = [], monumentName }) {
  const [currentVideo, setCurrentVideo] = useState(initialVideo || null);
  const [currentImage, setCurrentImage] = useState(initialVideo ? null : initialImage || null);

  function onThumbClick(src) {
    if (!src) return;
    if (typeof src === "string" && (src.includes("youtube.com") || src.includes("youtu.be"))) {
      const embed = toYouTubeEmbed(src);
      setCurrentVideo(embed);
      setCurrentImage(null);
      document.getElementById("hero-root")?.scrollIntoView({ behavior: "smooth" });
      return;
    }
    setCurrentVideo(null);
    setCurrentImage(src);
    document.getElementById("hero-root")?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <div className="hero-player card" style={{ padding: 12 }}>
      <div className="hero-media-player" role="region" aria-label={`${monumentName} media`}>
        {currentVideo ? (
          <div className="responsive-iframe" style={{ borderRadius: 8 }}>
            <iframe
              src={currentVideo}
              title={`${monumentName} video`}
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        ) : currentImage ? (
          <div className="hero-image-wrap" style={{ borderRadius: 8, overflow: "hidden" }}>
            <img src={currentImage} alt={monumentName} loading="lazy" style={{ width: "100%", height: 420, objectFit: "cover" }} />
          </div>
        ) : (
          <div className="no-video" style={{ padding: 26 }}>No media available</div>
        )}
      </div>

      <div className="thumb-gallery" role="list" aria-label="Image gallery thumbnails" style={{ marginTop: 10 }}>
        {gallery.length > 0 ? (
          gallery.map((src, idx) => (
            <button
              key={idx}
              className="thumb-btn"
              onClick={() => onThumbClick(src)}
              aria-label={`Open media ${idx + 1}`}
              type="button"
            >
              <img src={src} alt={`thumb ${idx + 1}`} loading="lazy" />
            </button>
          ))
        ) : (
          <div className="no-images" style={{ padding: 10 }}>No gallery images</div>
        )}
      </div>
    </div>
  );
}
