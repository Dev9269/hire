"use client";

import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

/**
 * Paints a small studio environment into an equirectangular canvas texture.
 * Avoids shipping an HDRI (or the drei helper bundle) — the chrome picks up
 * warm softboxes and a terracotta bounce, matching the paper palette.
 */
function makeStudioEnv() {
  const c = document.createElement("canvas");
  c.width = 1024;
  c.height = 512;
  const ctx = c.getContext("2d")!;

  const g = ctx.createLinearGradient(0, 0, 0, 512);
  g.addColorStop(0, "#fffaf0");
  g.addColorStop(0.42, "#e9dfce");
  g.addColorStop(0.72, "#8a7d6b");
  g.addColorStop(1, "#241e17");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 1024, 512);

  ctx.filter = "blur(22px)";
  const lights: [number, number, number, number, string, number][] = [
    [110, 40, 280, 86, "#ffffff", 1],
    [500, 26, 200, 60, "#fff2dc", 0.95],
    [780, 96, 170, 64, "#ffd7bd", 0.8],
    [330, 236, 320, 66, "#f0a27a", 0.6],
    [10, 300, 200, 70, "#c4471b", 0.55],
  ];
  for (const [x, y, w, h, color, alpha] of lights) {
    ctx.globalAlpha = alpha;
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, 40);
    ctx.fill();
  }
  ctx.filter = "none";
  ctx.globalAlpha = 1;

  const fg = ctx.createLinearGradient(0, 350, 0, 512);
  fg.addColorStop(0, "rgba(18,14,10,0)");
  fg.addColorStop(1, "rgba(18,14,10,0.9)");
  ctx.fillStyle = fg;
  ctx.fillRect(0, 350, 1024, 162);

  const tex = new THREE.CanvasTexture(c);
  tex.mapping = THREE.EquirectangularReflectionMapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function Sculpture() {
  const group = useRef<THREE.Group>(null!);
  const knot = useRef<THREE.Mesh>(null!);
  const sat = useRef<THREE.Mesh>(null!);
  const mouse = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      mouse.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    const d = Math.min(delta, 0.05);
    if (group.current) {
      group.current.rotation.y = THREE.MathUtils.damp(
        group.current.rotation.y,
        mouse.current.x * 0.42,
        2.2,
        d,
      );
      group.current.rotation.x = THREE.MathUtils.damp(
        group.current.rotation.x,
        mouse.current.y * 0.24,
        2.2,
        d,
      );
    }
    if (knot.current) {
      knot.current.rotation.y += d * 0.22;
      knot.current.rotation.x = 0.35 + Math.sin(t * 0.3) * 0.12;
    }
    if (sat.current) {
      const r = 1.86;
      sat.current.position.set(
        Math.cos(t * 0.55) * r,
        Math.sin(t * 0.8) * 0.62 + 0.12,
        Math.sin(t * 0.55) * r,
      );
    }
  });

  return (
    <group ref={group} scale={0.92}>
      <mesh ref={knot}>
        <torusKnotGeometry args={[1.02, 0.33, 240, 40, 2, 3]} />
        <meshPhysicalMaterial
          color="#d9d1c3"
          metalness={1}
          roughness={0.07}
          envMapIntensity={1.2}
          clearcoat={0.5}
          clearcoatRoughness={0.12}
        />
      </mesh>
      <mesh ref={sat}>
        <sphereGeometry args={[0.15, 32, 32]} />
        <meshStandardMaterial color="#c4471b" roughness={0.35} metalness={0.05} />
      </mesh>
    </group>
  );
}

function SceneContent() {
  const env = useMemo(() => makeStudioEnv(), []);
  useEffect(() => () => env.dispose(), [env]);

  return (
    <>
      <primitive object={env} attach="environment" />
      <directionalLight position={[4, 6, 4]} intensity={1.6} color="#fff4e2" />
      <directionalLight position={[-5, -2, -3]} intensity={1.1} color="#ffb998" />
      <Sculpture />
    </>
  );
}

export default function OrbScene({ active = true }: { active?: boolean }) {
  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 6], fov: 38 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      frameloop={active ? "always" : "never"}
      style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
      aria-hidden
    >
      <SceneContent />
    </Canvas>
  );
}
