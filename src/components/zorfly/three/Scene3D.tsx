"use client";
/* eslint-disable react-hooks/immutability -- react-three-fiber mutates three.js objects inside useFrame by design */

/* All WebGL for /zorfly lives in this one lazily loaded chunk (three + react-three-fiber).
   Scenes are decorative visualisations; nothing shown here is real customer data. */

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef, type MutableRefObject, type RefObject } from "react";
import * as THREE from "three";

export type SceneProps = {
  kind: "core" | "hub";
  active: boolean;
  still: boolean;
  mobile: boolean;
  stage?: MutableRefObject<number>;
  labels?: RefObject<(HTMLElement | null)[]>;
  count?: number;
  shiftX?: number;
};

/* Soft round sprite for every point cloud (default GL points render as squares). Client-only (dynamic, ssr:false). */
const DOT = (() => {
  const c = document.createElement("canvas");
  c.width = c.height = 64;
  const g = c.getContext("2d")!;
  const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  gr.addColorStop(0, "rgba(255,255,255,1)");
  gr.addColorStop(0.4, "rgba(255,255,255,.85)");
  gr.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = gr;
  g.fillRect(0, 0, 64, 64);
  return new THREE.CanvasTexture(c);
})();

function rng(seed: number) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function useDispose(objs: { dispose?: () => void }[]) {
  useEffect(() => () => objs.forEach((o) => o.dispose?.()), [objs]);
}

/* ------------------------------------------------------------ documents */

/* One shared card texture: a page of text lines with a few coloured "mistake" highlights. */
const CARD = (() => {
  const c = document.createElement("canvas");
  c.width = 256; c.height = 340;
  const g = c.getContext("2d")!;
  g.fillStyle = "#f4fbfa"; g.beginPath(); g.roundRect(0, 0, 256, 340, 22); g.fill();
  g.fillStyle = "#1b8f80"; g.fillRect(24, 26, 90, 12);
  const marks: Record<number, string> = { 2: "#f87171", 4: "#fbbf24", 6: "#38bdf8" };
  for (let i = 0; i < 9; i++) {
    const y = 66 + i * 28, w = 208 - ((i * 37) % 70);
    if (marks[i]) { g.fillStyle = marks[i] + "88"; g.fillRect(22, y - 6, 74, 20); }
    g.fillStyle = "#9ab8b3"; g.fillRect(24, y, w, 9);
  }
  const t = new THREE.CanvasTexture(c);
  t.anisotropy = 4;
  return t;
})();

const STAGE_COLORS = [0x3cc5b0, 0x22d3ee, 0x7fb6ff, 0x6ee7b7].map((c) => new THREE.Color(c));
const _v = new THREE.Vector3();
const _q = new THREE.Quaternion();
const _e = new THREE.Euler();

/* Where card k of n sits for each of the four stages: ring, layered stack, wall, spiral tower. */
function layout(stage: number, k: number, n: number, out: THREE.Vector3, rot: THREE.Euler) {
  const t = k / n, a = t * Math.PI * 2;
  if (stage === 0) { out.set(Math.cos(a) * 1.45, Math.sin(k * 1.3) * 0.25, Math.sin(a) * 1.45); rot.set(0, -a + Math.PI / 2, 0); }
  else if (stage === 1) { out.set((k % 3 - 1) * 0.12, (k - n / 2) * 0.16, 0); rot.set(-0.9, 0, (k - n / 2) * 0.05); }
  else if (stage === 2) { const cols = 5; out.set(((k % cols) - (cols - 1) / 2) * 0.62, (Math.floor(k / cols) - 1) * 0.78 + 0.1, -0.2); rot.set(0, 0, 0); }
  else { out.set(Math.cos(a * 1.5) * 0.9, (t - 0.5) * 2.2, Math.sin(a * 1.5) * 0.9); rot.set(0, -a * 1.5 + Math.PI / 2, 0); }
}

function Core({ stage, still, mobile, shiftX = 0 }: SceneProps) {
  const root = useRef<THREE.Group>(null!);
  const cur = useRef(0);
  const pointer = useThree((s) => s.pointer);
  const N = mobile ? 10 : 15;
  const col = useMemo(() => new THREE.Color(), []);

  const o = useMemo(() => {
    const mats = Array.from({ length: N }, () => new THREE.MeshBasicMaterial({ map: CARD, transparent: true, opacity: 0.95, side: THREE.DoubleSide }));
    const geo = new THREE.PlaneGeometry(0.62, 0.82);
    const cards = mats.map((m) => new THREE.Mesh(geo, m));
    const rim = new THREE.LineSegments(new THREE.EdgesGeometry(geo), new THREE.LineBasicMaterial({ color: 0x3cc5b0 }));
    const edges = cards.map(() => rim.clone());
    const shield = new THREE.Mesh(new THREE.IcosahedronGeometry(0.34, 1), new THREE.MeshBasicMaterial({ color: 0x3cc5b0, wireframe: true, transparent: true, opacity: 0.9 }));
    const halo = new THREE.Mesh(new THREE.SphereGeometry(0.62, 32, 32), new THREE.MeshBasicMaterial({ color: 0x3cc5b0, transparent: true, opacity: 0.12, blending: THREE.AdditiveBlending, depthWrite: false }));
    const beam = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 0.05), new THREE.MeshBasicMaterial({ color: 0x7fe9d8, transparent: true, opacity: 0.8, blending: THREE.AdditiveBlending, depthWrite: false }));
    const ring = new THREE.Mesh(new THREE.TorusGeometry(1.9, 0.004, 8, 200), new THREE.MeshBasicMaterial({ color: 0x3cc5b0, transparent: true, opacity: 0.3 }));
    ring.rotation.x = Math.PI / 2.2;
    const rand = rng(5);
    const SN = mobile ? 90 : 220;
    const pg = new THREE.BufferGeometry();
    const pp = new Float32Array(SN * 3);
    for (let i = 0; i < SN; i++) pp.set([(rand() - 0.5) * 6, (rand() - 0.5) * 4, (rand() - 0.5) * 4], i * 3);
    pg.setAttribute("position", new THREE.BufferAttribute(pp, 3));
    const dust = new THREE.Points(pg, new THREE.PointsMaterial({ map: DOT, color: 0x6fdcca, size: 0.03, transparent: true, opacity: 0.7, blending: THREE.AdditiveBlending, depthWrite: false }));
    const disposables = [...mats, geo, rim.geometry, rim.material, shield.geometry, shield.material, halo.geometry, halo.material, beam.geometry, beam.material, ring.geometry, ring.material, pg, dust.material] as { dispose: () => void }[];
    return { cards, edges, shield, halo, beam, ring, dust, disposables };
  }, [N, mobile]);
  useDispose(o.disposables);

  const pos = useMemo(() => Array.from({ length: N }, () => new THREE.Vector3()), [N]);
  const eul = useMemo(() => Array.from({ length: N }, () => new THREE.Euler()), [N]);

  useFrame((state, dt) => {
    const t = still ? 0 : state.clock.elapsedTime;
    cur.current = THREE.MathUtils.damp(cur.current, stage?.current ?? 0, 3, dt);
    const s = cur.current, i0 = Math.min(3, Math.floor(s)), i1 = Math.min(3, i0 + 1), f = s - i0;
    col.copy(STAGE_COLORS[i0]).lerp(STAGE_COLORS[i1], f);
    const pa = _v, qa = new THREE.Quaternion(), qb = new THREE.Quaternion();
    for (let k = 0; k < N; k++) {
      layout(i0, k, N, pa, _e); qa.setFromEuler(_e); const ax = pa.x, ay = pa.y, az = pa.z;
      layout(i1, k, N, pa, _e); qb.setFromEuler(_e);
      const c = o.cards[k];
      c.position.set(THREE.MathUtils.lerp(ax, pa.x, f), THREE.MathUtils.lerp(ay, pa.y, f) + Math.sin(t * 1.2 + k) * 0.04, THREE.MathUtils.lerp(az, pa.z, f));
      c.quaternion.copy(qa).slerp(qb, f);
      o.edges[k].position.copy(c.position); o.edges[k].quaternion.copy(c.quaternion);
      (o.edges[k].material as THREE.LineBasicMaterial).color.copy(col);
    }
    (o.shield.material as THREE.MeshBasicMaterial).color.copy(col);
    (o.halo.material as THREE.MeshBasicMaterial).color.copy(col);
    o.shield.rotation.set(t * 0.5, t * 0.7, 0);
    o.shield.scale.setScalar(1 + Math.sin(t * 1.6) * 0.06);
    o.halo.scale.setScalar(1 + Math.sin(t * 1.6 + 1) * 0.08);
    // scanning beam sweeps up and down
    o.beam.position.y = Math.sin(t * 0.9) * 1.1;
    (o.beam.material as THREE.MeshBasicMaterial).opacity = 0.35 + f * 0 + (stage?.current === 2 ? 0.45 : 0.1);
    o.ring.rotation.z = t * 0.15;
    o.dust.rotation.y = t * 0.03;
    root.current.position.x = shiftX;
    root.current.rotation.y = THREE.MathUtils.damp(root.current.rotation.y, pointer.x * 0.45 + (still ? 0 : t * 0.12), 3, dt);
    root.current.rotation.x = THREE.MathUtils.damp(root.current.rotation.x, -pointer.y * 0.25, 3, dt);
    void pos; void eul; void _q;
  });

  return (
    <group ref={root}>
      <primitive object={o.halo} />
      <primitive object={o.shield} />
      <primitive object={o.ring} />
      {o.cards.map((c, i) => <primitive key={"c" + i} object={c} />)}
      {o.edges.map((c, i) => <primitive key={"e" + i} object={c} />)}
      <primitive object={o.beam} />
      <primitive object={o.dust} />
    </group>
  );
}

/* -------------------------------------------------------------------- hub */

/* A node network: a faceted core wrapped by a sphere of linked nodes; the first N nodes carry the HTML labels. */
function Hub({ labels, still, mobile, count = 6 }: SceneProps) {
  const size = useThree((s) => s.size);
  const pointer = useThree((s) => s.pointer);
  const N = count;
  const R = mobile ? 1.35 : 1.7;
  const M = mobile ? 40 : 70;

  const o = useMemo(() => {
    const core = new THREE.Mesh(new THREE.DodecahedronGeometry(0.42, 0), new THREE.MeshBasicMaterial({ color: 0x0a1f1e }));
    const edges = new THREE.LineSegments(new THREE.EdgesGeometry(core.geometry), new THREE.LineBasicMaterial({ color: 0x7fe9d8 }));
    const halo = new THREE.Mesh(new THREE.SphereGeometry(0.7, 24, 24), new THREE.MeshBasicMaterial({ color: 0x26b29e, transparent: true, opacity: 0.2, blending: THREE.AdditiveBlending, depthWrite: false }));
    const golden = Math.PI * (3 - Math.sqrt(5));
    const dirs = Array.from({ length: M }, (_, i) => { const y = 1 - (i / (M - 1)) * 2, r = Math.sqrt(1 - y * y), th = golden * i; return new THREE.Vector3(Math.cos(th) * r, y, Math.sin(th) * r); });
    const pg = new THREE.BufferGeometry();
    pg.setAttribute("position", new THREE.BufferAttribute(new Float32Array(M * 3), 3));
    const pts = new THREE.Points(pg, new THREE.PointsMaterial({ map: DOT, color: 0x7fe9d8, size: 0.06, transparent: true, opacity: 0.95, depthWrite: false, blending: THREE.AdditiveBlending }));
    const links: [number, number][] = [];
    for (let i = 0; i < M; i++) for (let j = i + 1; j < M; j++) if (dirs[i].distanceTo(dirs[j]) < (mobile ? 0.62 : 0.5)) links.push([i, j]);
    const lg = new THREE.BufferGeometry();
    lg.setAttribute("position", new THREE.BufferAttribute(new Float32Array(links.length * 6), 3));
    const lines = new THREE.LineSegments(lg, new THREE.LineBasicMaterial({ color: 0x3cc5b0, transparent: true, opacity: 0.35, blending: THREE.AdditiveBlending, depthWrite: false }));
    const sg = new THREE.BufferGeometry();
    sg.setAttribute("position", new THREE.BufferAttribute(new Float32Array(N * 6), 3));
    const spokes = new THREE.LineSegments(sg, new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.35, blending: THREE.AdditiveBlending, depthWrite: false }));
    const disposables = [core.geometry, core.material, edges.geometry, edges.material, halo.geometry, halo.material, pg, pts.material, lg, lines.material, sg, spokes.material] as { dispose: () => void }[];
    return { core, edges, halo, dirs, pts, links, lines, spokes, disposables };
  }, [N, M, mobile]);
  useDispose(o.disposables);

  const v = useMemo(() => new THREE.Vector3(), []);
  const grp = useRef<THREE.Group>(null!);
  const labelPos = useMemo(() => Array.from({ length: N }, () => new THREE.Vector3()), [N]);

  useFrame((state) => {
    const t = still ? 0 : state.clock.elapsedTime;
    grp.current.rotation.y = t * 0.18;
    grp.current.rotation.x = Math.sin(t * 0.2) * 0.15;
    o.core.rotation.set(t * 0.4, t * 0.5, 0); o.edges.rotation.copy(o.core.rotation);
    o.halo.scale.setScalar(1 + Math.sin(t * 2) * 0.06);
    state.camera.position.x = THREE.MathUtils.damp(state.camera.position.x, pointer.x * 0.5, 3, 0.016);
    state.camera.position.y = THREE.MathUtils.damp(state.camera.position.y, 0.55 + pointer.y * 0.3, 3, 0.016);
    state.camera.lookAt(0, 0, 0);
    grp.current.updateMatrixWorld();

    const pp = o.pts.geometry.getAttribute("position") as THREE.BufferAttribute;
    const pos: THREE.Vector3[] = [];
    o.dirs.forEach((d, i) => {
      const r = R * (1 + Math.sin(t * 0.9 + i) * 0.05);
      const p = new THREE.Vector3(d.x * r, d.y * r * 0.8, d.z * r);
      pos.push(p); pp.setXYZ(i, p.x, p.y, p.z);
    });
    pp.needsUpdate = true;
    const lp = o.lines.geometry.getAttribute("position") as THREE.BufferAttribute;
    o.links.forEach(([a, b], i) => { lp.setXYZ(i * 2, pos[a].x, pos[a].y, pos[a].z); lp.setXYZ(i * 2 + 1, pos[b].x, pos[b].y, pos[b].z); });
    lp.needsUpdate = true;
    const sp = o.spokes.geometry.getAttribute("position") as THREE.BufferAttribute;
    for (let i = 0; i < N; i++) {
      const p = pos[Math.floor((i / N) * M)];
      labelPos[i].copy(p);
      sp.setXYZ(i * 2, 0, 0, 0); sp.setXYZ(i * 2 + 1, p.x, p.y, p.z);
      const el = labels?.current?.[i];
      if (el) {
        v.copy(p).applyMatrix4(grp.current.matrixWorld);
        const front = v.z > -0.3;
        v.project(state.camera);
        el.style.transform = "translate(" + (v.x * 0.5 + 0.5) * size.width + "px," + (-v.y * 0.5 + 0.5) * size.height + "px) translate(-50%,-135%) scale(" + (front ? 1 : 0.86) + ")";
        el.style.opacity = front ? "1" : "0.65";
        el.style.zIndex = front ? "3" : "1";
      }
    }
    sp.needsUpdate = true;
  });

  return (
    <group>
      <primitive object={o.halo} />
      <primitive object={o.core} />
      <primitive object={o.edges} />
      <group ref={grp}>
        <primitive object={o.lines} />
        <primitive object={o.pts} />
        <primitive object={o.spokes} />
      </group>
    </group>
  );
}

/* ----------------------------------------------------------------- canvas */

export default function Scene3D(p: SceneProps) {
  const cam = p.kind === "hub" ? { position: [0, 0.55, 4.3] as [number, number, number], fov: 42 } : { position: [0, 0, 5.2] as [number, number, number], fov: 42 };
  return (
    <Canvas
      className="l3-canvas"
      dpr={p.mobile ? [1, 1.25] : [1, 1.75]}
      camera={cam}
      frameloop={p.active && !p.still ? "always" : p.still ? "demand" : "never"}
      gl={{ antialias: !p.mobile, alpha: true, powerPreference: "high-performance" }}
    >
      {p.kind === "core" && <Core {...p} />}
      {p.kind === "hub" && <Hub {...p} />}
    </Canvas>
  );
}
