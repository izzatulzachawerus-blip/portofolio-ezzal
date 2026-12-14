import React, { useRef } from "react";
import { Code2, Database, Layout, Braces } from "lucide-react";
import {
  motion,
  useInView,
  useMotionValue,
  useSpring,
  useTransform,
} from "motion/react";

const skills = [
  { name: "HTML", category: "Frontend", icon: Code2 },
  { name: "CSS", category: "Frontend", icon: Layout },
  { name: "Django", category: "Backend", icon: Braces },
  { name: "Python", category: "Backend", icon: Braces },
  { name: "JavaScript", category: "Frontend", icon: Code2 },
  { name: "PostgreSQL", category: "Database", icon: Database },
  { name: "Responsive Design", category: "Frontend", icon: Layout },
];

function SkillCard3D({ name, category, Icon, index, isInView }) {
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);

  const smoothX = useSpring(rawX, { stiffness: 220, damping: 20, mass: 0.6 });
  const smoothY = useSpring(rawY, { stiffness: 220, damping: 20, mass: 0.6 });

  // Kemiringan 3D saat kursor berada di atas kartu
  const rotateY = useTransform(smoothX, [-1, 1], [-12, 12]);
  const rotateX = useTransform(smoothY, [-1, 1], [12, -12]);
  const shiftX = useTransform(smoothX, [-1, 1], [-6, 6]);
  const shiftY = useTransform(smoothY, [-1, 1], [-6, 6]);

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
      className="skill-card"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      initial={false}
      animate={{
        opacity: isInView ? 1 : 0.94,
        y: isInView ? 0 : 14,
      }}
      whileHover={{
        scale: 1.03,
        z: 24,
      }}
      transition={{
        opacity: {
          duration: 0.5,
          delay: Math.min(index * 0.06, 0.36),
          ease: [0.22, 1, 0.36, 1],
        },
        y: {
          duration: 0.5,
          delay: Math.min(index * 0.06, 0.36),
          ease: [0.22, 1, 0.36, 1],
        },
        scale: { type: "spring", stiffness: 280, damping: 22 },
      }}
      style={{
        "--delay": `${index * 60}ms`,
        perspective: 900,
        transformStyle: "preserve-3d",
        rotateX,
        rotateY,
        x: shiftX,
      }}
    >
      <motion.span
        className="skill-icon"
        style={{
          x: shiftX,
          y: shiftY,
          transform: "translateZ(18px)",
        }}
      >
        <Icon size={21} />
      </motion.span>

      <motion.div style={{ transform: "translateZ(12px)" }}>
        <h3>{name}</h3>
        <p>{category}</p>
      </motion.div>

      <motion.span
        className="skill-arrow"
        style={{ transform: "translateZ(20px)" }}
      >
        ↗
      </motion.span>
    </motion.article>
  );
}

export default function Skills() {
  const sectionRef = useRef(null);
  // amount: "some" agar tidak mudah ke-skip saat scroll cepat atau pakai Lenis
  const isInView = useInView(sectionRef, { once: true, amount: "some" });

  return (
    <motion.section
      ref={sectionRef}
      className="content-section skills-section"
      id="skills"
      initial={false}
      animate={{
        opacity: isInView ? 1 : 0.95,
        y: isInView ? 0 : 12,
      }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      style={{ minHeight: "360px" }}
    >
      <div className="section-shell">
        <div className="center-heading">
          <span className="eyebrow">TOOLS & TECHNOLOGIES</span>
          <h2>
            My <span>Skills</span>
          </h2>
          <div className="accent-line" />
          <p>Technologies and areas I have explored in my learning journey.</p>
        </div>

        <div
          className="skills-grid"
          style={{ perspective: "1100px", transformStyle: "preserve-3d" }}
        >
          {skills.map((skill, index) => (
            <SkillCard3D
              key={skill.name}
              name={skill.name}
              category={skill.category}
              Icon={skill.icon}
              index={index}
              isInView={isInView}
            />
          ))}
        </div>
      </div>
    </motion.section>
  );
}