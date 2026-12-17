"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

export default function ThreeHeroScene() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!mountRef.current) return;
    const container = mountRef.current;

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    const scene = new THREE.Scene();
    scene.fog = new THREE.Fog("#030306", 5, 18);

    const camera = new THREE.PerspectiveCamera(58, width / height, 0.1, 100);
    camera.position.set(0, 0.2, 8.5);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: "high-performance" });
    } catch {
      return; // WebGL unavailable fallback
    }

    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // 1. Particle Cloud
    const particleCount = 1200;
    const particlePositions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const radius = 4 + Math.random() * 8;
      const angle = Math.random() * Math.PI * 2;
      const y = (Math.random() - 0.45) * 7;
      particlePositions[i * 3] = Math.cos(angle) * radius;
      particlePositions[i * 3 + 1] = y;
      particlePositions[i * 3 + 2] = Math.sin(angle) * radius;
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute("position", new THREE.BufferAttribute(particlePositions, 3));
    const particleMat = new THREE.PointsMaterial({
      color: 0x4de8ff,
      size: 0.028,
      transparent: true,
      opacity: 0.75,
      blending: THREE.AdditiveBlending,
    });
    const points = new THREE.Points(particleGeo, particleMat);
    scene.add(points);

    // 2. Skyline Wireframe
    const skylineSegments = [];
    for (let x = -9; x <= 9; x += 0.45) {
      const h = 0.4 + Math.random() * 2.8;
      skylineSegments.push(x, -2.8, -3.5, x, -2.8 + h, -3.5);
    }
    const skylineGeo = new THREE.BufferGeometry();
    skylineGeo.setAttribute("position", new THREE.BufferAttribute(new Float32Array(skylineSegments), 3));
    const skylineMat = new THREE.LineBasicMaterial({
      color: 0x8f5cff,
      transparent: true,
      opacity: 0.6,
    });
    const skyline = new THREE.LineSegments(skylineGeo, skylineMat);
    scene.add(skyline);

    // 3. Central Wireframe Geometry
    const icoGeo = new THREE.IcosahedronGeometry(1.6, 1);
    const icoMat = new THREE.MeshBasicMaterial({
      color: 0x9333ea,
      wireframe: true,
      transparent: true,
      opacity: 0.16,
    });
    const ico = new THREE.Mesh(icoGeo, icoMat);
    ico.position.set(0, 0, -1);
    scene.add(ico);

    let mouseX = 0;
    let mouseY = 0;
    const onMouseMove = (e: MouseEvent) => {
      mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
      mouseY = -(e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("mousemove", onMouseMove);

    let animId: number;
    let clock = new THREE.Clock();

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      points.rotation.y = t * 0.04 + mouseX * 0.08;
      points.rotation.x = mouseY * 0.04;

      ico.rotation.x = t * 0.15;
      ico.rotation.y = t * 0.12;

      camera.position.x += (mouseX * 0.4 - camera.position.x) * 0.04;
      camera.position.y += (mouseY * 0.25 + 0.2 - camera.position.y) * 0.04;

      renderer.render(scene, camera);
    };
    animate();

    const onResize = () => {
      const newW = container.clientWidth || window.innerWidth;
      const newH = container.clientHeight || window.innerHeight;
      camera.aspect = newW / newH;
      camera.updateProjectionMatrix();
      renderer.setSize(newW, newH);
    };
    window.addEventListener("resize", onResize);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("resize", onResize);
      renderer.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={mountRef} className="absolute inset-0 pointer-events-none z-0" aria-hidden="true" />;
}

