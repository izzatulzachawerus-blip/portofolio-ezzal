import React, { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";

const message =
  "Terima kasih sudah melihat portofolio saya. Semoga karya yang saya tampilkan dapat memberi kesan positif.";

export default function Closing() {
  const sectionRef = useRef(null);
  const [inView, setInView] = useState(false);
  const [typed, setTyped] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.18 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!inView) return;

    let index = deleting ? message.length : 0;
    let timer;

    const step = () => {
      if (!deleting) {
        index += 1;
        setTyped(message.slice(0, index));
        if (index < message.length) {
          timer = window.setTimeout(step, 40);
        } else {
          timer = window.setTimeout(() => {
            setDeleting(true);
          }, 2500);
        }
      } else {
        index -= 1;
        setTyped(message.slice(0, index));
        if (index > 0) {
          timer = window.setTimeout(step, 20);
        } else {
          timer = window.setTimeout(() => {
            setDeleting(false);
          }, 350);
        }
      }
    };

    timer = window.setTimeout(step, deleting ? 20 : 40);
    return () => window.clearTimeout(timer);
  }, [inView, deleting]);

  const handleBackToTop = (e) => {
    const lenis = window.lenis;
    if (lenis) {
      e.preventDefault();
      lenis.scrollTo("#home", { duration: 1.2 });
    }
  };

  return (
    <section
      ref={sectionRef}
      className="content-section closing-section"
      id="penutupan"
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? "translateY(0)" : "translateY(28px)",
        transition:
          "opacity 0.75s cubic-bezier(0.22, 1, 0.36, 1), transform 0.75s cubic-bezier(0.22, 1, 0.36, 1)",
      }}
    >
      <div className="section-shell closing-layout">
        <div className="section-copy">
          <span className="eyebrow">THE END</span>
          <h2>
            Thank <span>You</span>
          </h2>
          <div className="accent-line" />
          <p className="closing-message">
            {typed}
            <span className="typing-caret" />
          </p>
          <a
            className="text-link"
            href="#home"
            onClick={handleBackToTop}
          >
            Back to top <ArrowUpRight size={17} />
          </a>
        </div>

        <div className="closing-visual">
          <div className="visual-orbit orbit-one" />
          <div className="visual-orbit orbit-two" />
          <div className="thankyou-art">
            <span className="art-small">THANKS FOR VISITING</span>
            <strong>
              IZ<span>.</span>
            </strong>
            <span className="art-bottom">KEEP BUILDING. KEEP LEARNING.</span>
          </div>
          <span className="floating-chip chip-one">Creativity</span>
          <span className="floating-chip chip-two">Development</span>
        </div>
      </div>
    </section>
  );
}