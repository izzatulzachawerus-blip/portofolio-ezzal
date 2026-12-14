import React, { useEffect, useRef, useState } from "react";
import { Image as ImageIcon } from "lucide-react";

const description =
  "Berikut adalah beberapa hasil karya saya berupa desain visual dan video. Semua konten ditampilkan secara utuh agar mudah dilihat di semua perangkat.";

const portfolioItems = [
  {
    id: "video-1",
    type: "video",
    tag: "Video Project",
    title: "Karya Video Portofolio 01",
    description: "Dokumentasi dan editing video kreatif.",
    embedUrl: "https://www.youtube.com/embed/S1H587Xblx8",
    externalUrl: "https://www.youtube.com/watch?v=S1H587Xblx8",
  },
  {
    id: "image-1",
    type: "image",
    tag: "Visual Design",
    title: "Desain Visual Portofolio",
    description: "Klik gambar untuk melihat pratinjau ukuran penuh.",
    src: "/buat_portofolio.jpeg",
  },
  {
    id: "image-2",
    type: "image",
    tag: "Visual Design",
    title: "Desain Visual Portofolio",
    description: "Klik gambar untuk melihat pratinjau ukuran penuh.",
    src: "/buat_portofolio.png",
  },
  {
    id: "video-2",
    type: "video",
    tag: "Video Project",
    title: "Karya Video Portofolio 02",
    description: "Eksplorasi visual dan alur presentasi konten.",
    embedUrl: "https://www.youtube.com/embed/7-ycjN3Rcz8",
    externalUrl: "https://www.youtube.com/watch?v=7-ycjN3Rcz8",
  },
];

export default function Portfolio() {
  const sectionRef = useRef(null);
  const pinSpacerRef = useRef(null);
  const viewportRef = useRef(null);
  const trackRef = useRef(null);

  const [typed, setTyped] = useState("");
  const [hasTyped, setHasTyped] = useState(false);
  const [preview, setPreview] = useState(null);
  const [shiftX, setShiftX] = useState(0);
  const [pinHeight, setPinHeight] = useState("auto");

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHasTyped(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!hasTyped) return;

    let index = 0;
    const timer = window.setInterval(() => {
      index += 1;
      setTyped(description.slice(0, index));
      if (index >= description.length) {
        window.clearInterval(timer);
      }
    }, 25);

    return () => window.clearInterval(timer);
  }, [hasTyped]);

  useEffect(() => {
    let rafId = null;

    const measureAndSync = () => {
      rafId = null;
      const spacer = pinSpacerRef.current;
      const track = trackRef.current;
      if (!spacer || !track) return;

      const viewportHeight = window.innerHeight || 1;
      const maxShift = Math.max(0, track.scrollWidth - track.clientWidth);

      // Tinggi spacer = tinggi 1 layar + jarak geser horizontal penuh kartu
      const totalPinHeight = viewportHeight + maxShift;
      setPinHeight(`${totalPinHeight}px`);

      const rect = spacer.getBoundingClientRect();
      const scrollableDistance = Math.max(1, totalPinHeight - viewportHeight);

      // 0 saat bagian atas spacer menyentuh atas layar, 1 saat seluruh kartu habis tergeser
      const scrolledInside = -rect.top;
      const progress = Math.min(1, Math.max(0, scrolledInside / scrollableDistance));

      setShiftX(-progress * maxShift);
    };

    const onScrollOrResize = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(measureAndSync);
      }
    };

    measureAndSync();
    window.addEventListener("scroll", onScrollOrResize, { passive: true });
    window.addEventListener("resize", onScrollOrResize);

    const lenis = window.lenis;
    if (lenis && typeof lenis.on === "function") {
      lenis.on("scroll", onScrollOrResize);
    }

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScrollOrResize);
      window.removeEventListener("resize", onScrollOrResize);
      if (lenis && typeof lenis.off === "function") {
        lenis.off("scroll", onScrollOrResize);
      }
    };
  }, []);

  useEffect(() => {
    const lenis = window.lenis;
    if (!lenis) return;

    if (preview) {
      lenis.stop();
    } else {
      lenis.start();
    }

    return () => {
      lenis.start();
    };
  }, [preview]);

  return (
    <section
      ref={sectionRef}
      className="content-section portfolio-section portfolio-pinned-section"
      id="portfolio"
    >
      <div
        ref={pinSpacerRef}
        className="portfolio-pin-spacer"
        style={{ height: pinHeight }}
      >
        <div ref={viewportRef} className="portfolio-sticky-viewport">
          <div className="section-shell portfolio-layout">
            <div
              ref={trackRef}
              className="portfolio-scroll-track"
              style={{
                transform: `translate3d(${shiftX}px, 0, 0)`,
              }}
            >
              <div className="section-copy portfolio-copy-slide">
                <span className="eyebrow">SELECTED WORK</span>
                <h2>
                  My <span>Portfolio</span>
                </h2>
                <div className="accent-line" />
                <p>
                  {typed}
                  <span className="typing-caret" />
                </p>
                <div className="section-note">
                  <ImageIcon size={17} /> Visual projects & creative work
                </div>
              </div>

              <div className="portfolio-items-row">
                {portfolioItems.map((item) => (
                  <article key={item.id} className="portfolio-card">
                    {item.type === "video" ? (
                      <div className="portfolio-thumb">
                        <iframe
                          src={item.embedUrl}
                          title={item.title}
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                          allowFullScreen
                        />
                      </div>
                    ) : (
                      <div
                        className="portfolio-thumb is-clickable"
                        onClick={() =>
                          setPreview({ src: item.src, title: item.title })
                        }
                      >
                        <img src={item.src} alt={item.title} />
                      </div>
                    )}

                    <div className="portfolio-info">
                      <span className="portfolio-tag">{item.tag}</span>
                      <h3>{item.title}</h3>
                      <p>{item.description}</p>
                      {item.externalUrl && (
                        <a
                          href={item.externalUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="text-link"
                        >
                          Tonton di YouTube ↗
                        </a>
                      )}
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {preview && (
        <div
          className="lightbox"
          data-lenis-prevent
          role="dialog"
          aria-modal="true"
          aria-label="Portfolio image preview"
          onClick={() => setPreview(null)}
        >
          <button
            type="button"
            className="lightbox-close"
            onClick={() => setPreview(null)}
            aria-label="Close preview"
          >
            ×
          </button>
          <img src={preview.src} alt={preview.title} />
        </div>
      )}
    </section>
  );
}