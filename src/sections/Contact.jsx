import React, { useEffect, useRef, useState } from "react";

const description = "Hubungi saya melalui platform berikut di pencet yaa!!";

const contacts = [
  {
    name: "Instagram",
    handle: "@ezzal_do",
    href: "https://www.instagram.com/ezzal_do/",
    accent: "#e1306c",
    external: true,
    logo: (
      <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2.5" y="2.5" width="19" height="19" rx="5" />
        <circle cx="12" cy="12" r="4.2" />
        <circle cx="17.5" cy="6.5" r="1.1" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    name: "YouTube",
    handle: "Channel YouTube",
    href: "https://www.youtube.com/channel/UCskWt91Po9AxDeYIQjWEwJw",
    accent: "#ff0033",
    external: true,
    logo: (
      <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
        <path d="M23.2 6.8a3 3 0 0 0-2.1-2.1C19.2 4.2 12 4.2 12 4.2s-7.2 0-9.1.5A3 3 0 0 0 .8 6.8 31.4 31.4 0 0 0 .3 12a31.4 31.4 0 0 0 .5 5.2 3 3 0 0 0 2.1 2.1c1.9.5 9.1.5 9.1.5s7.2 0 9.1-.5a3 3 0 0 0 2.1-2.1c.3-1.7.5-3.4.5-5.2 0-1.8-.2-3.5-.5-5.2ZM9.7 15.3V8.7l6 3.3-6 3.3Z" />
      </svg>
    ),
  },
  {
    name: "WhatsApp",
    handle: "Chat Langsung",
    href: "https://wa.me/6288221757250",
    accent: "#25d366",
    external: true,
    logo: (
      <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
        <path d="M12.04 2a9.9 9.9 0 0 0-8.46 15.05L2 22l5.1-1.52A9.9 9.9 0 1 0 12.04 2Zm5.78 14.02c-.24.68-1.4 1.3-1.94 1.38-.5.08-1.13.11-1.82-.11-.42-.14-.96-.32-1.65-.62-2.9-1.26-4.78-4.18-4.93-4.38-.14-.2-1.18-1.57-1.18-3 0-1.42.74-2.12 1.01-2.41.27-.29.58-.36.78-.36h.56c.18 0 .42-.07.66.5.24.58.82 2.01.9 2.16.07.15.12.32.02.51-.1.2-.15.32-.3.49-.15.17-.31.38-.44.51-.15.15-.3.31-.13.6.17.3.76 1.25 1.63 2.03 1.12 1 2.07 1.31 2.36 1.46.3.15.47.12.64-.07.17-.2.74-.86.94-1.16.2-.3.39-.25.66-.15.27.1 1.72.81 2.01.96.3.15.49.22.56.34.07.12.07.7-.17 1.38Z" />
      </svg>
    ),
  },
  {
    name: "Email",
    handle: "izzatulzachawerus@gmail.com",
    href: "mailto:izzatulzachawerus@gmail.com",
    accent: "#38bdf8",
    external: false,
    logo: (
      <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2.5" y="4.5" width="19" height="15" rx="3" />
        <path d="m3.5 6 8.5 6.5L20.5 6" />
      </svg>
    ),
  },
];

export default function Contact() {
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

    let index = deleting ? description.length : 0;
    let timer;

    const step = () => {
      if (!deleting) {
        index += 1;
        setTyped(description.slice(0, index));
        if (index < description.length) {
          timer = window.setTimeout(step, 40);
        } else {
          timer = window.setTimeout(() => {
            setDeleting(true);
          }, 2500);
        }
      } else {
        index -= 1;
        setTyped(description.slice(0, index));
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

  return (
    <section
      ref={sectionRef}
      className="content-section contact-section contact"
      id="contact"
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? "translateY(0)" : "translateY(28px)",
        transition:
          "opacity 0.75s cubic-bezier(0.22, 1, 0.36, 1), transform 0.75s cubic-bezier(0.22, 1, 0.36, 1)",
      }}
    >
      <div className="section-shell contact-container">
        <div className="contact-image">
          <div className="contact-photo-frame">
            <img src="/buat_contact.jpg" alt="Contact Image" />
          </div>
        </div>

        <div className="contact-text">
          <span className="eyebrow">GET IN TOUCH</span>
          <h2>
            Contact <span>Me</span>
          </h2>
          <div className="accent-line" />
          <p id="contact-desc">
            {typed}
            <span className="typing-caret" />
          </p>

          <div className="contact-icons">
            {contacts.map(({ name, handle, href, accent, logo, external }) => (
              <a
                key={name}
                href={href}
                className="contact-social-card"
                style={{ "--social-accent": accent }}
                aria-label={name}
                {...(external
                  ? { target: "_blank", rel: "noreferrer" }
                  : {})}
              >
                <span className="contact-social-logo">{logo}</span>
                <span className="contact-social-info">
                  <strong>{name}</strong>
                  <small>{handle}</small>
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}