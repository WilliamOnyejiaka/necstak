"use client";
import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Float, Lightformer, RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import type { MotionValue } from "framer-motion";

type P = { progress: MotionValue<number> };

const glossy = (color: string) => (
  <meshPhysicalMaterial color={color} roughness={0.32} metalness={0.05} clearcoat={0.6} clearcoatRoughness={0.25} />
);

function Phone() {
  return (
    <group>
      <RoundedBox args={[1.25, 2.5, 0.18]} radius={0.16} smoothness={6}>{glossy("#141213")}</RoundedBox>
      <RoundedBox args={[1.08, 2.25, 0.02]} radius={0.1} position={[0, 0, 0.095]}>
        <meshStandardMaterial color="#f5f2ec" roughness={0.5} />
      </RoundedBox>
      {[0.6, 0.25, -0.1, -0.45].map((y, i) => (
        <RoundedBox key={i} args={[i === 0 ? 0.85 : 0.7, i === 0 ? 0.4 : 0.18, 0.02]} radius={0.05} position={[i === 0 ? 0 : -0.07, y, 0.11]}>
          <meshStandardMaterial color={["#ff5b2e", "#141213", "#6d5cff", "#d9d3c7"][i]} />
        </RoundedBox>
      ))}
    </group>
  );
}

function Database() {
  return (
    <group>
      {[0.55, 0, -0.55].map((y, i) => (
        <mesh key={i} position={[0, y, 0]}>
          <cylinderGeometry args={[0.75, 0.75, 0.42, 48]} />
          {glossy(["#ff5b2e", "#e6e0d4", "#141213"][i])}
        </mesh>
      ))}
    </group>
  );
}

function ApiRing() {
  return (
    <group>
      <mesh>
        <torusGeometry args={[0.8, 0.3, 48, 96]} />
        {glossy("#6d5cff")}
      </mesh>
    </group>
  );
}

function Globe() {
  return (
    <group>
      <mesh>
        <sphereGeometry args={[0.85, 48, 48]} />
        {glossy("#e9e4da")}
      </mesh>
      <mesh scale={1.04}>
        <icosahedronGeometry args={[0.85, 2]} />
        <meshBasicMaterial color="#141213" wireframe transparent opacity={0.55} />
      </mesh>
    </group>
  );
}

const BITS = Array.from({ length: 10 }, (_, i) => {
  const a = (i / 10) * Math.PI * 2 + 0.3;
  const r = 3.2 + (i % 3) * 0.9;
  return {
    pos: [Math.cos(a) * r * 1.4, Math.sin(a) * r * 0.75, -1.5 - (i % 4)] as [number, number, number],
    kind: i % 3,
    color: ["#ff5b2e", "#6d5cff", "#141213", "#d9d3c7"][i % 4],
    s: 0.14 + (i % 3) * 0.05,
  };
});

function Rig({ progress }: P) {
  const group = useRef<THREE.Group>(null);
  const items = useRef<(THREE.Group | null)[]>([]);
  const base = useMemo(
    () => [
      new THREE.Vector3(-3.6, 0.9, 0),
      new THREE.Vector3(3.5, 1.2, -0.5),
      new THREE.Vector3(-3.5, -2.1, 0.2),
      new THREE.Vector3(4.1, -2.2, 0),
    ],
    [],
  );

  useFrame((state, dt) => {
    const p = progress.get();
    const g = group.current!;
    // mouse tilt
    g.rotation.y = THREE.MathUtils.damp(g.rotation.y, state.pointer.x * 0.35 + p * 1.2, 4, dt);
    g.rotation.x = THREE.MathUtils.damp(g.rotation.x, -state.pointer.y * 0.25, 4, dt);
    // explode outward + spin as you scroll
    items.current.forEach((it, i) => {
      if (!it) return;
      const target = base[i].clone().multiplyScalar(1 + p * 1.8);
      target.z += p * 3;
      it.position.lerp(target, 1 - Math.pow(0.001, dt));
      it.rotation.z = THREE.MathUtils.damp(it.rotation.z, (i % 2 ? 1 : -1) * p * 1.5, 4, dt);
    });
    state.camera.position.z = THREE.MathUtils.damp(state.camera.position.z, 9 - p * 3, 4, dt);
  });

  return (
    <group ref={group}>
      {[Phone, Globe, Database, ApiRing].map((C, i) => (
        <group key={i} ref={(el) => { items.current[i] = el; }} position={base[i]}>
          <Float speed={1.6 + i * 0.3} rotationIntensity={0.9} floatIntensity={1.4}>
            <group rotation={[0.2, i % 2 ? -0.5 : 0.5, i % 2 ? 0.15 : -0.15]}>
              <C />
            </group>
          </Float>
        </group>
      ))}
      {BITS.map((b, i) => (
        <Float key={i} speed={1.2 + (i % 3) * 0.3} rotationIntensity={1.2} floatIntensity={1.2}>
          <mesh position={b.pos} scale={b.s}>
            {b.kind === 0 ? <boxGeometry /> : b.kind === 1 ? <sphereGeometry args={[0.7, 24, 24]} /> : <torusGeometry args={[0.6, 0.25, 16, 32]} />}
            {glossy(b.color)}
          </mesh>
        </Float>
      ))}
    </group>
  );
}

export default function Scene({ progress }: P) {
  return (
    <Canvas camera={{ position: [0, 0, 9], fov: 40 }} dpr={[1, 1.75]} gl={{ antialias: true, alpha: true }}>
      <ambientLight intensity={0.6} />
      <directionalLight position={[5, 6, 5]} intensity={1.4} />
      <Rig progress={progress} />
      <Environment resolution={256}>
        <Lightformer form="rect" intensity={3} position={[0, 5, -5]} scale={[10, 3, 1]} />
        <Lightformer form="rect" intensity={2} position={[-6, 1, 2]} rotation-y={Math.PI / 2} scale={[8, 2, 1]} />
        <Lightformer form="ring" intensity={3} color="#ffd9c9" position={[6, 0, 3]} scale={3} />
        <Lightformer form="rect" intensity={1.2} color="#ffffff" position={[0, -4, 4]} scale={[8, 1, 1]} />
      </Environment>
    </Canvas>
  );
}
