import React, { useEffect, useMemo, useRef, useState } from "react";
import { Code2, Database, Layout, Braces } from "lucide-react";
import {
  motion,
  useAnimationFrame,
  useInView,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react";
import "./Skills.css";

const BASE_SKILLS = [
  { name: "HTML", category: "Frontend", icon: Code2, level: "95%", trend: "up" },
  { name: "CSS", category: "Frontend", icon: Layout, level: "92%", trend: "up" },
  { name: "Django", category: "Backend", icon: Braces, level: "86%", trend: "up" },
  { name: "Python", category: "Backend", icon: Braces, level: "88%", trend: "up" },
  {
    name: "JavaScript",
    category: "Frontend",
    icon: Code2,
    level: "90%",
    trend: "up",
  },
  {
    name: "PostgreSQL",
    category: "Database",
    icon: Database,
    level: "82%",
    trend: "down",
  },
  {
    name: "Responsive Design",
    category: "Frontend",
    icon: Layout,
    level: "91%",
    trend: "up",
  },
];

const MARQUEE_CHIPS = [
  "HTML",
  "CSS",
  "Python",
  "Django",
  "JavaScript",
  "PostgreSQL",
  "Responsive Design",
];

function createSeededRandom(seed) {
  let state = seed % 2147483647;
  if (state <= 0) state += 2147483646;
  return () => {
    state = (state * 16807) % 2147483647;
    return (state - 1) / 2147483646;
  };
}

function buildSparklineData(seed, trend) {
  const rand = createSeededRandom(seed * 997 + 13);
  const pointsCount = 8;
  const width = 124;
  const height = 26;
  const padY = 4;

  const values = [];
  let current = trend === "up" ? 0.28 + rand() * 0.2 : 0.65 + rand() * 0.2;

  for (let i = 0; i < pointsCount; i += 1) {
    const drift =
      trend === "up"
        ? (rand() - 0.36) * 0.24 + (i / pointsCount) * 0.14
        : (rand() - 0.62) * 0.24 - (i / pointsCount) * 0.1;
    current = Math.max(0.12, Math.min(0.92, current + drift));
    values.push(current);
  }

  const coords = values.map((val, idx) => {
    const x = (idx / (pointsCount - 1)) * width;
    const y = height - padY - val * (height - padY * 2);
    return [Number(x.toFixed(1)), Number(y.toFixed(1))];
  });

  const linePath = coords
    .map(([x, y], idx) => `${idx === 0 ? "M" : "L"} ${x} ${y}`)
    .join(" ");

  const areaPath = `${linePath} L ${width} ${height} L 0 ${height} Z`;

  return { linePath, areaPath, width, height };
}

function SparklineChart({ seed, trend }) {
  const { linePath, areaPath, width, height } = useMemo(
    () => buildSparklineData(seed, trend),
    [seed, trend]
  );

  const isUp = trend === "up";
  const strokeColor = isUp ? "#22c55e" : "#ef4444";
  const gradId = `spark-grad-${seed}-${trend}`;
  const glowId = `spark-glow-${seed}-${trend}`;

  return (
    <svg
      className="skill-sparkline"
      viewBox={`0 0 ${width} ${height}`}
      width={width}
      height={height}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={strokeColor} stopOpacity="0.34" />
          <stop offset="100%" stopColor={strokeColor} stopOpacity="0.0" />
        </linearGradient>
        <filter id={glowId} x="-25%" y="-25%" width="150%" height="150%">
          <feDropShadow
            dx="0"
            dy="0"
            stdDeviation="2.2"
            floodColor={strokeColor}
            floodOpacity="0.7"
          />
        </filter>
      </defs>
      <path d={areaPath} fill={`url(#${gradId})`} />
      <path
        d={linePath}
        fill="none"
        stroke={strokeColor}
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        filter={`url(#${glowId})`}
      />
    </svg>
  );
}

function OrbitCardItem({
  slot,
  radius,
  rotationDeg,
  layer,
  isInView,
  prefersReducedMotion,
}) {
  const { index, total, skill, yOffset } = slot;
  const Icon = skill.icon;

  const rawAngle = (index * (360 / total) + rotationDeg) % 360;
  const angleDeg = rawAngle < 0 ? rawAngle + 360 : rawAngle;
  const angleRad = (angleDeg * Math.PI) / 180;
  const isBackSide = Math.cos(angleRad) < 0;

  if (layer === "back" && !isBackSide) return null;
  if (layer === "front" && isBackSide) return null;

  const baseAngleDeg = index * (360 / total);
  const depthScale = isBackSide ? 0.9 : 1;
  const depthOpacity = isBackSide ? 0.25 : 1;

  return (
    <motion.div
      className={`orbit-card-slot ${isBackSide ? "is-back" : "is-front"}`}
      initial={
        prefersReducedMotion
          ? false
          : {
              opacity: 0,
              transform: `rotateY(${baseAngleDeg}deg) translateZ(${
                radius + 200
              }px) translateY(${yOffset}px) scale(${depthScale})`,
            }
      }
      animate={
        isInView
          ? {
              opacity: depthOpacity,
              transform: `rotateY(${baseAngleDeg}deg) translateZ(${radius}px) translateY(${yOffset}px) scale(${depthScale})`,
            }
          : undefined
      }
      transition={{
        opacity: { duration: 0.25 },
        transform: {
          duration: 0.65,
          delay: prefersReducedMotion ? 0 : index * 0.05,
          ease: [0.22, 1, 0.36, 1],
        },
      }}
      style={{
        willChange: "transform, opacity",
      }}
    >
      <article className="skill-glass-card">
        <div className="skill-card-top">
          <span className="skill-card-icon">
            <Icon size={14} />
          </span>
          <span className="skill-card-level">{skill.level}</span>
        </div>

        <div className="skill-card-meta">
          <h3 className="skill-card-name">{skill.name}</h3>
          <p className="skill-card-cat">{skill.category}</p>
        </div>

        <SparklineChart seed={index + 1} trend={skill.trend} />
      </article>
    </motion.div>
  );
}

export default function Skills() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: "some" });
  const prefersReducedMotion = useReducedMotion();

  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== "undefined" ? window.innerWidth < 820 : false
  );
  const [rotationDeg, setRotationDeg] = useState(0);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 820);
    };
    window.addEventListener("resize", handleResize, { passive: true });
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const orbitSlots = useMemo(() => {
    const count = 14;
    return Array.from({ length: count }, (_, i) => {
      const rand = createSeededRandom(i * 137 + 71);
      const yOffset = Math.round((rand() * 2 - 1) * 42);
      const skill = BASE_SKILLS[i % BASE_SKILLS.length];
      return {
        index: i,
        total: count,
        skill,
        yOffset,
      };
    });
  }, []);

  const radius = isMobile ? 170 : 300;

  const ringRotation = useMotionValue(0);

  useAnimationFrame((_, delta) => {
    if (prefersReducedMotion) return;
    const degPerMs = 360 / 40000;
    const next = (ringRotation.get() + delta * degPerMs) % 360;
    ringRotation.set(next);
    setRotationDeg(next);
  });

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);

  const springX = useSpring(pointerX, { stiffness: 120, damping: 20 });
  const springY = useSpring(pointerY, { stiffness: 120, damping: 20 });

  const ringTiltX = useTransform(springY, [-1, 1], [10, -10]);
  const ringTiltY = useTransform(springX, [-1, 1], [-10, 10]);

  const photoShiftX = useTransform(springX, [-1, 1], [-12, 12]);
  const photoShiftY = useTransform(springY, [-1, 1], [-12, 12]);

  const handlePointerMove = (e) => {
    if (isMobile || prefersReducedMotion) return;
    const rect = sectionRef.current?.getBoundingClientRect();
    if (!rect || !rect.width || !rect.height) return;
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    pointerX.set(Math.max(-1, Math.min(1, nx)));
    pointerY.set(Math.max(-1, Math.min(1, ny)));
  };

  const handlePointerLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  const effectiveRingTiltX = isMobile ? 0 : ringTiltX;
  const effectiveRingTiltY = isMobile ? 0 : ringTiltY;
  const effectivePhotoX = isMobile ? 0 : photoShiftX;
  const effectivePhotoY = isMobile ? 0 : photoShiftY;

  return (
    <section
      ref={sectionRef}
      className="content-section skills-section autopilot-skills-section"
      id="skills"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      <div className="autopilot-vignette" aria-hidden="true" />
      <svg className="autopilot-noise-svg" aria-hidden="true">
        <filter id="autopilot-noise-filter">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.8"
            numOctaves="3"
            stitchTiles="stitch"
          />
        </filter>
        <rect
          width="100%"
          height="100%"
          filter="url(#autopilot-noise-filter)"
        />
      </svg>

      <div className="autopilot-top-left">
        <div className="skill-marquee-mask" aria-label="Daftar skill">
          <div className="skill-marquee-track">
            {[...MARQUEE_CHIPS, ...MARQUEE_CHIPS].map((chip, idx) => (
              <span
                key={`${chip}-${idx}`}
                className="skill-chip"
                aria-hidden={idx >= MARQUEE_CHIPS.length || undefined}
              >
                {chip}
              </span>
            ))}
          </div>
        </div>

        <h2 className="autopilot-heading">
          <span>Core Stack &</span>
          <span>Engineering</span>
        </h2>
        <p className="autopilot-subtitle">
          Orbiting skill telemetry across frontend, backend, and database.
        </p>
      </div>

      <div className="autopilot-stage-wrapper">
        <motion.div
          className="autopilot-orbit-ring orbit-layer-back"
          style={{
            rotateX: effectiveRingTiltX,
            rotateY: effectiveRingTiltY,
            willChange: "transform",
          }}
        >
          <div
            className="orbit-spin-axis"
            style={{ transform: `rotateY(${rotationDeg}deg)` }}
          >
            {orbitSlots.map((slot) => (
              <OrbitCardItem
                key={`back-${slot.index}`}
                slot={slot}
                radius={radius}
                rotationDeg={rotationDeg}
                layer="back"
                isInView={isInView}
                prefersReducedMotion={prefersReducedMotion}
              />
            ))}
          </div>
        </motion.div>

        <motion.div
          className="autopilot-portrait-wrap"
          initial={prefersReducedMotion ? false : { opacity: 0, scale: 1.05 }}
          animate={
            isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 1.05 }
          }
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          style={{
            x: effectivePhotoX,
            y: effectivePhotoY,
            willChange: "transform, opacity",
          }}
        >
          <img
            src="/skills.jpg"
            alt="Izzatul Haq Zachawerus"
            className="autopilot-portrait-img"
            draggable={false}
          />
        </motion.div>

        <motion.div
          className="autopilot-orbit-ring orbit-layer-front"
          style={{
            rotateX: effectiveRingTiltX,
            rotateY: effectiveRingTiltY,
            willChange: "transform",
          }}
        >
          <div
            className="orbit-spin-axis"
            style={{ transform: `rotateY(${rotationDeg}deg)` }}
          >
            {orbitSlots.map((slot) => (
              <OrbitCardItem
                key={`front-${slot.index}`}
                slot={slot}
                radius={radius}
                rotationDeg={rotationDeg}
                layer="front"
                isInView={isInView}
                prefersReducedMotion={prefersReducedMotion}
              />
            ))}
          </div>
        </motion.div>
      </div>

      <motion.div
        className="autopilot-bottom-left"
        initial={prefersReducedMotion ? false : { opacity: 0, y: 72, x: -48 }}
        whileInView={
          prefersReducedMotion ? undefined : { opacity: 1, y: 0, x: 0 }
        }
        viewport={{ once: false, amount: 0.25 }}
        transition={{
          duration: 0.75,
          ease: [0.22, 1, 0.36, 1],
        }}
        style={{ willChange: "transform, opacity" }}
      >
        <div className="autopilot-giant-text" aria-hidden="true">
          SKILLS
        </div>
      </motion.div>
    </section>
  );
}