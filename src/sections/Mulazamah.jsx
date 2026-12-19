import React, { useEffect, useMemo, useRef, useState } from "react";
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
    id: "mulazamah-routine",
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
    id: "popup-aqidatuna",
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
    id: "popup-fathulali",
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
    id: "popup-nabiyyuna",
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
    id: "popup-python",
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
    id: "popup-recipes-finder",
    title: "RecipesFinder",
    subtitle: "Deploy & latihan project web Recipe online.",
    image: "/recipe.jpg",
    alt: "RecipesFinder",
    tags: ["Project", "Recipe"],
    category: "Project",
    level: "JS",
    summary:
      "Implementasi pembelajaran pemrograman web menggunakan JS dan DummyJSON yang di-deploy secara online.",
    highlights: [
      "Integrasi data resep interaktif",
      "Fitur pencarian & tampilan responsif",
      "Bisa diakses langsung lewat browser",
    ],
    modalTitle: "Recipefinder — Recipe JS",
    modalDesc:
      "Akses hasil deployment latihan web Recipe online melalui tautan di bawah ini:",
    links: [
      {
        label: "Buka Aplikasi Recipes",
        meta: "Live Demo • recipes-cook-culinova.netlify.app",
        href: "https://recipes-cook-culinova.netlify.app/",
        type: "link",
      },
    ],
  },
  {
    id: "popup-hsi-bs",
    title: "HSI-BS",
    subtitle: "Deploy & Membuat Kantin HSI-BS.",
    image: "/hsi.jpg",
    alt: "Kantin HSI-BS",
    tags: ["Project", "Kantin"],
    category: "Project",
    level: "JS-lanjutan",
    summary:
      "Implementasi pembelajaran pemrograman web menggunakan JS lanjutan untuk antarmuka Kantin HSI-BS.",
    highlights: [
      "Pengelolaan daftar & alur pemesanan",
      "Struktur komponen interaktif",
      "Bisa diakses langsung lewat browser",
    ],
    modalTitle: "Dashboard — Kantin HSI-BS",
    modalDesc:
      "Akses hasil deployment latihan web Kantin HSI-BS melalui tautan di bawah ini:",
    links: [
      {
        label: "Buka Aplikasi Dashboard",
        meta: "Live Demo • project-dashboard-hsibs.netlify.app",
        href: "https://project-dashboard-hsibs.netlify.app/",
        type: "link",
      },
    ],
  },
  {
    id: "quran-tahfidz",
    title: "Al-Quran",
    subtitle: "Dokumentasi hafalan dan murojaah Al-Quran.",
    image: "/Quran Light Spirituality - Free photo on Pixabay.jpg",
    alt: "Al-Quran",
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

function wrapLoopOffset(value, cycleWidth) {
  if (!cycleWidth || cycleWidth <= 0) return value;
  let res = value % cycleWidth;
  if (res > 0) res -= cycleWidth;
  return res;
}

function MulazamahCard({ item, onSelect, shouldIgnoreClick, isDuplicate = false }) {
  return (
    <article
      className="mulazamah-card-item"
      aria-hidden={isDuplicate || undefined}
      tabIndex={isDuplicate ? -1 : 0}
      role={isDuplicate ? undefined : "button"}
      onClick={
        isDuplicate
          ? undefined
          : () => {
              if (shouldIgnoreClick()) return;
              onSelect(item);
            }
      }
      onKeyDown={
        isDuplicate
          ? undefined
          : (e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onSelect(item);
              }
            }
      }
      style={{
        position: "relative",
        flex: "0 0 clamp(300px, 31vw, 370px)",
        width: "clamp(300px, 31vw, 370px)",
        display: "flex",
        alignItems: "center",
        gap: "15px",
        padding: "13px",
        minHeight: "116px",
        borderRadius: "18px",
        overflow: "hidden",
        cursor: "grab",
        userSelect: "none",
        background:
          "linear-gradient(135deg, rgba(54, 51, 47, 0.92) 0%, rgba(41, 39, 36, 0.98) 100%)",
        border: "1px solid rgba(166, 155, 139, 0.28)",
        boxShadow:
          "0 14px 30px rgba(20, 19, 17, 0.45), inset 0 1px 0 rgba(242, 240, 235, 0.08)",
        transition: "border-color 0.25s ease, box-shadow 0.25s ease",
      }}
    >
      <img
        src={item.image}
        alt=""
        aria-hidden="true"
        draggable={false}
        style={{
          position: "absolute",
          inset: "-12px",
          width: "calc(100% + 24px)",
          height: "calc(100% + 24px)",
          objectFit: "cover",
          opacity: 0.28,
          filter: "blur(11px) sepia(0.25) saturate(0.95) contrast(1.05)",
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
            "linear-gradient(105deg, rgba(41, 39, 36, 0.58) 0%, rgba(41, 39, 36, 0.78) 52%, rgba(33, 31, 29, 0.88) 100%)",
          pointerEvents: "none",
        }}
      />

      <div
        style={{
          position: "relative",
          zIndex: 1,
          flex: "0 0 88px",
          width: "88px",
          height: "88px",
          borderRadius: "14px",
          overflow: "hidden",
          background: "#292724",
          border: "1px solid rgba(242, 240, 235, 0.16)",
          boxShadow: "0 8px 18px rgba(20, 19, 17, 0.45)",
        }}
      >
        <img
          src={item.image}
          alt={isDuplicate ? "" : item.alt}
          loading="eager"
          draggable={false}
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
              "linear-gradient(180deg, rgba(41, 39, 36, 0.55) 0%, transparent 58%)",
          }}
        />
        <span
          style={{
            position: "absolute",
            top: "6px",
            left: "7px",
            fontSize: "10px",
            fontWeight: 700,
            color: "#F2F0EB",
            textShadow: "0 1px 4px rgba(0, 0, 0, 0.85)",
            letterSpacing: "0.02em",
          }}
        >
          {item.level}
        </span>
      </div>

      <div
        style={{
          position: "relative",
          zIndex: 1,
          flex: 1,
          minWidth: 0,
          paddingRight: "4px",
        }}
      >
        <h3
          style={{
            margin: "0 0 5px",
            fontSize: "16px",
            fontWeight: 700,
            color: "#F2F0EB",
            lineHeight: 1.25,
          }}
        >
          {item.title}
        </h3>
        <p
          style={{
            margin: 0,
            fontSize: "12.5px",
            lineHeight: 1.48,
            color: "#E8E4DC",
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
  );
}

export default function Mulazamah() {
  const sectionRef = useRef(null);
  const row1Ref = useRef(null);
  const row2Ref = useRef(null);
  const modalBoxRef = useRef(null);
  const modalBackdropRef = useRef(null);

  const dragStateRef = useRef({
    activeRow: null,
    startX: 0,
    drag1: 0,
    drag2: 0,
    movedDistance: 0,
    suppressClick: false,
  });

  const [inView, setInView] = useState(false);
  const [typed, setTyped] = useState("");
  const [activeFilter, setActiveFilter] = useState("Semua");
  const [selectedItem, setSelectedItem] = useState(null);

  const filteredItems = useMemo(
    () =>
      activeFilter === "Semua"
        ? items
        : items.filter((item) => item.category === activeFilter),
    [activeFilter]
  );

  const { row1Items, row2Items } = useMemo(() => {
    if (filteredItems.length <= 1) {
      return { row1Items: filteredItems, row2Items: [] };
    }
    const mid = Math.ceil(filteredItems.length / 2);
    return {
      row1Items: filteredItems.slice(0, mid),
      row2Items: filteredItems.slice(mid),
    };
  }, [filteredItems]);

  const shouldLoopRow1 = row1Items.length > 1;
  const shouldLoopRow2 = row2Items.length > 1;

  const shouldIgnoreClick = () => {
    if (dragStateRef.current.suppressClick) {
      dragStateRef.current.suppressClick = false;
      return true;
    }
    return false;
  };

  const handleRowPointerDown = (rowNumber, e) => {
    if (e.button !== undefined && e.button !== 0 && e.pointerType === "mouse") {
      return;
    }
    dragStateRef.current.activeRow = rowNumber;
    dragStateRef.current.startX = e.clientX;
    dragStateRef.current.movedDistance = 0;
    dragStateRef.current.suppressClick = false;
  };

  useEffect(() => {
    const handlePointerMove = (e) => {
      const ds = dragStateRef.current;
      if (!ds.activeRow) return;

      const deltaX = e.clientX - ds.startX;
      ds.startX = e.clientX;
      ds.movedDistance += Math.abs(deltaX);

      if (ds.movedDistance > 6) {
        ds.suppressClick = true;
      }

      if (ds.activeRow === 1) {
        ds.drag1 += deltaX;
      } else if (ds.activeRow === 2) {
        ds.drag2 += deltaX;
      }
    };

    const handlePointerUp = () => {
      dragStateRef.current.activeRow = null;
      window.setTimeout(() => {
        dragStateRef.current.suppressClick = false;
      }, 40);
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("pointerup", handlePointerUp);
    window.addEventListener("pointercancel", handlePointerUp);

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerup", handlePointerUp);
      window.removeEventListener("pointercancel", handlePointerUp);
    };
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".mulazamah-header-anim",
        { y: 20, opacity: 0.92 },
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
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
    dragStateRef.current.drag1 = 0;
    dragStateRef.current.drag2 = 0;
    if (row1Ref.current) gsap.set(row1Ref.current, { x: 0 });
    if (row2Ref.current) gsap.set(row2Ref.current, { x: 0 });
  }, [activeFilter]);

  useEffect(() => {
    const row1 = row1Ref.current;
    const row2 = row2Ref.current;
    const section = sectionRef.current;
    if (!section) return;

    let scrollOffset1 = 0;
    let scrollOffset2 = 0;

    const st1 = ScrollTrigger.create({
      trigger: section,
      start: "top bottom",
      end: "bottom top",
      scrub: 0.8,
      onUpdate: (self) => {
        scrollOffset1 = -self.progress * 140;
      },
    });

    const st2 = ScrollTrigger.create({
      trigger: section,
      start: "top bottom",
      end: "bottom top",
      scrub: 0.8,
      onUpdate: (self) => {
        scrollOffset2 = self.progress * 140;
      },
    });

    let rafId = 0;
    let lastTime = performance.now();
    let autoX1 = 0;
    let autoX2 = 0;

    const tick = (now) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      const ds = dragStateRef.current;

      if (row1) {
        if (shouldLoopRow1) {
          const cycle1 = row1.scrollWidth / 2 || 600;
          autoX1 -= 22 * dt;
          const totalX1 = wrapLoopOffset(
            autoX1 + scrollOffset1 + ds.drag1,
            cycle1
          );
          gsap.set(row1, { x: totalX1 });
        } else {
          const clampedDrag1 = Math.max(-140, Math.min(140, ds.drag1));
          gsap.set(row1, { x: clampedDrag1 });
        }
      }

      if (row2 && row2Items.length > 0) {
        if (shouldLoopRow2) {
          const cycle2 = row2.scrollWidth / 2 || 600;
          autoX2 += 22 * dt;
          const totalX2 = wrapLoopOffset(
            -cycle2 + (autoX2 % cycle2) + scrollOffset2 + ds.drag2,
            cycle2
          );
          gsap.set(row2, { x: totalX2 });
        } else {
          const clampedDrag2 = Math.max(-140, Math.min(140, ds.drag2));
          gsap.set(row2, { x: clampedDrag2 });
        }
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      st1.kill();
      st2.kill();
    };
  }, [filteredItems, row2Items.length, shouldLoopRow1, shouldLoopRow2]);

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

  return (
    <section
      ref={sectionRef}
      className="content-section mulazamah-section portfolio"
      id="mulazamah"
      style={{ minHeight: "440px", opacity: 1 }}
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
              color: "#E8E4DC",
              marginBottom: "18px",
              fontSize: "14.5px",
              minHeight: "22px",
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
              marginBottom: "24px",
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
                    padding: "6px 15px",
                    borderRadius: "999px",
                    border: isActive
                      ? "1px solid #A69B8B"
                      : "1px solid rgba(166, 155, 139, 0.28)",
                    background: isActive
                      ? "#A69B8B"
                      : "rgba(54, 51, 47, 0.85)",
                    color: isActive ? "#292724" : "#E8E4DC",
                    fontSize: "12px",
                    fontWeight: isActive ? 700 : 500,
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
            display: "flex",
            flexDirection: "column",
            gap: "14px",
            overflow: "hidden",
            padding: "4px 0 8px",
          }}
        >
          <div
            onPointerDown={(e) => handleRowPointerDown(1, e)}
            style={{
              overflow: "hidden",
              width: "100%",
              touchAction: "pan-y",
              display: "flex",
              justifyContent: shouldLoopRow1 ? "flex-start" : "center",
            }}
          >
            <div
              ref={row1Ref}
              style={{
                display: "flex",
                gap: "16px",
                width: "max-content",
                willChange: "transform",
              }}
            >
              {row1Items.map((item) => (
                <MulazamahCard
                  key={`r1-${item.id}`}
                  item={item}
                  onSelect={setSelectedItem}
                  shouldIgnoreClick={shouldIgnoreClick}
                />
              ))}
              {shouldLoopRow1 &&
                row1Items.map((item, idx) => (
                  <MulazamahCard
                    key={`r1-dup-${item.id}-${idx}`}
                    item={item}
                    onSelect={setSelectedItem}
                    shouldIgnoreClick={shouldIgnoreClick}
                    isDuplicate
                  />
                ))}
            </div>
          </div>

          {row2Items.length > 0 && (
            <div
              onPointerDown={(e) => handleRowPointerDown(2, e)}
              style={{
                overflow: "hidden",
                width: "100%",
                touchAction: "pan-y",
                display: "flex",
                justifyContent: shouldLoopRow2 ? "flex-start" : "center",
              }}
            >
              <div
                ref={row2Ref}
                style={{
                  display: "flex",
                  gap: "16px",
                  width: "max-content",
                  willChange: "transform",
                }}
              >
                {row2Items.map((item) => (
                  <MulazamahCard
                    key={`r2-${item.id}`}
                    item={item}
                    onSelect={setSelectedItem}
                    shouldIgnoreClick={shouldIgnoreClick}
                  />
                ))}
                {shouldLoopRow2 &&
                  row2Items.map((item, idx) => (
                    <MulazamahCard
                      key={`r2-dup-${item.id}-${idx}`}
                      item={item}
                      onSelect={setSelectedItem}
                      shouldIgnoreClick={shouldIgnoreClick}
                      isDuplicate
                    />
                  ))}
              </div>
            </div>
          )}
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
            background: "rgba(41, 39, 36, 0.88)",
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
              background: "linear-gradient(165deg, #35322e 0%, #292724 100%)",
              border: "1px solid rgba(166, 155, 139, 0.35)",
              borderRadius: "22px",
              padding: "26px",
              maxWidth: "560px",
              width: "100%",
              textAlign: "left",
              boxShadow: "0 28px 65px rgba(0, 0, 0, 0.6)",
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
                background: "rgba(166, 155, 139, 0.16)",
                border: "1px solid rgba(166, 155, 139, 0.35)",
                color: "#F2F0EB",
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
                  border: "1px solid rgba(166, 155, 139, 0.45)",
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
                    color: "#A69B8B",
                    textTransform: "uppercase",
                    letterSpacing: "0.06em",
                  }}
                >
                  <Sparkles size={13} />
                  {selectedItem.level}
                </span>
                <h2
                  style={{
                    color: "#F2F0EB",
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
                color: "#E8E4DC",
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
                background: "rgba(41, 39, 36, 0.65)",
                border: "1px solid rgba(166, 155, 139, 0.22)",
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
                  color: "#A69B8B",
                  marginBottom: "8px",
                }}
              >
                <BookOpen size={14} color="#A69B8B" />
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
                      color: "#F2F0EB",
                    }}
                  >
                    <CheckCircle2
                      size={15}
                      style={{ color: "#A69B8B", flexShrink: 0 }}
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <p
              className="modal-stagger"
              style={{
                color: "#A69B8B",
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
              {selectedItem.links.map((link) => {
                const IconComp =
                  link.type === "folder"
                    ? FolderOpen
                    : link.type === "doc"
                    ? FileText
                    : ExternalLink;

                return (
                  <a
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "12px",
                      padding: "12px 14px",
                      borderRadius: "14px",
                      textDecoration: "none",
                      background: "rgba(41, 39, 36, 0.85)",
                      border: "1px solid rgba(166, 155, 139, 0.28)",
                      color: "#F2F0EB",
                      transition: "all 0.25s ease",
                    }}
                  >
                    <span
                      style={{
                        width: "38px",
                        height: "38px",
                        borderRadius: "10px",
                        background: "rgba(166, 155, 139, 0.16)",
                        border: "1px solid rgba(166, 155, 139, 0.3)",
                        color: "#E8E4DC",
                        display: "inline-flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flexShrink: 0,
                      }}
                    >
                      <IconComp size={18} />
                    </span>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div
                        style={{
                          fontSize: "13.5px",
                          fontWeight: 600,
                          color: "#F2F0EB",
                        }}
                      >
                        {link.label}
                      </div>
                      <div
                        style={{
                          fontSize: "11.5px",
                          color: "#A69B8B",
                          marginTop: "2px",
                        }}
                      >
                        {link.meta}
                      </div>
                    </div>
                    <ArrowUpRight
                      size={16}
                      style={{ color: "#A69B8B", flexShrink: 0 }}
                    />
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}