import React, { useEffect, useRef, useState } from "react";
import {
  Code2,
  Paintbrush,
  Smartphone,
  Rocket,
  ArrowLeft,
  CheckCircle2,
} from "lucide-react";
import {
  AnimatePresence,
  motion,
  useInView,
  useMotionValue,
  useSpring,
  useTransform,
} from "motion/react";

const description =
  "Saya menyediakan berbagai layanan digital seperti pembuatan website, desain UI modern, dan optimasi performa.";

const services = [
  {
    id: "web-dev",
    icon: Code2,
    title: "Web Development",
    text: "Website modern, cepat & responsive.",
    badge: "Fullstack / Frontend",
    summary:
      "Membangun website atau aplikasi web interaktif dengan struktur komponen yang rapi, mudah dikembangkan, dan nyaman dipakai.",
    highlights: [
      "Struktur kode bersih & modular",
      "Interaksi dan state yang responsif",
      "Siap di-deploy ke hosting modern",
    ],
  },
  {
    id: "ui-design",
    icon: Paintbrush,
    title: "UI Design",
    text: "Desain clean & user-friendly.",
    badge: "Visual & Hierarchy",
    summary:
      "Menata layout, tipografi, kontras warna, dan jarak antar elemen agar tampilan terasa modern serta mudah dibaca.",
    highlights: [
      "Konsistensi warna & spacing",
      "Hierarki visual yang jelas",
      "Transisi halus tanpa mengganggu konten",
    ],
  },
  {
    id: "responsive",
    icon: Smartphone,
    title: "Responsive",
    text: "Tampilan semua device aman.",
    badge: "Mobile First",
    summary:
      "Menyesuaikan grid, teks, dan komponen agar tetap proporsional di HP, tablet, laptop, maupun layar lebar.",
    highlights: [
      "Bebas geser horizontal di mobile",
      "Tombol & area sentuh pas di layar kecil",
      "Penyesuaian tata letak otomatis",
    ],
  },
  {
    id: "performance",
    icon: Rocket,
    title: "Performance",
    text: "Loading cepat & ringan.",
    badge: "Speed & Smoothness",
    summary:
      "Menjaga performa animasi dan rendering tetap ringan agar perpindahan tab maupun scroll terasa mulus.",
    highlights: [
      "Animasi spring & transform yang ringan",
      "Fallback aman agar tidak blank",
      "Pengalaman buka bagian yang cepat",
    ],
  },
];

function ServiceCard3D({ service, index, isInView, onOpenTab }) {
  const { icon: Icon, title, text, badge } = service;

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);

  const smoothX = useSpring(rawX, { stiffness: 220, damping: 20, mass: 0.65 });
  const smoothY = useSpring(rawY, { stiffness: 220, damping: 20, mass: 0.65 });

  const rotateY = useTransform(smoothX, [-1, 1], [-11, 11]);
  const rotateX = useTransform(smoothY, [-1, 1], [11, -11]);
  const depthX = useTransform(smoothX, [-1, 1], [-5, 5]);
  const depthY = useTransform(smoothY, [-1, 1], [-5, 5]);

  const handlePointerMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    rawX.set(Math.max(-1, Math.min(1, nx)));
    rawY.set(Math.max(-1, Math.min(1, ny)));
  };

  const handlePointerLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  return (
    <motion.article
      className="service-card"
      onClick={onOpenTab}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onOpenTab();
        }
      }}
      initial={false}
      animate={{
        opacity: isInView ? 1 : 0.95,
        y: isInView ? 0 : 12,
      }}
      whileHover={{ scale: 1.03, z: 24 }}
      whileTap={{ scale: 0.97, z: 8 }}
      transition={{
        opacity: {
          duration: 0.45,
          delay: Math.min(index * 0.06, 0.3),
          ease: [0.22, 1, 0.36, 1],
        },
        y: {
          duration: 0.45,
          delay: Math.min(index * 0.06, 0.3),
          ease: [0.22, 1, 0.36, 1],
        },
        scale: { type: "spring", stiffness: 300, damping: 22 },
      }}
      style={{
        "--delay": `${index * 80}ms`,
        perspective: 950,
        transformStyle: "preserve-3d",
        rotateX,
        rotateY,
        cursor: "pointer",
        position: "relative",
      }}
    >
      <motion.span
        className="service-icon"
        style={{
          x: depthX,
          y: depthY,
          transform: "translateZ(18px)",
        }}
      >
        <Icon size={25} strokeWidth={1.8} />
      </motion.span>

      <motion.div style={{ transform: "translateZ(12px)" }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: "8px",
          }}
        >
          <h3 style={{ color: "#292724", margin: 0 }}>{title}</h3>
          <span
            style={{
              fontSize: "11px",
              fontWeight: 600,
              padding: "3px 9px",
              borderRadius: "999px",
              background: "rgba(166, 155, 139, 0.22)",
              border: "1px solid rgba(166, 155, 139, 0.45)",
              color: "#292724",
            }}
          >
            {badge}
          </span>
        </div>
        <p style={{ color: "#57534e", marginTop: "8px" }}>{text}</p>
        <span
          style={{
            display: "inline-block",
            marginTop: "10px",
            fontSize: "12px",
            fontWeight: 600,
            color: "#A69B8B",
          }}
        >
          Buka tab detail →
        </span>
      </motion.div>

      <motion.span
        className="card-index"
        style={{
          transform: "translateZ(20px)",
          color: "#A69B8B",
        }}
      >
        0{index + 1}
      </motion.span>
    </motion.article>
  );
}

export default function Services() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: "some" });
  const [typed, setTyped] = useState("");
  const [activeTabId, setActiveTabId] = useState(null);

  useEffect(() => {
    if (!isInView) return;

    let index = 0;
    const timer = window.setInterval(() => {
      index += 1;
      setTyped(description.slice(0, index));
      if (index >= description.length) {
        window.clearInterval(timer);
      }
    }, 25);

    return () => window.clearInterval(timer);
  }, [isInView]);

  const activeService =
    services.find((item) => item.id === activeTabId) || null;
  const ActiveIcon = activeService?.icon || Code2;

  return (
    <motion.section
      ref={sectionRef}
      className="content-section services-section"
      id="services"
      initial={false}
      animate={{
        opacity: isInView ? 1 : 0.95,
        y: isInView ? 0 : 12,
      }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      style={{
        position: "relative",
        minHeight: "380px",
        paddingBottom: "110px",
        overflow: "visible",
      }}
    >
      <div className="section-shell services-layout">
        <div className="section-copy">
          <span className="eyebrow">WHAT I CAN DO</span>
          <h2>
            My <span>Services</span>
          </h2>
          <div className="accent-line" />
          <p>
            {typed || description}
            <span className="typing-caret" />
          </p>
        </div>

        <div style={{ width: "100%", perspective: "1100px" }}>
          <AnimatePresence mode="wait">
            {!activeService ? (
              <motion.div
                key="all-services-tab"
                initial={{ opacity: 0, x: -18, rotateY: -4 }}
                animate={{ opacity: 1, x: 0, rotateY: 0 }}
                exit={{ opacity: 0, x: -18, rotateY: -4 }}
                transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                className="services-grid"
                style={{ transformStyle: "preserve-3d" }}
              >
                {services.map((service, index) => (
                  <ServiceCard3D
                    key={service.id}
                    service={service}
                    index={index}
                    isInView={isInView}
                    onOpenTab={() => setActiveTabId(service.id)}
                  />
                ))}
              </motion.div>
            ) : (
              <motion.div
                key={`tab-${activeService.id}`}
                initial={{ opacity: 0, x: 24, rotateY: 5 }}
                animate={{ opacity: 1, x: 0, rotateY: 0 }}
                exit={{ opacity: 0, x: 24, rotateY: 5 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                style={{
                  padding: "24px",
                  borderRadius: "20px",
                  background: "linear-gradient(160deg, #35322e 0%, #292724 100%)",
                  border: "1px solid rgba(166, 155, 139, 0.35)",
                  boxShadow: "0 22px 48px rgba(41, 39, 36, 0.24)",
                  transformStyle: "preserve-3d",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: "12px",
                    marginBottom: "20px",
                  }}
                >
                  <button
                    type="button"
                    onClick={() => setActiveTabId(null)}
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "8px",
                      padding: "8px 14px",
                      borderRadius: "999px",
                      border: "1px solid rgba(166, 155, 139, 0.35)",
                      background: "rgba(54, 51, 47, 0.9)",
                      color: "#F2F0EB",
                      fontSize: "13px",
                      fontWeight: 500,
                      cursor: "pointer",
                    }}
                  >
                    <ArrowLeft size={15} />
                    <span>Kembali</span>
                  </button>

                  <div
                    role="tablist"
                    aria-label="Pilih tab layanan"
                    style={{
                      display: "flex",
                      flexWrap: "wrap",
                      gap: "6px",
                    }}
                  >
                    {services.map((tab) => {
                      const isCurrent = tab.id === activeService.id;
                      return (
                        <button
                          key={tab.id}
                          type="button"
                          role="tab"
                          aria-selected={isCurrent}
                          onClick={() => setActiveTabId(tab.id)}
                          style={{
                            padding: "6px 12px",
                            borderRadius: "999px",
                            border: isCurrent
                              ? "1px solid #A69B8B"
                              : "1px solid rgba(166, 155, 139, 0.25)",
                            background: isCurrent
                              ? "#A69B8B"
                              : "rgba(41, 39, 36, 0.8)",
                            color: isCurrent ? "#292724" : "#E8E4DC",
                            fontSize: "12px",
                            fontWeight: isCurrent ? 700 : 500,
                            cursor: "pointer",
                          }}
                        >
                          {tab.title}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "12px",
                    marginBottom: "12px",
                  }}
                >
                  <span
                    className="service-icon"
                    style={{
                      margin: 0,
                      color: "#F2F0EB",
                      background: "rgba(166, 155, 139, 0.18)",
                      borderColor: "rgba(166, 155, 139, 0.35)",
                    }}
                  >
                    <ActiveIcon size={22} strokeWidth={1.8} />
                  </span>
                  <div>
                    <span
                      style={{
                        fontSize: "11.5px",
                        fontWeight: 700,
                        letterSpacing: "0.08em",
                        textTransform: "uppercase",
                        color: "#A69B8B",
                      }}
                    >
                      {activeService.badge}
                    </span>
                    <h3
                      style={{
                        margin: "2px 0 0",
                        fontSize: "21px",
                        color: "#F2F0EB",
                      }}
                    >
                      {activeService.title}
                    </h3>
                  </div>
                </div>

                <p
                  style={{
                    margin: "0 0 16px",
                    fontSize: "14.5px",
                    lineHeight: 1.7,
                    color: "#E8E4DC",
                  }}
                >
                  {activeService.summary}
                </p>

                <ul
                  style={{
                    listStyle: "none",
                    padding: 0,
                    margin: 0,
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
                    gap: "10px",
                  }}
                >
                  {activeService.highlights.map((item) => (
                    <li
                      key={item}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "8px",
                        fontSize: "13.5px",
                        color: "#F2F0EB",
                        background: "rgba(54, 51, 47, 0.75)",
                        padding: "10px 12px",
                        borderRadius: "12px",
                        border: "1px solid rgba(166, 155, 139, 0.24)",
                      }}
                    >
                      <CheckCircle2
                        size={16}
                        style={{ flexShrink: 0, color: "#A69B8B" }}
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Gelombang bawah Services yang menutup mulus ke section Skills */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          left: "-2%",
          right: "-2%",
          bottom: "-1px",
          height: "84px",
          pointerEvents: "none",
          zIndex: 15,
        }}
      >
        <svg
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
          style={{ width: "100%", height: "100%", display: "block" }}
        >
          <path
            d="M0,56 C320,12 680,118 1080,46 C1260,14 1365,34 1440,52"
            fill="none"
            stroke="#A69B8B"
            strokeOpacity="0.38"
            strokeWidth="2"
          />
          <path
            d="M0,56 C320,12 680,118 1080,46 C1260,14 1365,34 1440,52 L1440,120 L0,120 Z"
            fill="#292724"
          />
        </svg>
      </div>
    </motion.section>
  );
}