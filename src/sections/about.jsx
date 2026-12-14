import React, { useEffect, useRef, useState } from "react";
import {
  motion,
  useInView,
  useMotionValue,
  useSpring,
} from "motion/react";

const visionText =
  "Menjadi web developer yang mampu membuat website modern, responsif, dan mudah digunakan oleh semua orang.";

const missionText =
  "Terus belajar teknologi web, meningkatkan skill desain, dan membangun project yang bermanfaat serta profesional.";

const aboutImages = [
  { src: "/buat_about1.jpg", alt: "About Image 1" },
  { src: "/buat_about_gnt.png", alt: "About Image 2" },
  { src: "/buat_about3.jpg", alt: "About Image 3" },
  { src: "/buat_about4.jpg", alt: "About Image 4" },
  { src: "/buat_about5.jpg", alt: "About Image 5" },
  { src: "/buat_about6.jpg", alt: "About Image 6" },
  { src: "/buat_about7.jpg", alt: "About Image 7" },
  { src: "/buat_about8.jpg", alt: "About Image 8" },
];

const cardStyle = {
  background: "rgba(15, 23, 42, 0.52)",
  border: "1px solid rgba(148, 163, 184, 0.12)",
  borderRadius: "16px",
  padding: "20px 22px",
  backdropFilter: "blur(8px)",
};

const cardTitleStyle = {
  margin: "0 0 8px",
  fontSize: "16px",
  fontWeight: 600,
  letterSpacing: "0.03em",
  color: "rgba(226, 232, 240, 0.86)",
};

const cardTextStyle = {
  margin: 0,
  fontSize: "14.5px",
  lineHeight: 1.7,
  color: "rgba(148, 163, 184, 0.7)",
};

function About3DRing({ images, onSelectImage }) {
  const safeImages =
    Array.isArray(images) && images.length > 0
      ? images
      : [{ src: "/buat_about1.jpg", alt: "About Fallback" }];

  const stageRef = useRef(null);
  const isDraggingRef = useRef(false);
  const movedDistanceRef = useRef(0);
  const lastXRef = useRef(0);
  const angleRef = useRef(0);

  const [isDragging, setIsDragging] = useState(false);
  const [rotationDeg, setRotationDeg] = useState(0);

  const rawAngle = useMotionValue(0);
  const smoothAngle = useSpring(rawAngle, {
    stiffness: 150,
    damping: 24,
    mass: 0.75,
  });

  useEffect(() => {
    const unsubscribe = smoothAngle.on("change", (latest) => {
      setRotationDeg(latest);
    });
    return () => unsubscribe();
  }, [smoothAngle]);

  const handlePointerDown = (e) => {
    if (e.button !== 0 && e.pointerType === "mouse") return;
    isDraggingRef.current = true;
    movedDistanceRef.current = 0;
    lastXRef.current = e.clientX;
    setIsDragging(true);
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };

  const handlePointerMove = (e) => {
    if (!isDraggingRef.current) return;
    const dx = e.clientX - lastXRef.current;
    lastXRef.current = e.clientX;
    movedDistanceRef.current += Math.abs(dx);

    angleRef.current += dx * 0.45;
    rawAngle.set(angleRef.current);
  };

  const finishDrag = (e) => {
    if (!isDraggingRef.current) return;
    isDraggingRef.current = false;
    setIsDragging(false);
    if (
      e?.pointerId != null &&
      e?.currentTarget?.hasPointerCapture?.(e.pointerId)
    ) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    window.setTimeout(() => {
      movedDistanceRef.current = 0;
    }, 50);
  };

  const count = safeImages.length;
  const stepAngle = 360 / count;
  const radiusX = 215;
  const radiusZ = 150;

  return (
    <div
      ref={stageRef}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={finishDrag}
      onPointerCancel={finishDrag}
      style={{
        position: "relative",
        width: "100%",
        minHeight: "470px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        perspective: "1200px",
        overflow: "visible",
        cursor: isDragging ? "grabbing" : "grab",
        userSelect: "none",
        touchAction: "pan-y",
      }}
    >
      <div
        style={{
          position: "relative",
          width: "100%",
          maxWidth: "620px",
          height: "390px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          transformStyle: "preserve-3d",
        }}
      >
        {safeImages.map((img, idx) => {
          const itemAngle = idx * stepAngle + rotationDeg;
          const rad = (itemAngle * Math.PI) / 180;

          const sinVal = Math.sin(rad);
          const cosVal = Math.cos(rad);
          const depthFactor = (1 - cosVal) / 2;

          const x = sinVal * radiusX;
          const y = -cosVal * 10 + sinVal * 8;
          const z = cosVal * radiusZ;
          const rotateY = sinVal * 34;
          const scale = 1.06 - depthFactor * 0.34;
          const opacity = Math.max(0.18, 1 - depthFactor * 0.78);
          const blurPx = depthFactor * 3.2;
          const zIndex = Math.round(50 + cosVal * 40);

          return (
            <button
              key={`${img.alt}-${idx}`}
              type="button"
              onClick={() => {
                if (movedDistanceRef.current < 8) {
                  onSelectImage?.(idx);
                }
              }}
              aria-label={`Lihat ${img.alt} ukuran penuh`}
              style={{
                position: "absolute",
                width: "185px",
                height: "265px",
                borderRadius: "16px",
                overflow: "hidden",
                border:
                  cosVal > 0.7
                    ? "1.5px solid rgba(248, 250, 252, 0.45)"
                    : "1px solid rgba(148, 163, 184, 0.16)",
                boxShadow:
                  cosVal > 0.7
                    ? "0 26px 50px rgba(0, 0, 0, 0.65)"
                    : "0 12px 24px rgba(0, 0, 0, 0.35)",
                background: "rgba(15, 23, 42, 0.85)",
                padding: 0,
                cursor: isDragging ? "grabbing" : "pointer",
                transform: `translate3d(${x}px, ${y}px, ${z}px) rotateY(${rotateY}deg) scale(${scale})`,
                opacity,
                filter: blurPx > 0.1 ? `blur(${blurPx}px)` : "none",
                zIndex,
                transition: isDragging
                  ? "box-shadow 0.2s ease, border-color 0.2s ease"
                  : "box-shadow 0.25s ease, border-color 0.25s ease",
              }}
            >
              <img
                src={img.src}
                alt={img.alt || `About ${idx + 1}`}
                draggable={false}
                loading="eager"
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  display: "block",
                  pointerEvents: "none",
                }}
              />
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default function About() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: "some" });
  const [typedVision, setTypedVision] = useState("");
  const [typedMission, setTypedMission] = useState("");
  const [fullscreenIndex, setFullscreenIndex] = useState(null);

  useEffect(() => {
    if (!isInView) return;

    let visionIndex = 0;
    let missionIndex = 0;
    let missionStartTimer;
    let missionTimer;

    const visionTimer = window.setInterval(() => {
      visionIndex += 1;
      setTypedVision(visionText.slice(0, visionIndex));

      if (visionIndex >= visionText.length) {
        window.clearInterval(visionTimer);

        missionStartTimer = window.setTimeout(() => {
          missionTimer = window.setInterval(() => {
            missionIndex += 1;
            setTypedMission(missionText.slice(0, missionIndex));

            if (missionIndex >= missionText.length) {
              window.clearInterval(missionTimer);
            }
          }, 30);
        }, 800);
      }
    }, 28);

    return () => {
      window.clearInterval(visionTimer);
      window.clearTimeout(missionStartTimer);
      window.clearInterval(missionTimer);
    };
  }, [isInView]);

  const stepFullscreen = (delta) => {
    setFullscreenIndex((prev) => {
      if (prev === null) return null;
      return (prev + delta + aboutImages.length) % aboutImages.length;
    });
  };

  useEffect(() => {
    const lenis = window.lenis;
    if (lenis) {
      if (fullscreenIndex !== null) {
        lenis.stop();
      } else {
        lenis.start();
      }
    }

    const handleKeyDown = (e) => {
      if (fullscreenIndex === null) return;
      if (e.key === "Escape") setFullscreenIndex(null);
      if (e.key === "ArrowLeft") stepFullscreen(-1);
      if (e.key === "ArrowRight") stepFullscreen(1);
    };

    if (fullscreenIndex !== null) {
      window.addEventListener("keydown", handleKeyDown);
    }

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      if (lenis) lenis.start();
    };
  }, [fullscreenIndex]);

  const activeFullscreenImg =
    fullscreenIndex !== null ? aboutImages[fullscreenIndex] : null;

  return (
    <motion.section
      ref={sectionRef}
      className="content-section about-section about"
      id="about"
      initial={false}
      animate={{
        opacity: isInView ? 1 : 0.95,
        y: isInView ? 0 : 12,
      }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      style={{ minHeight: "500px" }}
    >
      <div className="section-shell about-container">
        <div className="about-text">
          <span className="eyebrow">WHO I AM</span>
          <h2>
            About <span>Me</span>
          </h2>
          <div className="accent-line" />
          <div className="line" />

          <div className="about-cards">
            <div className="card" style={cardStyle}>
              <h3 style={cardTitleStyle}>My Vision</h3>
              <p style={cardTextStyle}>{typedVision || visionText}</p>
            </div>

            <div className="card" style={cardStyle}>
              <h3 style={cardTitleStyle}>My Mission</h3>
              <p style={cardTextStyle}>{typedMission || missionText}</p>
            </div>
          </div>
        </div>

        <div className="about-images" data-lenis-prevent-horizontal>
          <About3DRing
            images={aboutImages}
            onSelectImage={(idx) => setFullscreenIndex(idx)}
          />
        </div>
      </div>

      {activeFullscreenImg && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeFullscreenImg.alt || "Fullscreen preview"}
          onClick={() => setFullscreenIndex(null)}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 99999,
            background: "rgba(3, 7, 18, 0.95)",
            backdropFilter: "blur(10px)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            padding: "24px",
            gap: "16px",
            cursor: "zoom-out",
          }}
        >
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setFullscreenIndex(null);
            }}
            aria-label="Tutup pratinjau penuh"
            style={{
              position: "fixed",
              top: "20px",
              right: "24px",
              width: "44px",
              height: "44px",
              borderRadius: "999px",
              border: "1px solid rgba(248, 250, 252, 0.25)",
              background: "rgba(15, 23, 42, 0.88)",
              color: "#f8fafc",
              fontSize: "24px",
              lineHeight: 1,
              display: "grid",
              placeItems: "center",
              cursor: "pointer",
            }}
          >
            ×
          </button>

          <img
            src={activeFullscreenImg.src}
            alt={activeFullscreenImg.alt}
            onClick={(e) => e.stopPropagation()}
            style={{
              maxWidth: "95vw",
              maxHeight: "82vh",
              width: "auto",
              height: "auto",
              objectFit: "contain",
              borderRadius: "12px",
              boxShadow: "0 25px 70px rgba(0, 0, 0, 0.85)",
              cursor: "default",
            }}
          />

          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "14px",
              cursor: "default",
            }}
          >
            <button
              type="button"
              onClick={() => stepFullscreen(-1)}
              style={{
                padding: "8px 16px",
                borderRadius: "999px",
                border: "1px solid rgba(148, 163, 184, 0.3)",
                background: "rgba(15, 23, 42, 0.9)",
                color: "#f8fafc",
                fontSize: "13px",
                cursor: "pointer",
              }}
            >
              ← Sebelumnya
            </button>
            <span style={{ fontSize: "13px", color: "#cbd5e1" }}>
              {fullscreenIndex + 1} / {aboutImages.length}
            </span>
            <button
              type="button"
              onClick={() => stepFullscreen(1)}
              style={{
                padding: "8px 16px",
                borderRadius: "999px",
                border: "1px solid rgba(148, 163, 184, 0.3)",
                background: "rgba(15, 23, 42, 0.9)",
                color: "#f8fafc",
                fontSize: "13px",
                cursor: "pointer",
              }}
            >
              Berikutnya →
            </button>
          </div>
        </div>
      )}
    </motion.section>
  );
}