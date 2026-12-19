import React, { useEffect, useRef, useState } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import gsap from "gsap";
import LoadingScreen from "./components/LoadingScreen.jsx";
import Navbar from "./components/Navbar.jsx";
import HeroConstellation3D from "./components/HeroConstellation3D.jsx";
import About from "./sections/about.jsx";
import Portfolio from "./sections/Portfolio.jsx";
import Mulazamah from "./sections/Mulazamah.jsx";
import Services from "./sections/Services.jsx";
import Skills from "./sections/Skills.jsx";
import Contact from "./sections/Contact.jsx";
import Closing from "./sections/Closing.jsx";
import "./styles/sections.css";

export default function App() {
  const [showPreloader, setShowPreloader] = useState(true);
  const titleRef = useRef(null);

  useEffect(() => {
    const lenis = new Lenis({
      autoRaf: true,
      anchors: true,
      allowNestedScroll: true,
      lerp: 0.09,
    });

    window.lenis = lenis;

    return () => {
      if (window.lenis === lenis) {
        delete window.lenis;
      }
      lenis.destroy();
    };
  }, []);

  const handleTitleClick = () => {
    const el = titleRef.current;
    if (!el) return;

    const backLayer = el.querySelector(".hero-name-back");
    const frontLayer = el.querySelector(".hero-name-front");

    gsap.killTweensOf([backLayer, frontLayer]);

    if (backLayer) {
      gsap.fromTo(
        backLayer,
        {
          x: -52,
          y: -22,
          rotate: -8,
          skewX: -30,
          scale: 1.14,
          filter: "drop-shadow(0 0 26px rgba(255,255,255,0.85))",
        },
        {
          x: 0,
          y: 0,
          rotate: 0,
          skewX: 0,
          scale: 1,
          filter: "drop-shadow(0 0 0px transparent)",
          duration: 1.85,
          ease: "elastic.out(1.6, 0.24)",
          clearProps: "transform,filter",
        }
      );
    }

    if (frontLayer) {
      gsap.fromTo(
        frontLayer,
        {
          x: 58,
          y: 24,
          rotate: 8,
          skewX: 32,
          scale: 1.16,
          filter: "drop-shadow(0 0 30px rgba(56,189,248,0.95))",
        },
        {
          x: 0,
          y: 0,
          rotate: 0,
          skewX: 0,
          scale: 1,
          filter: "drop-shadow(0 0 0px transparent)",
          duration: 2.05,
          delay: 0.1,
          ease: "elastic.out(1.65, 0.24)",
          clearProps: "transform,filter",
        }
      );
    }
  };

  return (
    <>
      {showPreloader && (
        <LoadingScreen onComplete={() => setShowPreloader(false)} />
      )}
      <Navbar />
      <main>
        <section className="intro-section" id="home">
          <div className="intro-glow" />
          <div className="section-shell hero-split">
            <div className="intro-content">
              <span className="eyebrow">
                <span className="status-dot" /> PERSONAL DEVELOPER PORTFOLIO
              </span>

              <h1
                ref={titleRef}
                onClick={handleTitleClick}
                className="hero-sandwich-title is-interactive"
                title="Klik untuk memicu animasi"
              >
                <span
                  className={`hero-name-back ${
                    !showPreloader ? "is-animated" : ""
                  }`}
                >
                  <span className="text-solid-back">Izzatul Haq</span>
                  <span className="text-outline-front" aria-hidden="true">
                    Izzatul Haq
                  </span>
                </span>

                <img
                  src="/hero-portrait.png"
                  alt="Izzatul Haq Zachawerus"
                  className={`hero-name-portrait ${
                    !showPreloader ? "is-animated" : ""
                  }`}
                  style={{
                    position: "absolute",
                    left: "46%",
                    top: "26%",
                    transform: "translate(-50%, -50%)",
                    height: "clamp(260px, 34vw, 390px)",
                    width: "auto",
                    maxHeight: "none",
                    zIndex: 2,
                    pointerEvents: "none",
                  }}
                />

                <span
                  className={`hero-name-front ${
                    !showPreloader ? "is-animated" : ""
                  }`}
                >
                  <span className="text-solid-front">Zachawerus</span>
                  <span className="text-outline-front" aria-hidden="true">
                    Zachawerus
                  </span>
                </span>
              </h1>

              <p>
                Student Developer <i>·</i> Frontend Enthusiast
              </p>
              <a className="primary-button" href="#portfolio">
                Explore my work <span>↗</span>
              </a>
            </div>

            <div className="hero-visual">
              <HeroConstellation3D />
            </div>
          </div>
        </section>
        <About />
        <Portfolio />
        <Mulazamah />
        <Services />
        <Skills />
        <Contact />
        <Closing />
      </main>

      <footer className="site-footer">
        <p>
          Designed & Built by <strong>Izzatul Haq Zachawerus</strong>
        </p>
        <span>© {new Date().getFullYear()} All rights reserved.</span>
      </footer>
    </>
  );
}