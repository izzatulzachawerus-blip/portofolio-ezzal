import React, { useEffect, useRef } from "react";
import * as THREE from "three";

export default function HeroConstellation3D() {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const scene = new THREE.Scene();

    const width = container.clientWidth || 540;
    const height = container.clientHeight || 540;

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(0, 0, 5.4);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const group = new THREE.Group();
    scene.add(group);

    const boxSize = 4.1;
    const boxGeo = new THREE.BoxGeometry(boxSize, boxSize, boxSize);
    const edgesGeo = new THREE.EdgesGeometry(boxGeo);
    const edgesMat = new THREE.LineBasicMaterial({
      color: 0x60a5fa,
      transparent: true,
      opacity: 0.28,
    });
    const wireframeBox = new THREE.LineSegments(edgesGeo, edgesMat);
    group.add(wireframeBox);

    const nodeCount = 105;
    const half = boxSize * 0.45;
    const positions = new Float32Array(nodeCount * 3);
    const velocities = [];

    for (let i = 0; i < nodeCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * half * 2;
      positions[i * 3 + 1] = (Math.random() - 0.5) * half * 2;
      positions[i * 3 + 2] = (Math.random() - 0.5) * half * 2;

      velocities.push({
        x: (Math.random() - 0.5) * 0.005,
        y: (Math.random() - 0.5) * 0.005,
        z: (Math.random() - 0.5) * 0.005,
      });
    }

    const pointsGeo = new THREE.BufferGeometry();
    pointsGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));

    const pointsMat = new THREE.PointsMaterial({
      color: 0xe2e8f0,
      size: 0.075,
      transparent: true,
      opacity: 0.92,
    });

    const pointsMesh = new THREE.Points(pointsGeo, pointsMat);
    group.add(pointsMesh);

    const maxSegments = (nodeCount * (nodeCount - 1)) / 2;
    const linePositions = new Float32Array(maxSegments * 6);
    const linesGeo = new THREE.BufferGeometry();
    linesGeo.setAttribute(
      "position",
      new THREE.BufferAttribute(linePositions, 3)
    );

    const linesMat = new THREE.LineBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.25,
    });

    const linesMesh = new THREE.LineSegments(linesGeo, linesMat);
    group.add(linesMesh);

    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };

    const getScrollY = () =>
      window.scrollY || window.pageYOffset || document.documentElement.scrollTop || 0;

    const scrollState = {
      currentY: getScrollY(),
      targetY: getScrollY(),
      followY: getScrollY() * 0.85,
    };

    const handlePointerMove = (e) => {
      const rect = container.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
      pointer.targetX = nx * 0.35;
      pointer.targetY = ny * 0.35;
    };

    const handlePointerLeave = () => {
      pointer.targetX = 0;
      pointer.targetY = 0;
    };

    const handleScroll = () => {
      scrollState.targetY = getScrollY();
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    container.addEventListener("pointerleave", handlePointerLeave);
    window.addEventListener("scroll", handleScroll, { passive: true });

    const lenis = window.lenis;
    if (lenis && typeof lenis.on === "function") {
      lenis.on("scroll", handleScroll);
    }

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 540;
      const h = container.clientHeight || 540;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener("resize", handleResize);

    const maxDistance = 1.25;
    const maxDistSq = maxDistance * maxDistance;
    let rafId = null;

    const animate = () => {
      rafId = window.requestAnimationFrame(animate);

      const posAttr = pointsGeo.getAttribute("position");
      const arr = posAttr.array;

      for (let i = 0; i < nodeCount; i++) {
        const idx = i * 3;
        arr[idx] += velocities[i].x;
        arr[idx + 1] += velocities[i].y;
        arr[idx + 2] += velocities[i].z;

        if (arr[idx] > half || arr[idx] < -half) velocities[i].x *= -1;
        if (arr[idx + 1] > half || arr[idx + 1] < -half) velocities[i].y *= -1;
        if (arr[idx + 2] > half || arr[idx + 2] < -half) velocities[i].z *= -1;
      }
      posAttr.needsUpdate = true;

      let lineVertexIndex = 0;
      for (let i = 0; i < nodeCount; i++) {
        const ax = arr[i * 3];
        const ay = arr[i * 3 + 1];
        const az = arr[i * 3 + 2];

        for (let j = i + 1; j < nodeCount; j++) {
          const bx = arr[j * 3];
          const by = arr[j * 3 + 1];
          const bz = arr[j * 3 + 2];

          const dx = ax - bx;
          const dy = ay - by;
          const dz = az - bz;
          const distSq = dx * dx + dy * dy + dz * dz;

          if (distSq < maxDistSq) {
            linePositions[lineVertexIndex++] = ax;
            linePositions[lineVertexIndex++] = ay;
            linePositions[lineVertexIndex++] = az;

            linePositions[lineVertexIndex++] = bx;
            linePositions[lineVertexIndex++] = by;
            linePositions[lineVertexIndex++] = bz;
          }
        }
      }

      linesGeo.setDrawRange(0, lineVertexIndex / 3);
      linesGeo.getAttribute("position").needsUpdate = true;

      pointer.x += (pointer.targetX - pointer.x) * 0.06;
      pointer.y += (pointer.targetY - pointer.y) * 0.06;

      const prevY = scrollState.currentY;
      scrollState.currentY += (scrollState.targetY - scrollState.currentY) * 0.14;
      const scrollDelta = scrollState.currentY - prevY;

      // Ikuti arah scroll: scroll ke bawah -> turun ke bawah, scroll ke atas -> naik ke atas
      const desiredY = scrollState.currentY * 0.85;
      scrollState.followY += (desiredY - scrollState.followY) * 0.14;

      container.style.position = "relative";
      container.style.zIndex = "20";
      container.style.pointerEvents = "none";
      container.style.transform = `translate3d(-24px, ${scrollState.followY.toFixed(
        1
      )}px, 0)`;

      group.rotation.y += 0.0032 + scrollDelta * 0.004;
      group.rotation.x += 0.0014 + scrollDelta * 0.002;
      group.rotation.x += pointer.y * 0.015;
      group.rotation.y += pointer.x * 0.015;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", handlePointerMove);
      container.removeEventListener("pointerleave", handlePointerLeave);
      window.removeEventListener("scroll", handleScroll);
      if (lenis && typeof lenis.off === "function") {
        lenis.off("scroll", handleScroll);
      }
      window.removeEventListener("resize", handleResize);
      renderer.dispose();
      boxGeo.dispose();
      edgesGeo.dispose();
      edgesMat.dispose();
      pointsGeo.dispose();
      pointsMat.dispose();
      linesGeo.dispose();
      linesMat.dispose();
      if (renderer.domElement && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="hero-3d-canvas"
      aria-hidden="true"
    />
  );
}