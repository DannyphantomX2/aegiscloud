"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import type { Group } from "three";

const BLUE = "#1769ff";
const TEAL = "#31d6c0";

// Evenly spread points on a sphere (Fibonacci method)
function spherePoints(count: number, radius: (i: number) => number) {
  const out = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const y = 1 - (2 * (i + 0.5)) / count;
    const r = Math.sqrt(1 - y * y);
    const a = i * 2.39996;
    out.set([Math.cos(a) * r, y, Math.sin(a) * r].map((v) => v * radius(i)), i * 3);
  }
  return out;
}

function Core({ animate, particles }: { animate: boolean; particles: number }) {
  const tilt = useRef<Group>(null);
  const spin = useRef<Group>(null);
  const dust = useRef<Group>(null);
  const mouse = useRef({ x: 0, y: 0 });

  const { nodes, links, stars } = useMemo(() => {
    const nodes = spherePoints(42, () => 2.15);
    const links: number[] = [];
    for (let i = 0; i < 42; i++) {
      for (let j = i + 1; j < 42; j++) {
        const a = nodes.subarray(i * 3, i * 3 + 3);
        const b = nodes.subarray(j * 3, j * 3 + 3);
        if (Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]) < 1.3) links.push(...a, ...b);
      }
    }
    const stars = spherePoints(particles, (i) => 2.6 + ((i * 37) % 100) / 60);
    return { nodes, links: new Float32Array(links), stars };
  }, [particles]);

  useEffect(() => {
    const move = (e: PointerEvent) => {
      mouse.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", move);
    return () => window.removeEventListener("pointermove", move);
  }, []);

  useFrame((_, delta) => {
    if (!animate || !tilt.current || !spin.current || !dust.current) return;
    spin.current.rotation.y += delta * 0.12;
    dust.current.rotation.y -= delta * 0.03;
    tilt.current.rotation.x += (mouse.current.y * 0.25 - tilt.current.rotation.x) * 0.05;
    tilt.current.rotation.y += (mouse.current.x * 0.35 - tilt.current.rotation.y) * 0.05;
  });

  return (
    <group ref={tilt}>
      <group ref={spin}>
        <mesh>
          <icosahedronGeometry args={[1.55, 2]} />
          <meshBasicMaterial color={BLUE} wireframe transparent opacity={0.6} />
        </mesh>
        <mesh>
          <icosahedronGeometry args={[0.55, 0]} />
          <meshBasicMaterial color={TEAL} wireframe />
        </mesh>
        <points>
          <bufferGeometry>
            <bufferAttribute attach="attributes-position" args={[nodes, 3]} />
          </bufferGeometry>
          <pointsMaterial color={TEAL} size={0.08} />
        </points>
        <lineSegments>
          <bufferGeometry>
            <bufferAttribute attach="attributes-position" args={[links, 3]} />
          </bufferGeometry>
          <lineBasicMaterial color={BLUE} transparent opacity={0.35} />
        </lineSegments>
        {[0.4, 1.3, 2.3].map((r) => (
          <mesh key={r} rotation={[r, r / 2, 0]}>
            <torusGeometry args={[2.4, 0.007, 8, 128]} />
            <meshBasicMaterial color={BLUE} />
          </mesh>
        ))}
      </group>
      <group ref={dust}>
        <points>
          <bufferGeometry>
            <bufferAttribute attach="attributes-position" args={[stars, 3]} />
          </bufferGeometry>
          <pointsMaterial color="#8fb8ff" size={0.025} />
        </points>
      </group>
    </group>
  );
}

// Shown when the browser can't run WebGL
function Fallback() {
  return (
    <div className="flex h-full items-center justify-center" aria-hidden>
      <div className="flex size-64 items-center justify-center rounded-full border border-blue/60">
        <div className="size-40 rounded-full border border-teal/60 bg-blue/10" />
      </div>
    </div>
  );
}

export default function HeroScene() {
  const box = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);
  // This component only renders in the browser (ssr: false), so window is safe here
  const [env] = useState(() => ({
    webgl: !!document.createElement("canvas").getContext("webgl2"),
    animate: !window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    particles: window.innerWidth < 768 ? 180 : 500,
  }));

  // Stop rendering once the hero scrolls out of view
  useEffect(() => {
    if (!box.current) return;
    const io = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    io.observe(box.current);
    return () => io.disconnect();
  }, []);

  if (!env.webgl) return <Fallback />;

  return (
    <div ref={box} className="h-full w-full" aria-hidden>
      <Canvas
        camera={{ position: [0, 0, 7], fov: 45 }}
        dpr={[1, 1.5]}
        frameloop={!env.animate ? "demand" : visible ? "always" : "never"}
      >
        <Core animate={env.animate} particles={env.particles} />
      </Canvas>
    </div>
  );
}
