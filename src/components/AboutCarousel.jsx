import React, { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import "./AboutCarousel.css";

export default function AboutCarousel({ images = [] }) {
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
  }, [images, updateScrollButtons]);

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
    const step = Math.max(260, Math.round(el.clientWidth * 0.72));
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
    <div className="about-carousel-wrap">
      <div
        ref={trackRef}
        className={`about-carousel-track ${isDragging ? "is-dragging" : ""}`}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={stopDragging}
        onMouseLeave={stopDragging}
        onScroll={updateScrollButtons}
        role="region"
        aria-label="About images horizontal carousel"
        tabIndex={0}
      >
        {images.map((item, idx) => (
          <article className="about-slide-card" key={item.src || idx}>
            <div className="about-slide-media">
              <img
                src={item.src}
                alt={item.alt}
                draggable={false}
                loading="lazy"
              />
            </div>
            <div className="about-slide-caption">
              <span>{item.alt}</span>
              <span className="about-slide-badge">0{idx + 1}</span>
            </div>
          </article>
        ))}
      </div>

      <div className="about-carousel-controls">
        <button
          type="button"
          className="about-nav-btn"
          onClick={() => handleStepScroll(-1)}
          disabled={!canScrollLeft}
          aria-label="Geser gambar ke kiri"
        >
          <ChevronLeft size={17} />
        </button>
        <button
          type="button"
          className="about-nav-btn"
          onClick={() => handleStepScroll(1)}
          disabled={!canScrollRight}
          aria-label="Geser gambar ke kanan"
        >
          <ChevronRight size={17} />
        </button>
      </div>
    </div>
  );
}