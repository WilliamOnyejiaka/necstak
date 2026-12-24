"use client";
import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import type { MotionValue } from "framer-motion";

const COUNT = 26000;

/** Seeded PRNG (Park–Miller) so the galaxy looks the same on every load. */
function makeRng(seed: number) {
  const st = { s: seed };
  return () => (st.s = (st.s * 16807) % 2147483647) / 2147483647;
}

function Points({ progress }: { progress: MotionValue<number> }) {
  const ref = useRef<THREE.Points>(null);
  const { positions, colors } = useMemo(() => {
    const positions = new Float32Array(COUNT * 3);
    const colors = new Float32Array(COUNT * 3);
    const inner = new THREE.Color("#ff8ad8");
    const mid = new THREE.Color("#7b5cff");
    const outer = new THREE.Color("#36d6ff");
    const BR = 5, R = 6, SPIN = 1.1;
    const rnd = makeRng(7);
    for (let i = 0; i < COUNT; i++) {
      const r = Math.pow(rnd(), 1.6) * R;
      const branch = ((i % BR) / BR) * Math.PI * 2;
      const spin = r * SPIN;
      const rand = (k: number) => Math.pow(rnd(), 3) * (rnd() < 0.5 ? 1 : -1) * k * (0.25 + r * 0.12);
      positions[i * 3] = Math.cos(branch + spin) * r + rand(1);
      positions[i * 3 + 1] = rand(0.5);
      positions[i * 3 + 2] = Math.sin(branch + spin) * r + rand(1);
      const t = r / R;
      const c = t < 0.35 ? inner.clone().lerp(mid, t / 0.35) : mid.clone().lerp(outer, (t - 0.35) / 0.65);
      colors.set([c.r, c.g, c.b], i * 3);
    }
    return { positions, colors };
  }, []);

  useFrame((state, dt) => {
    const p = progress.get();
    ref.current!.rotation.y += dt * 0.04;
    const cam = state.camera;
    cam.position.x = THREE.MathUtils.damp(cam.position.x, state.pointer.x * 0.8, 2, dt);
    cam.position.y = THREE.MathUtils.damp(cam.position.y, 2.2 - p * 2 + state.pointer.y * 0.5, 2, dt);
    cam.position.z = THREE.MathUtils.damp(cam.position.z, 7 - p * 6, 3, dt);
    cam.lookAt(0, 0, 0);
  });

  return (
    <points ref={ref} rotation={[0.25, 0, 0.1]}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.022} sizeAttenuation vertexColors transparent depthWrite={false} blending={THREE.AdditiveBlending} />
    </points>
  );
}

function Stars() {
  const pos = useMemo(() => {
    const a = new Float32Array(1500 * 3);
    const rnd = makeRng(3);
    for (let i = 0; i < a.length; i++) a[i] = (rnd() - 0.5) * 60;
    return a;
  }, []);
  return (
    <points>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[pos, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.05} color="#ffffff" transparent opacity={0.5} depthWrite={false} />
    </points>
  );
}

export default function Galaxy({ progress }: { progress: MotionValue<number> }) {
  return (
    <Canvas camera={{ position: [0, 2.2, 7], fov: 55 }} dpr={[1, 1.75]} gl={{ antialias: false, alpha: true }}>
      <Points progress={progress} />
      <Stars />
    </Canvas>
  );
}
