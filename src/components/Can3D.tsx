"use client";
import { useEffect, useRef, useState, type RefObject } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { flavors } from "@/lib/content";

export type CanState = { spin: number; tilt: number; idx: number };

const R = 1;
const BODY_H = (2 * Math.PI * R) / 1.3;
const FRONT_U = 0.17;
const FULL_H = BODY_H + 0.62;

function buildCan(labels: THREE.Texture[]) {
  const group = new THREE.Group();
  const label = new THREE.MeshPhysicalMaterial({ map: labels[0], roughness: 0.42, metalness: 0, clearcoat: 0.35, clearcoatRoughness: 0.35 });
  group.add(new THREE.Mesh(new THREE.CylinderGeometry(R, R, BODY_H, 160, 1, true), label));
  const metal = new THREE.MeshStandardMaterial({ color: 0xd9d9d9, metalness: 1, roughness: 0.22 });
  const lathe = (pts: number[][], y: number) => {
    const m = new THREE.Mesh(new THREE.LatheGeometry(pts.map(([x, py]) => new THREE.Vector2(x, py)), 160), metal);
    m.position.y = y;
    return m;
  };
  group.add(lathe([[1, 0], [0.97, 0.06], [0.88, 0.16], [0.85, 0.28], [0.86, 0.31], [0.84, 0.335], [0.8, 0.33], [0.78, 0.3], [0, 0.3]], BODY_H / 2));
  const lid = new THREE.Mesh(new THREE.CircleGeometry(0.79, 96), new THREE.MeshStandardMaterial({ color: 0xcfcfcf, metalness: 1, roughness: 0.3 }));
  lid.rotation.x = -Math.PI / 2;
  lid.position.y = BODY_H / 2 + 0.29;
  group.add(lid);
  const tab = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.025, 0.2), metal);
  tab.position.set(0, BODY_H / 2 + 0.31, 0.3);
  group.add(tab);
  group.add(lathe([[1, 0], [0.98, -0.08], [0.9, -0.17], [0.78, -0.22], [0.7, -0.23], [0.66, -0.2], [0, -0.14]], -BODY_H / 2));
  return { group, label };
}

export default function Can3D({ state, alt, className = "" }: { state: RefObject<CanState>; alt: string; className?: string }) {
  const box = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [ready, setReady] = useState(false);
  const [fallbackIdx, setFallbackIdx] = useState(state.current?.idx ?? 0);

  useEffect(() => {
    const el = canvas.current;
    const wrap = box.current;
    if (!el || !wrap) return;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas: el, antialias: true, alpha: true, powerPreference: "high-performance" });
    } catch {
      return;
    }
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.NeutralToneMapping;
    renderer.toneMappingExposure = 0.9;
    const scene = new THREE.Scene();
    const pmrem = new THREE.PMREMGenerator(renderer);
    scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    const camera = new THREE.PerspectiveCamera(18, 1, 1, 80);
    const key = new THREE.DirectionalLight(0xffffff, 1.6);
    key.position.set(-4, 5, 6);
    const rim = new THREE.DirectionalLight(0xffffff, 0.8);
    rim.position.set(5, 2, -3);
    scene.add(key, rim, new THREE.AmbientLight(0xffffff, 0.35));

    let loaded = 0;
    const loader = new THREE.TextureLoader();
    const textures = flavors.map((f) => {
      const t = loader.load(f.label, () => {
        loaded += 1;
        if (loaded === flavors.length) {
          dirty = true;
          setReady(true);
        }
      });
      t.colorSpace = THREE.SRGBColorSpace;
      t.anisotropy = 8;
      t.wrapS = THREE.RepeatWrapping;
      t.offset.x = FRONT_U;
      return t;
    });
    const { group, label } = buildCan(textures);
    scene.add(group);

    let dirty = true;
    const resize = () => {
      const w = el.clientWidth;
      const h = el.clientHeight;
      if (!w || !h) return;
      renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.position.set(0, 0, (FULL_H * 1.2) / 2 / Math.tan((9 * Math.PI) / 180));
      camera.lookAt(0, 0, 0);
      camera.updateProjectionMatrix();
      dirty = true;
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(el);

    let visible = true;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting), { rootMargin: "200px" });
    io.observe(wrap);

    const last = { spin: NaN, tilt: NaN, idx: -1 };
    let raf = 0;
    const loop = () => {
      raf = requestAnimationFrame(loop);
      const s = state.current;
      if (!visible || !s || loaded < flavors.length) return;
      if (!dirty && s.spin === last.spin && s.tilt === last.tilt && s.idx === last.idx) return;
      if (s.idx !== last.idx) {
        label.map = textures[s.idx];
        label.needsUpdate = true;
        setFallbackIdx(s.idx);
      }
      group.rotation.set(s.tilt, s.spin, 0);
      renderer.render(scene, camera);
      Object.assign(last, s);
      dirty = false;
    };
    loop();

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      textures.forEach((t) => t.dispose());
      pmrem.dispose();
      renderer.dispose();
    };
  }, [state]);

  return (
    <div ref={box} className={`relative ${className}`}>
      <div aria-hidden className="absolute bottom-[-3%] left-[8%] right-[8%] h-[6%] rounded-[50%] bg-[radial-gradient(closest-side,rgba(27,26,22,.32),rgba(27,26,22,0))]" />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={flavors[fallbackIdx].can}
        alt={alt}
        className="absolute inset-0 h-full w-full object-contain transition-opacity duration-300"
        style={{ opacity: ready ? 0 : 1 }}
      />
      <canvas
        ref={canvas}
        role="img"
        aria-label={alt}
        className="absolute left-[-45%] top-[-10%] h-[120%] w-[190%] transition-opacity duration-300"
        style={{ opacity: ready ? 1 : 0 }}
      />
    </div>
  );
}
