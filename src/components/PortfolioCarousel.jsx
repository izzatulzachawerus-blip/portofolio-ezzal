import React, { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, ExternalLink, Eye } from "lucide-react";
import "./PortfolioCarousel.css";

export default function PortfolioCarousel({ items = [], onPreviewImage }) {
  const trackRef = useRef(null);
  const isDraggingRef = useRef(false);
  const hasDraggedRef = useRef(false);
  const startXRef = useRef(0);
  const startScrollLeftRef = useRef(0);
  const targetScrollLeftRef = useRef(0);
  const rafRef = useRef(null);

  const [isDragging, setIsDragging] = useState(false);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const updateScrollButtons = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    setCanScrollLeft(el.scrollLeft > 4);
    setCanScrollRight(maxScroll - el.scrollLeft > 4);
  }, []);

  useEffect(() => {
    updateScrollButtons();
    window.addEventListener("resize", updateScrollButtons, { passive: true });
    return () => {
      window.removeEventListener("resize", updateScrollButtons);
      if (rafRef.current) {
        window.cancelAnimationFrame(rafRef.current);
      }
    };
  }, [items, updateScrollButtons]);

  const animateInertia = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;

    const current = el.scrollLeft;
    const diff = targetScrollLeftRef.current - current;

    if (Math.abs(diff) > 0.6) {
      el.scrollLeft = current + diff * 0.14;
      updateScrollButtons();
      rafRef.current = window.requestAnimationFrame(animateInertia);
    } else {
      el.scrollLeft = targetScrollLeftRef.current;
      updateScrollButtons();
      rafRef.current = null;
    }
  }, [updateScrollButtons]);

  const handleMouseDown = (e) => {
    if (e.button !== 0) return;
    const el = trackRef.current;
    if (!el) return;

    if (rafRef.current) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }

    isDraggingRef.current = true;
    hasDraggedRef.current = false;
    startXRef.current = e.pageX - el.offsetLeft;
    startScrollLeftRef.current = el.scrollLeft;
    targetScrollLeftRef.current = el.scrollLeft;
    setIsDragging(true);
  };

  const handleMouseMove = (e) => {
    if (!isDraggingRef.current) return;
    const el = trackRef.current;
    if (!el) return;

    const x = e.pageX - el.offsetLeft;
    const walk = (x - startXRef.current) * 1.25;

    if (Math.abs(walk) > 5) {
      hasDraggedRef.current = true;
    }

    const maxScroll = el.scrollWidth - el.clientWidth;
    const nextScroll = Math.min(
      Math.max(0, startScrollLeftRef.current - walk),
      maxScroll
    );
    targetScrollLeftRef.current = nextScroll;
    el.scrollLeft = nextScroll;
    updateScrollButtons();
  };

  const stopDragging = () => {
    if (!isDraggingRef.current) return;
    isDraggingRef.current = false;
    setIsDragging(false);

    if (hasDraggedRef.current && !rafRef.current) {
      rafRef.current = window.requestAnimationFrame(animateInertia);
    }

    window.setTimeout(() => {
      hasDraggedRef.current = false;
    }, 60);
  };

  const handleStepScroll = (direction) => {
    const el = trackRef.current;
    if (!el) return;
    const step = Math.max(300, Math.round(el.clientWidth * 0.72));
    const maxScroll = el.scrollWidth - el.clientWidth;
    const next = Math.min(
      Math.max(0, el.scrollLeft + direction * step),
      maxScroll
    );
    el.scrollTo({
      left: next,
      behavior: "smooth",
    });
  };

  return (
    <div className="portfolio-carousel-wrap">
      <div
        ref={trackRef}
        className={`portfolio-carousel-track ${isDragging ? "is-dragging" : ""}`}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={stopDragging}
        onMouseLeave={stopDragging}
        onScroll={updateScrollButtons}
        role="region"
        aria-label="Portfolio horizontal carousel"
        tabIndex={0}
      >
        {items.map((item) => (
          <article className="portfolio-slide-card" key={item.id}>
            <div className="portfolio-slide-media">
              {item.type === "image" ? (
                <button
                  type="button"
                  className="portfolio-preview-btn"
                  onClick={() => {
                    if (!hasDraggedRef.current && onPreviewImage) {
                      onPreviewImage(item.src, item.title);
                    }
                  }}
                  aria-label={`Preview ${item.title}`}
                >
                  <img
                    src={item.src}
                    alt={item.title}
                    draggable={false}
                    loading="lazy"
                  />
                </button>
              ) : (
                <iframe
                  src={item.embedUrl}
                  title={item.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              )}
            </div>

            <div className="portfolio-slide-body">
              {item.tag && (
                <span className="portfolio-slide-tag">{item.tag}</span>
              )}
              <h3 className="portfolio-slide-title">{item.title}</h3>
              {item.description && (
                <p className="portfolio-slide-desc">{item.description}</p>
              )}

              {item.type === "image" && onPreviewImage ? (
                <button
                  type="button"
                  className="portfolio-slide-link"
                  onClick={() => onPreviewImage(item.src, item.title)}
                >
                  <Eye size={14} />
                  <span>Lihat Preview</span>
                </button>
              ) : (
                item.externalUrl && (
                  <a
                    href={item.externalUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="portfolio-slide-link"
                    onClick={(e) => {
                      if (hasDraggedRef.current) e.preventDefault();
                    }}
                  >
                    <span>Buka di YouTube</span>
                    <ExternalLink size={14} />
                  </a>
                )
              )}
            </div>
          </article>
        ))}
      </div>

      <div className="portfolio-carousel-controls">
        <button
          type="button"
          className="portfolio-nav-btn"
          onClick={() => handleStepScroll(-1)}
          disabled={!canScrollLeft}
          aria-label="Geser ke kiri"
        >
          <ChevronLeft size={18} />
        </button>
        <button
          type="button"
          className="portfolio-nav-btn"
          onClick={() => handleStepScroll(1)}
          disabled={!canScrollRight}
          aria-label="Geser ke kanan"
        >
          <ChevronRight size={18} />
        </button>
      </div>
    </div>
  );
}