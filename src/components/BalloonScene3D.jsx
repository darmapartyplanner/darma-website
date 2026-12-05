import { useEffect, useRef } from "react";
import * as THREE from "three";

/**
 * Three.js Ambient Celebration Scene — Darma Party Planner
 * Renders floating satin/pearl pastel balloons with delicate curved gold ribbons
 * and warm bokeh particles, with pointer parallax, viewport pausing, and WCAG pause support.
 */
export default function BalloonScene3D({ paused = false }) {
  const containerRef = useRef(null);
  const pausedRef = useRef(paused);

  useEffect(() => {
    pausedRef.current = paused;
  }, [paused]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return undefined;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: false,
        powerPreference: "low-power",
      });
    } catch {
      return undefined;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 50);
    camera.position.set(0, 0, 9.5);

    const hemiLight = new THREE.HemisphereLight(0xf8faf8, 0xd1e2dc, 1.55);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.6);
    keyLight.position.set(4.5, 6, 6);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xd1f8ff, 1.05);
    rimLight.position.set(-5, -2, 4);
    scene.add(rimLight);

    const sphereGeo = new THREE.SphereGeometry(1, 36, 36);
    sphereGeo.scale(1, 1.13, 1);
    const knotGeo = new THREE.ConeGeometry(0.11, 0.15, 14);

    // Delicate curved ribbon beneath each balloon
    const ribbonCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, -1.18, 0),
      new THREE.Vector3(0.08, -1.65, 0.05),
      new THREE.Vector3(-0.07, -2.15, -0.04),
      new THREE.Vector3(0.05, -2.65, 0.03),
    ]);
    const ribbonGeo = new THREE.TubeGeometry(ribbonCurve, 20, 0.014, 6, false);
    const ribbonMat = new THREE.MeshStandardMaterial({
      color: 0xd5b47a,
      roughness: 0.35,
      metalness: 0.45,
      transparent: true,
      opacity: 0.55,
    });

    const balloonSpecs = [
      { color: 0xc7eae4, pos: [-3.85, 1.85, -1.2], scale: 0.72, speed: 0.75, phase: 0.2, rough: 0.25, metal: 0.06 },
      { color: 0xfaf5eb, pos: [3.95, 2.1, -1.6], scale: 0.82, speed: 0.62, phase: 1.4, rough: 0.2, metal: 0.12 },
      { color: 0xd1f8ff, pos: [4.35, -1.35, -0.9], scale: 0.64, speed: 0.84, phase: 2.5, rough: 0.28, metal: 0.05 },
      { color: 0xf4e3be, pos: [-4.25, -1.55, -1.8], scale: 0.68, speed: 0.68, phase: 3.7, rough: 0.22, metal: 0.18 },
      { color: 0x8ac4bb, pos: [1.55, 2.55, -2.4], scale: 0.54, speed: 0.9, phase: 4.4, rough: 0.25, metal: 0.14 },
      { color: 0xe2f4f6, pos: [-1.4, -2.25, -2.2], scale: 0.5, speed: 0.78, phase: 5.1, rough: 0.24, metal: 0.08 },
      { color: 0xfff9ee, pos: [0.35, 1.95, -3.1], scale: 0.45, speed: 0.7, phase: 2.0, rough: 0.2, metal: 0.1 },
    ];

    const clusterGroup = new THREE.Group();
    scene.add(clusterGroup);

    const materials = [ribbonMat];
    const balloons = balloonSpecs.map((spec) => {
      const mat = new THREE.MeshPhysicalMaterial({
        color: spec.color,
        roughness: spec.rough,
        metalness: spec.metal,
        clearcoat: 0.72,
        clearcoatRoughness: 0.18,
      });
      materials.push(mat);

      const group = new THREE.Group();
      const body = new THREE.Mesh(sphereGeo, mat);
      const knot = new THREE.Mesh(knotGeo, mat);
      knot.position.y = -1.14;
      const ribbon = new THREE.Mesh(ribbonGeo, ribbonMat);

      group.add(body);
      group.add(knot);
      group.add(ribbon);

      group.position.set(spec.pos[0], spec.pos[1], spec.pos[2]);
      group.scale.setScalar(spec.scale);
      clusterGroup.add(group);

      return { group, basePos: [...spec.pos], speed: spec.speed, phase: spec.phase };
    });

    const spriteCanvas = document.createElement("canvas");
    spriteCanvas.width = 64;
    spriteCanvas.height = 64;
    const ctx = spriteCanvas.getContext("2d");
    if (ctx) {
      const grad = ctx.createRadialGradient(32, 32, 2, 32, 32, 30);
      grad.addColorStop(0, "rgba(255, 232, 200, 0.95)");
      grad.addColorStop(0.45, "rgba(232, 180, 198, 0.45)");
      grad.addColorStop(1, "rgba(255, 255, 255, 0)");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 64, 64);
    }
    const particleTex = new THREE.CanvasTexture(spriteCanvas);

    const particleCount = 42;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i += 1) {
      positions[i * 3] = (Math.random() - 0.5) * 11.5;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 6.5;
      positions[i * 3 + 2] = -0.8 - Math.random() * 3.5;
    }

    const particlesGeo = new THREE.BufferGeometry();
    particlesGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    const particlesMat = new THREE.PointsMaterial({
      size: 0.22,
      map: particleTex,
      transparent: true,
      opacity: 0.72,
      depthWrite: false,
    });
    const particles = new THREE.Points(particlesGeo, particlesMat);
    scene.add(particles);

    const updateSize = () => {
      if (!container) return;
      const width = container.clientWidth || 1;
      const height = container.clientHeight || 1;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height, false);
      renderer.render(scene, camera);
    };
    updateSize();

    const resizeObserver = new ResizeObserver(updateSize);
    resizeObserver.observe(container);

    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };
    const handlePointerMove = (e) => {
      const rect = container.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      pointer.targetX = ((e.clientX - rect.left) / rect.width - 0.5) * 0.55;
      pointer.targetY = -((e.clientY - rect.top) / rect.height - 0.5) * 0.4;
    };
    window.addEventListener("pointermove", handlePointerMove, { passive: true });

    const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let inView = true;
    const intersectionObserver = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
      },
      { threshold: 0.05 }
    );
    intersectionObserver.observe(container);

    let rafId = 0;
    let lastFrameTime = 0;
    const clock = new THREE.Clock();

    const animate = (now) => {
      rafId = window.requestAnimationFrame(animate);
      if (!inView || pausedRef.current || reducedMotionQuery.matches) {
        return;
      }
      if (now - lastFrameTime < 33) {
        return;
      }
      lastFrameTime = now;

      const t = clock.getElapsedTime();
      pointer.x += (pointer.targetX - pointer.x) * 0.05;
      pointer.y += (pointer.targetY - pointer.y) * 0.05;

      clusterGroup.rotation.y = pointer.x * 0.45;
      clusterGroup.rotation.x = pointer.y * 0.35;

      for (const item of balloons) {
        item.group.position.y =
          item.basePos[1] + Math.sin(t * item.speed + item.phase) * 0.22;
        item.group.position.x =
          item.basePos[0] + Math.cos(t * item.speed * 0.7 + item.phase) * 0.1;
        item.group.rotation.z = Math.sin(t * item.speed * 0.8 + item.phase) * 0.07;
      }

      particles.rotation.y = t * 0.03;
      particles.position.y = Math.sin(t * 0.4) * 0.14;

      renderer.render(scene, camera);
    };

    renderer.render(scene, camera);
    rafId = window.requestAnimationFrame(animate);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", handlePointerMove);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      sphereGeo.dispose();
      knotGeo.dispose();
      ribbonGeo.dispose();
      particlesGeo.dispose();
      particlesMat.dispose();
      particleTex.dispose();
      for (const m of materials) m.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={containerRef} className="hero-3d-canvas" aria-hidden="true" />;
}
