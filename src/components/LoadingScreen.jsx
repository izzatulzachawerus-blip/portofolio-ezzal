/*
From Uiverse.io by AqFox - https://uiverse.io/AqFox/young-dragon-29
MIT License, Copyright (c) AqFox (Aquilix)
*/

import React, { useEffect, useState } from "react";
import "./LoadingScreen.css";

export default function LoadingScreen({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [isDone, setIsDone] = useState(false);
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    let rafId;
    let doneTimer;
    let exitTimer;
    const startTime = performance.now();
    const duration = 15000; // 15 detik (15000 ms)

    const tick = (now) => {
      const elapsed = now - startTime;
      const rawRatio = Math.min(elapsed / duration, 1);
      // Kurva halus supaya persentase tetap terasa berjalan konsisten selama 15 detik
      const eased = 1 - Math.pow(1 - rawRatio, 1.45);
      const nextValue = rawRatio >= 1 ? 100 : Math.floor(eased * 100);

      setProgress(nextValue);

      if (rawRatio < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setProgress(100);
        setIsDone(true);

        doneTimer = setTimeout(() => {
          setIsExiting(true);
          exitTimer = setTimeout(() => {
            onComplete?.();
          }, 450);
        }, 700);
      }
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      clearTimeout(doneTimer);
      clearTimeout(exitTimer);
    };
  }, [onComplete]);

  return (
    <div
      className={`preloader-overlay ${isExiting ? "is-exiting" : ""}`}
      aria-live="polite"
      aria-busy={!isExiting}
    >
      <div className="preloader-card">
        <div className="preloader-stage">
          <div className={`spinner ${isDone ? "is-hidden" : ""}`}>
            <div />
            <div />
            <div />
            <div />
            <div />
            <div />
          </div>

          <div
            className={`preloader-check-badge ${isDone ? "is-visible" : ""}`}
            aria-hidden={!isDone}
          >
            <svg className="preloader-check-svg" viewBox="0 0 24 24">
              <path
                className="preloader-check-path"
                d="M5 12.5L10 17.5L19 7.5"
              />
            </svg>
          </div>
        </div>

        <div className="preloader-progress-wrap">
          <div className="preloader-meta">
            <span>{isDone ? "READY" : "LOADING"}</span>
            <span className={`preloader-percent ${isDone ? "is-done" : ""}`}>
              {progress}%
            </span>
          </div>

          <div className="preloader-track">
            <div
              className={`preloader-fill ${isDone ? "is-done" : ""}`}
              style={{ width: `${progress}%` }}
            />
            <span
              className={`preloader-marker ${isDone ? "is-done" : ""}`}
              style={{ left: `${progress}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}