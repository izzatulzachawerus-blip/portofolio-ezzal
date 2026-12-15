import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  FolderOpen,
  FileText,
  ExternalLink,
  X,
  BookOpen,
  Sparkles,
  CheckCircle2,
  ArrowUpRight,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const description =
  "Halaman dokumentasi program mulazamah, rekaman kajian, hafalan Al-Quran, serta catatan materi pembelajaran.";

const items = [
  {
    id: "video1",
    title: "Mulazamah",
    subtitle: "Dokumentasi kajian dan setoran hafalan rutin.",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSeDWuMRM3cSWvIxWv3rQ_ifz2oVxTCCLwHHw&s",
    alt: "Mulazamah",
    tags: ["Routine", "Learning"],
    category: "Routine",
    level: "Routine",
    summary:
      "Arsip rekaman audio/video setoran hafalan kitab dan evaluasi rutin bersama pembimbing dalam program mulazamah.",
    highlights: [
      "Rekaman setoran berurutan per pertemuan",
      "Dokumentasi progres hafalan Aqidatuna & Fathul Ali",
      "Akses folder Google Drive terorganisir",
    ],
    modalTitle: "Dokumentasi Kajian & Hafalan",
    modalDesc:
      "Pilih folder Google Drive di bawah ini untuk memutar atau mengunduh rekaman setoran:",
    links: [
      {
        label: "Folder Setoran Aqidatuna (1-3)",
        meta: "Google Drive • Rekaman Setoran",
        href: "https://drive.google.com/drive/folders/1sJD1RV_YLucW3G4RRzDW-pgHjIXKQHe-",
        type: "folder",
      },
      {
        label: "Folder Setoran Fathul Ali (1-3)",
        meta: "Google Drive • Rekaman Setoran",
        href: "https://drive.google.com/drive/folders/1fFCdw30OuyclPCcrKEXdbtesGVPGFuDp",
        type: "folder",
      },
    ],
  },
  {
    id: "popup_aqidatuna",
    title: "Aqidatuna",
    subtitle: "Kajian akidah dasar dan ringkasan materi.",
    image: "/aqidatuna.png",
    alt: "Aqidatuna",
    tags: ["Study", "Aqidah"],
    category: "Study",
    level: "Aqidah",
    summary:
      "Catatan terstruktur pembahasan pokok-pokok akidah Islam yang disusun untuk memudahkan murojaah harian.",
    highlights: [
      "Ringkasan bab per pertemuan kajian",
      "Poin-poin penting & dalil utama",
      "Format Google Docs mudah dibaca ulang",
    ],
    modalTitle: "Mulazamah — Kitab Aqidatuna",
    modalDesc:
      "Akses dokumen materi dan catatan lengkap kajian Aqidatuna melalui tautan di bawah ini:",
    links: [
      {
        label: "Buka Dokumen Aqidatuna",
        meta: "Google Docs • Catatan Materi",
        href: "https://docs.google.com/document/d/174o7xglOkMP3WekivGF9C4bUcG0Wj40u/edit",
        type: "doc",
      },
    ],
  },
  {
    id: "popup_fathulali",
    title: "Fathul Ali",
    subtitle: "Pembahasan kitab & catatan kajian rutin.",
    image: "/fathul ali.png",
    alt: "Fathul Ali",
    tags: ["Study", "Kitab"],
    category: "Study",
    level: "Kitab",
    summary:
      "Kumpulan catatan materi dan penjelasan inti dari kajian kitab Fathul Ali selama kegiatan belajar rutin.",
    highlights: [
      "Penjelasan istilah dan kaidah penting",
      "Catatan tersusun rapi per pembahasan",
      "Tersinkronisasi langsung di Google Docs",
    ],
    modalTitle: "Mulazamah — Fathul Ali",
    modalDesc:
      "Akses dokumen materi dan catatan lengkap kajian Fathul Ali melalui tautan di bawah ini:",
    links: [
      {
        label: "Buka Dokumen Fathul Ali",
        meta: "Google Docs • Catatan Materi",
        href: "https://docs.google.com/document/d/1jOGPcPCyigC5anfEJVIsQczipCKbftA3/edit",
        type: "doc",
      },
    ],
  },
  {
    id: "popup_nabiyyuna",
    title: "Nabiyyuna",
    subtitle: "Kajian sirah & keteladanan Nabi.",
    image: "/nabyyuna.png",
    alt: "Nabiyyuna",
    tags: ["Study", "Sirah"],
    category: "Study",
    level: "Sirah",
    summary:
      "Dokumentasi catatan kajian sejarah perjalanan hidup dan keteladanan Rasulullah ﷺ dalam kegiatan belajar rutin.",
    highlights: [
      "Kronologi peristiwa dan hikmah utama",
      "Ringkasan pelajaran praktis sehari-hari",
      "Catatan digital siap untuk murojaah",
    ],
    modalTitle: "Mulazamah — Nabiyyuna",
    modalDesc:
      "Akses dokumen materi dan catatan lengkap kajian Nabiyyuna melalui tautan di bawah ini:",
    links: [
      {
        label: "Buka Dokumen Nabiyyuna",
        meta: "Google Docs • Catatan Sirah",
        href: "https://docs.google.com/document/d/1sbkMYK8oiecqtzxtz388ekufQSYYT1go/edit",
        type: "doc",
      },
    ],
  },
  {
    id: "popup_python",
    title: "Pythonanywhere",
    subtitle: "Deploy & latihan project web Django online.",
    image: "/python.png",
    alt: "Pythonanywhere",
    tags: ["Project", "Django"],
    category: "Project",
    level: "Django",
    summary:
      "Implementasi pembelajaran pemrograman web menggunakan Python dan framework Django yang di-deploy secara online.",
    highlights: [
      "Backend Django aktif di cloud",
      "Latihan routing, database & template",
      "Bisa diakses langsung lewat browser",
    ],
    modalTitle: "Pythonanywhere — Project Django",
    modalDesc:
      "Akses hasil deployment latihan web Django online melalui tautan di bawah ini:",
    links: [
      {
        label: "Buka Aplikasi Pythonanywhere",
        meta: "Live Demo • izzal.pythonanywhere.com",
        href: "https://izzal.pythonanywhere.com/",
        type: "link",
      },
    ],
  },
  {
    id: "popup_JS",
    title: "RecipesFinder",
    subtitle: "Deploy & latihan project web Recipe online.",
    image: "/recipe.jpg",
    alt: "Pythonanywhere",
    tags: ["Project", "Recipe"],
    category: "Project",
    level: "JS",
    summary:
      "Implementasi pembelajaran pemrograman web menggunakan JS dan Dummyjson yang di-deploy secara online.",
    highlights: [
      "Backend JS aktif di cloud",
      "Latihan finder, database & template",
      "Bisa diakses langsung lewat browser",
    ],
    modalTitle: "Recipefinder — Recipe JS",
    modalDesc:
      "Akses hasil deployment latihan web Recipe online melalui tautan di bawah ini:",
    links: [
      {
        label: "Buka Aplikasi Recipes",
        meta: "Live Demo • izzal.Recipfinder.com",
        href: "https://recipes-cook-culinova.netlify.app/",
        type: "link",
      },
    ],
  },
  {
    id: "popup_JS",
    title: "HSI-BS",
    subtitle: "Deploy & Membuat Kantin HSI-BS.",
    image: "/hsi.jpg",
    alt: "Dashboard",
    tags: ["Project", "Kantin"],
    category: "Project",
    level: "JS-lanjutan",
    summary:
      "Implementasi pembelajaran pemrograman web menggunakan JS dan Dummyjson yang di-deploy secara online.",
    highlights: [
      "Backend JS aktif di cloud",
      "Latihan Pengulangan, database & template",
      "Bisa diakses langsung lewat browser",
    ],
    modalTitle: "Dashboard — Kantin HSI-BS",
    modalDesc:
      "Akses hasil deployment latihan Pengulangan online melalui tautan di bawah ini:",
    links: [
      {
        label: "Buka Aplikasi Dashboard",
        meta: "Live Demo • izzal.Kantin HSI-BS.com",
        href: "https://project-dashboard-hsibs.netlify.app/",
        type: "link",
      },
    ],
  },
  {
    id: "video3",
    title: "Al-Quran",
    subtitle: "Dokumentasi hafalan dan murojaah Al-Quran.",
    image: "/Quran Light Spirituality - Free photo on Pixabay.jpg",
    alt: "Quran",
    tags: ["Quran", "Hafalan"],
    category: "Quran",
    level: "Quran",
    summary:
      "Arsip rekaman setoran hafalan baru (ziyadah) serta pengulangan hafalan (murojaah) Al-Quran secara berkala.",
    highlights: [
      "Rekaman audio setoran tahfidz",
      "Tracking konsistensi murojaah",
      "Tersimpan rapi di folder Google Drive",
    ],
    modalTitle: "Hafalan dan Murojaah Al-Quran",
    modalDesc:
      "Akses folder rekaman hafalan dan murojaah Al-Quran melalui tautan di bawah ini:",
    links: [
      {
        label: "Buka Folder Al-Quran",
        meta: "Google Drive • Rekaman Tahfidz",
        href: "https://drive.google.com/drive/folders/11kxlfUYAkBnz53_et97Uv1BGrBZvj2sV",
        type: "folder",
      },
    ],
  },
];

const filterCategories = ["Semua", "Study", "Routine", "Quran", "Project"];

export default function Mulazamah() {
  const sectionRef = useRef(null);
  const modalBoxRef = useRef(null);
  const modalBackdropRef = useRef(null);

  const [inView, setInView] = useState(false);
  const [typed, setTyped] = useState("");
  const [activeFilter, setActiveFilter] = useState("Semua");
  const [selectedItem, setSelectedItem] = useState(null);

  const filteredItems =
    activeFilter === "Semua"
      ? items
      : items.filter((item) => item.category === activeFilter);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".mulazamah-header-anim",
        { y: 24, opacity: 0.92 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.08,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 85%",
            once: true,
            onEnter: () => setInView(true),
          },
        }
      );
    }, sectionRef);

    const fallbackTimer = window.setTimeout(() => setInView(true), 400);

    return () => {
      window.clearTimeout(fallbackTimer);
      ctx.revert();
    };
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".mulazamah-card-item",
        { y: 18, scale: 0.97, opacity: 0.9 },
        {
          y: 0,
          scale: 1,
          opacity: 1,
          duration: 0.5,
          stagger: 0.06,
          ease: "power3.out",
          clearProps: "transform",
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [activeFilter]);

  useEffect(() => {
    if (!inView) return;

    let index = 0;
    const timer = window.setInterval(() => {
      index += 1;
      setTyped(description.slice(0, index));
      if (index >= description.length) {
        window.clearInterval(timer);
      }
    }, 26);

    return () => window.clearInterval(timer);
  }, [inView]);

  useEffect(() => {
    const lenis = window.lenis;
    if (selectedItem) {
      if (lenis) lenis.stop();

      if (modalBackdropRef.current && modalBoxRef.current) {
        gsap.fromTo(
          modalBackdropRef.current,
          { opacity: 0 },
          { opacity: 1, duration: 0.25, ease: "power2.out" }
        );
        gsap.fromTo(
          modalBoxRef.current,
          { opacity: 0, y: 28, scale: 0.94, rotateX: 6 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            rotateX: 0,
            duration: 0.42,
            ease: "back.out(1.4)",
          }
        );
        gsap.fromTo(
          ".modal-stagger",
          { opacity: 0, y: 12 },
          {
            opacity: 1,
            y: 0,
            duration: 0.35,
            stagger: 0.06,
            delay: 0.1,
            ease: "power2.out",
          }
        );
      }
    } else if (lenis) {
      lenis.start();
    }

    return () => {
      if (lenis) lenis.start();
    };
  }, [selectedItem]);

  const handleCloseModal = () => {
    if (!modalBoxRef.current || !modalBackdropRef.current) {
      setSelectedItem(null);
      return;
    }
    gsap.to(modalBoxRef.current, {
      opacity: 0,
      y: 18,
      scale: 0.95,
      duration: 0.22,
      ease: "power2.in",
    });
    gsap.to(modalBackdropRef.current, {
      opacity: 0,
      duration: 0.22,
      ease: "power2.in",
      onComplete: () => setSelectedItem(null),
    });
  };

  const handleCardMove = (e) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;

    gsap.to(card, {
      rotateY: nx * 7,
      rotateX: ny * -7,
      y: -4,
      duration: 0.35,
      ease: "power2.out",
      transformPerspective: 950,
    });
  };

  const handleCardLeave = (e) => {
    gsap.to(e.currentTarget, {
      rotateY: 0,
      rotateX: 0,
      y: 0,
      duration: 0.45,
      ease: "elastic.out(1, 0.65)",
    });
  };

  return (
    <section
      ref={sectionRef}
      className="content-section mulazamah-section portfolio"
      id="mulazamah"
      style={{ minHeight: "520px", opacity: 1 }}
    >
      <div className="section-shell">
        <div className="center-heading">
          <span className="eyebrow mulazamah-header-anim">STUDY & ROUTINE</span>
          <h2 className="section-title mulazamah-header-anim">
            My <span>Mulazamah</span>
          </h2>
          <div className="accent-line mulazamah-header-anim" />
          <p
            id="mulazamah-desc"
            className="mulazamah-header-anim"
            style={{
              color: "#94a3b8",
              marginBottom: "22px",
              fontSize: "15px",
              minHeight: "24px",
            }}
          >
            {typed || description}
          </p>

          <div
            className="mulazamah-header-anim"
            style={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "center",
              gap: "8px",
              marginBottom: "32px",
            }}
          >
            {filterCategories.map((cat) => {
              const isActive = activeFilter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveFilter(cat)}
                  style={{
                    padding: "7px 16px",
                    borderRadius: "999px",
                    border: isActive
                      ? "1px solid rgba(56, 189, 248, 0.6)"
                      : "1px solid rgba(148, 163, 184, 0.18)",
                    background: isActive
                      ? "rgba(56, 189, 248, 0.16)"
                      : "rgba(18, 28, 49, 0.72)",
                    color: isActive ? "#38bdf8" : "#cbd5e1",
                    fontSize: "12.5px",
                    fontWeight: isActive ? 600 : 500,
                    cursor: "pointer",
                    transition: "all 0.25s ease",
                  }}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: "18px",
            perspective: "1100px",
          }}
        >
          {filteredItems.map((item) => (
            <article
              key={item.id}
              className="mulazamah-card-item"
              onClick={() => setSelectedItem(item)}
              onMouseMove={handleCardMove}
              onMouseLeave={handleCardLeave}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setSelectedItem(item);
                }
              }}
              style={{
                position: "relative",
                display: "flex",
                alignItems: "center",
                gap: "16px",
                padding: "14px",
                minHeight: "126px",
                borderRadius: "18px",
                overflow: "hidden",
                cursor: "pointer",
                background:
                  "linear-gradient(135deg, rgba(25, 37, 63, 0.88) 0%, rgba(16, 25, 45, 0.94) 100%)",
                border: "1px solid rgba(148, 163, 184, 0.18)",
                boxShadow:
                  "0 14px 32px rgba(2, 6, 23, 0.42), inset 0 1px 0 rgba(255, 255, 255, 0.08)",
                transformStyle: "preserve-3d",
              }}
            >
              {/* Foto blur di latar belakang kartu */}
              <img
                src={item.image}
                alt=""
                aria-hidden="true"
                style={{
                  position: "absolute",
                  inset: "-12px",
                  width: "calc(100% + 24px)",
                  height: "calc(100% + 24px)",
                  objectFit: "cover",
                  opacity: 0.34,
                  filter: "blur(11px) saturate(1.3) contrast(1.05)",
                  transform: "scale(1.16)",
                  pointerEvents: "none",
                }}
              />
              <div
                aria-hidden="true"
                style={{
                  position: "absolute",
                  inset: 0,
                  background:
                    "linear-gradient(105deg, rgba(11, 18, 34, 0.52) 0%, rgba(15, 23, 42, 0.72) 52%, rgba(20, 31, 54, 0.84) 100%)",
                  pointerEvents: "none",
                }}
              />

              {/* Thumbnail Kotak di Sisi Kiri */}
              <div
                style={{
                  position: "relative",
                  zIndex: 1,
                  flex: "0 0 96px",
                  width: "96px",
                  height: "96px",
                  borderRadius: "14px",
                  overflow: "hidden",
                  background: "#0f172a",
                  border: "1px solid rgba(255, 255, 255, 0.14)",
                  boxShadow: "0 8px 18px rgba(2, 6, 23, 0.45)",
                }}
              >
                <img
                  src={item.image}
                  alt={item.alt}
                  loading="eager"
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    display: "block",
                  }}
                />
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    background:
                      "linear-gradient(180deg, rgba(2, 6, 23, 0.48) 0%, transparent 55%)",
                  }}
                />
                <span
                  style={{
                    position: "absolute",
                    top: "7px",
                    left: "8px",
                    fontSize: "10.5px",
                    fontWeight: 700,
                    color: "#f8fafc",
                    textShadow: "0 1px 4px rgba(0, 0, 0, 0.85)",
                    letterSpacing: "0.02em",
                  }}
                >
                  {item.level}
                </span>
              </div>

              {/* Konten Teks di Sisi Kanan */}
              <div
                style={{
                  position: "relative",
                  zIndex: 1,
                  flex: 1,
                  minWidth: 0,
                  paddingRight: "6px",
                }}
              >
                <h3
                  style={{
                    margin: "0 0 6px",
                    fontSize: "16.5px",
                    fontWeight: 700,
                    color: "#f8fafc",
                    lineHeight: 1.25,
                  }}
                >
                  {item.title}
                </h3>
                <p
                  style={{
                    margin: 0,
                    fontSize: "12.5px",
                    lineHeight: 1.5,
                    color: "#cbd5e1",
                    display: "-webkit-box",
                    WebkitLineClamp: 2,
                    WebkitBoxOrient: "vertical",
                    overflow: "hidden",
                  }}
                >
                  {item.subtitle}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>

      {selectedItem && (
        <div
          ref={modalBackdropRef}
          className="video-overlay"
          data-lenis-prevent
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(2, 6, 23, 0.84)",
            backdropFilter: "blur(8px)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 1000,
            padding: "20px",
          }}
          onClick={handleCloseModal}
        >
          <div
            ref={modalBoxRef}
            className="video-popup-box multi-video"
            style={{
              position: "relative",
              background: "linear-gradient(165deg, #0f172a 0%, #090e1a 100%)",
              border: "1px solid rgba(56, 189, 248, 0.25)",
              borderRadius: "22px",
              padding: "26px",
              maxWidth: "560px",
              width: "100%",
              textAlign: "left",
              boxShadow: "0 28px 65px rgba(0, 0, 0, 0.65)",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={handleCloseModal}
              aria-label="Tutup popup"
              style={{
                position: "absolute",
                top: "16px",
                right: "16px",
                width: "34px",
                height: "34px",
                borderRadius: "999px",
                background: "rgba(30, 41, 59, 0.8)",
                border: "1px solid rgba(148, 163, 184, 0.22)",
                color: "#e2e8f0",
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
              }}
            >
              <X size={18} />
            </button>

            <div
              className="modal-stagger"
              style={{
                display: "flex",
                alignItems: "center",
                gap: "14px",
                marginBottom: "16px",
                paddingRight: "32px",
              }}
            >
              <img
                src={selectedItem.image}
                alt={selectedItem.alt}
                style={{
                  width: "64px",
                  height: "64px",
                  borderRadius: "14px",
                  objectFit: "cover",
                  border: "1px solid rgba(56, 189, 248, 0.35)",
                  flexShrink: 0,
                }}
              />
              <div>
                <span
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "5px",
                    fontSize: "11.5px",
                    fontWeight: 600,
                    color: "#38bdf8",
                    textTransform: "uppercase",
                    letterSpacing: "0.06em",
                  }}
                >
                  <Sparkles size={13} />
                  {selectedItem.level}
                </span>
                <h2
                  style={{
                    color: "#f8fafc",
                    margin: "3px 0 0",
                    fontSize: "21px",
                    lineHeight: 1.25,
                  }}
                >
                  {selectedItem.modalTitle}
                </h2>
              </div>
            </div>

            <p
              className="modal-stagger"
              style={{
                color: "#cbd5e1",
                fontSize: "14px",
                lineHeight: 1.65,
                margin: "0 0 14px",
              }}
            >
              {selectedItem.summary}
            </p>

            <div
              className="modal-stagger"
              style={{
                background: "rgba(30, 41, 59, 0.45)",
                border: "1px solid rgba(148, 163, 184, 0.14)",
                borderRadius: "14px",
                padding: "12px 14px",
                marginBottom: "18px",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "6px",
                  fontSize: "12px",
                  fontWeight: 600,
                  color: "#94a3b8",
                  marginBottom: "8px",
                }}
              >
                <BookOpen size={14} color="#38bdf8" />
                <span>Yang Tersedia di Dalamnya:</span>
              </div>
              <ul
                style={{
                  listStyle: "none",
                  padding: 0,
                  margin: 0,
                  display: "flex",
                  flexDirection: "column",
                  gap: "6px",
                }}
              >
                {selectedItem.highlights.map((point) => (
                  <li
                    key={point}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "8px",
                      fontSize: "13px",
                      color: "#e2e8f0",
                    }}
                  >
                    <CheckCircle2
                      size={15}
                      style={{ color: "#38bdf8", flexShrink: 0 }}
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <p
              className="modal-stagger"
              style={{
                color: "#94a3b8",
                fontSize: "13px",
                marginBottom: "12px",
              }}
            >
              {selectedItem.modalDesc}
            </p>

            <div
              className="modal-stagger"
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "10px",
              }}
            >
              {selectedItem.links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  className="doc-button"
                  style={{
                    width: "100%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: "12px",
                    padding: "12px 16px",
                    borderRadius: "14px",
                    background: "rgba(56, 189, 248, 0.12)",
                    border: "1px solid rgba(56, 189, 248, 0.35)",
                    color: "#f8fafc",
                    textDecoration: "none",
                    transition: "all 0.2s ease",
                  }}
                >
                  <span
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "10px",
                    }}
                  >
                    {link.type === "folder" && (
                      <FolderOpen size={19} color="#38bdf8" />
                    )}
                    {link.type === "doc" && (
                      <FileText size={19} color="#38bdf8" />
                    )}
                    {link.type === "link" && (
                      <ExternalLink size={19} color="#38bdf8" />
                    )}
                    <span>
                      <strong style={{ display: "block", fontSize: "14px" }}>
                        {link.label}
                      </strong>
                      {link.meta && (
                        <small style={{ color: "#94a3b8", fontSize: "11.5px" }}>
                          {link.meta}
                        </small>
                      )}
                    </span>
                  </span>
                  <ArrowUpRight size={17} color="#38bdf8" />
                </a>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}