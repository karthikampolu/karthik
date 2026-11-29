"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

/**
 * WebGL hero: a breathing particle sphere around a wireframe core, with
 * orbit rings. Follows the pointer, tilts with scroll, pauses off-screen.
 */
export default function HeroScene({ className = "" }: { className?: string }) {
  const mount = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = mount.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const small = window.innerWidth < 768;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
    } catch {
      return; // No WebGL: the CSS background still looks fine.
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, small ? 1.5 : 1.75));
    renderer.setClearColor(0x000000, 0);
    el.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
    camera.position.set(0, 0, 6.2);

    const group = new THREE.Group();
    scene.add(group);

    // ---- Particle sphere (Fibonacci distribution) with a vertex-shader wave.
    const count = small ? 2600 : 5200;
    const positions = new Float32Array(count * 3);
    const seeds = new Float32Array(count);
    const golden = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < count; i++) {
      const y = 1 - (i / (count - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const t = golden * i;
      positions[i * 3] = Math.cos(t) * r * 2;
      positions[i * 3 + 1] = y * 2;
      positions[i * 3 + 2] = Math.sin(t) * r * 2;
      seeds[i] = Math.random();
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    pGeo.setAttribute("seed", new THREE.BufferAttribute(seeds, 1));
    const pMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uTime: { value: 0 },
        uPixel: { value: renderer.getPixelRatio() },
        uA: { value: new THREE.Color("#a594ff") },
        uB: { value: new THREE.Color("#38e1ff") },
        uC: { value: new THREE.Color("#ff7ac6") },
      },
      vertexShader: /* glsl */ `
        attribute float seed;
        uniform float uTime;
        uniform float uPixel;
        varying float vMix;
        varying float vAlpha;
        void main() {
          vec3 p = position;
          float w = sin(p.y * 2.6 + uTime * 0.9) * 0.5 + sin(p.x * 3.1 - uTime * 0.7) * 0.5;
          p *= 1.0 + w * 0.08 + sin(uTime * 0.6 + seed * 6.283) * 0.015;
          vec4 mv = modelViewMatrix * vec4(p, 1.0);
          gl_Position = projectionMatrix * mv;
          gl_PointSize = (1.6 + seed * 2.2) * uPixel * (5.0 / -mv.z);
          vMix = p.y * 0.25 + 0.5;
          // Front of the sphere (closer to the camera) glows brighter than the back.
          vAlpha = clamp(0.2 + (mv.z + 8.6) * 0.2, 0.15, 1.0);
        }
      `,
      fragmentShader: /* glsl */ `
        uniform vec3 uA;
        uniform vec3 uB;
        uniform vec3 uC;
        varying float vMix;
        varying float vAlpha;
        void main() {
          float d = length(gl_PointCoord - 0.5);
          if (d > 0.5) discard;
          float glow = smoothstep(0.5, 0.0, d);
          vec3 col = mix(mix(uC, uA, smoothstep(0.0, 0.5, vMix)), uB, smoothstep(0.5, 1.0, vMix));
          gl_FragColor = vec4(col, glow * vAlpha);
        }
      `,
    });
    const points = new THREE.Points(pGeo, pMat);
    group.add(points);

    // ---- Wireframe core.
    const core = new THREE.LineSegments(
      new THREE.WireframeGeometry(new THREE.IcosahedronGeometry(1.05, 1)),
      new THREE.LineBasicMaterial({ color: 0xa594ff, transparent: true, opacity: 0.35, blending: THREE.AdditiveBlending }),
    );
    group.add(core);
    const coreGlow = new THREE.Mesh(
      new THREE.IcosahedronGeometry(0.62, 3),
      new THREE.MeshBasicMaterial({ color: 0x6d5bff, transparent: true, opacity: 0.18, blending: THREE.AdditiveBlending }),
    );
    group.add(coreGlow);

    // ---- Orbit rings.
    const ringMat = (c: number, o: number) => new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: o, blending: THREE.AdditiveBlending });
    const ring1 = new THREE.Mesh(new THREE.TorusGeometry(2.75, 0.006, 8, 220), ringMat(0x38e1ff, 0.55));
    ring1.rotation.set(1.2, 0.2, 0);
    const ring2 = new THREE.Mesh(new THREE.TorusGeometry(3.15, 0.004, 8, 220), ringMat(0xff7ac6, 0.4));
    ring2.rotation.set(1.9, -0.5, 0.3);
    group.add(ring1, ring2);

    // A satellite on each ring.
    const sat = (c: number) => new THREE.Mesh(new THREE.SphereGeometry(0.045, 16, 16), new THREE.MeshBasicMaterial({ color: c }));
    const s1 = sat(0x38e1ff);
    const s2 = sat(0xff7ac6);
    ring1.add(s1);
    ring2.add(s2);

    // ---- Distant dust.
    const dustCount = small ? 300 : 700;
    const dust = new Float32Array(dustCount * 3);
    for (let i = 0; i < dustCount; i++) {
      dust[i * 3] = (Math.random() - 0.5) * 22;
      dust[i * 3 + 1] = (Math.random() - 0.5) * 14;
      dust[i * 3 + 2] = -Math.random() * 12 - 2;
    }
    const dGeo = new THREE.BufferGeometry();
    dGeo.setAttribute("position", new THREE.BufferAttribute(dust, 3));
    const dustPts = new THREE.Points(dGeo, new THREE.PointsMaterial({ color: 0x9fb4ff, size: 0.02, transparent: true, opacity: 0.6 }));
    scene.add(dustPts);

    // ---- Sizing, input and loop.
    const resize = () => {
      const w = el.clientWidth || 1;
      const h = el.clientHeight || 1;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.position.z = w < 640 ? 7.4 : 6.2;
      camera.updateProjectionMatrix();
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(el);

    const target = { x: 0, y: 0 };
    const onMove = (e: PointerEvent) => {
      target.x = (e.clientX / window.innerWidth - 0.5) * 2;
      target.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    let visible = true;
    const io = new IntersectionObserver(([entry]) => (visible = entry.isIntersecting));
    io.observe(el);

    const clock = new THREE.Clock();
    let raf = 0;
    const frame = () => {
      raf = requestAnimationFrame(frame);
      if (!visible || document.hidden) return;
      const t = clock.getElapsedTime();
      pMat.uniforms.uTime.value = t;
      const scroll = Math.min(window.scrollY / window.innerHeight, 1.5);
      group.rotation.y = t * 0.12 + target.x * 0.35 + scroll * 0.8;
      group.rotation.x = target.y * 0.25 + scroll * 0.3;
      core.rotation.y = -t * 0.3;
      core.rotation.z = t * 0.15;
      const a1 = t * 0.6;
      s1.position.set(Math.cos(a1) * 2.75, Math.sin(a1) * 2.75, 0);
      const a2 = -t * 0.45;
      s2.position.set(Math.cos(a2) * 3.15, Math.sin(a2) * 3.15, 0);
      dustPts.rotation.y = t * 0.01;
      camera.position.x += (target.x * 0.4 - camera.position.x) * 0.04;
      camera.position.y += (-target.y * 0.3 - camera.position.y) * 0.04;
      camera.lookAt(0, 0, 0);
      renderer.render(scene, camera);
    };
    if (reduced) {
      renderer.render(scene, camera);
    } else {
      frame();
    }

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", onMove);
      scene.traverse((o) => {
        const m = o as THREE.Mesh;
        m.geometry?.dispose();
        const mat = m.material as THREE.Material | THREE.Material[] | undefined;
        if (Array.isArray(mat)) mat.forEach((x) => x.dispose());
        else mat?.dispose();
      });
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return <div ref={mount} className={className} aria-hidden />;
}
