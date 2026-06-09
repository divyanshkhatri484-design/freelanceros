"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial, MeshTransmissionMaterial, Environment } from "@react-three/drei";
import type { Mesh } from "three";

function FloatingCube() {
  const meshRef = useRef<Mesh>(null);

  useFrame((_, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += delta * 0.3;
      meshRef.current.rotation.y += delta * 0.5;
    }
  });

  return (
    <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.5}>
      <mesh ref={meshRef} position={[-2.5, 0.5, 0]} scale={0.8}>
        <boxGeometry args={[1, 1, 1]} />
        <MeshDistortMaterial
          color="#1d4ed8"
          roughness={0.3}
          metalness={0.6}
          distort={0.15}
          speed={2}
        />
      </mesh>
    </Float>
  );
}

function FloatingTorus() {
  const meshRef = useRef<Mesh>(null);

  useFrame((_, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += delta * 0.4;
      meshRef.current.rotation.z += delta * 0.3;
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.3} floatIntensity={0.8}>
      <mesh ref={meshRef} position={[2.5, -0.3, -0.5]} scale={0.7}>
        <torusGeometry args={[1, 0.3, 16, 48]} />
        <MeshTransmissionMaterial
          backside
          thickness={0.5}
          chromaticAberration={0.06}
          anisotropy={0.3}
          color="#7c3aed"
          roughness={0.1}
        />
      </mesh>
    </Float>
  );
}

function FloatingIcosahedron() {
  const meshRef = useRef<Mesh>(null);

  useFrame((_, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += delta * 0.2;
      meshRef.current.rotation.y += delta * 0.35;
    }
  });

  return (
    <Float speed={1.2} rotationIntensity={0.15} floatIntensity={0.6}>
      <mesh ref={meshRef} position={[0, 1.2, -0.8]} scale={0.6}>
        <icosahedronGeometry args={[1, 0]} />
        <MeshDistortMaterial
          color="#2563eb"
          roughness={0.2}
          metalness={0.8}
          distort={0.1}
          speed={3}
        />
      </mesh>
    </Float>
  );
}

function FloatingTorusKnot() {
  const meshRef = useRef<Mesh>(null);

  useFrame((_, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += delta * 0.25;
      meshRef.current.rotation.y += delta * 0.45;
    }
  });

  return (
    <Float speed={1.8} rotationIntensity={0.2} floatIntensity={0.7}>
      <mesh ref={meshRef} position={[-1.5, -0.8, 0.5]} scale={0.5}>
        <torusKnotGeometry args={[1, 0.3, 64, 8]} />
        <MeshDistortMaterial
          color="#8b5cf6"
          roughness={0.1}
          metalness={0.7}
          distort={0.2}
          speed={2.5}
        />
      </mesh>
    </Float>
  );
}

function SmallSpheres() {
  const positions = [
    { pos: [3, 1, -1] as const, delay: 0 },
    { pos: [-3, -0.5, 0.5] as const, delay: 0.5 },
    { pos: [1.5, 0.8, 1] as const, delay: 1 },
    { pos: [-0.5, -1, -0.5] as const, delay: 0.3 },
  ];

  return (
    <>
      {positions.map(({ pos, delay }) => (
        <Float key={String(pos)} speed={1.5 + delay} floatIntensity={0.4}>
          <mesh position={pos} scale={0.15}>
            <sphereGeometry args={[1, 16, 16]} />
            <meshStandardMaterial
              color="#60a5fa"
              emissive="#3b82f6"
              emissiveIntensity={0.5}
            />
          </mesh>
        </Float>
      ))}
    </>
  );
}

function Scene() {
  return (
    <>
      <ambientLight intensity={0.5} />
      <directionalLight position={[5, 5, 5]} intensity={1} />
      <directionalLight position={[-5, -3, 5]} intensity={0.3} color="#818cf8" />
      <pointLight position={[0, 3, 3]} intensity={0.5} color="#60a5fa" />

      <FloatingCube />
      <FloatingTorus />
      <FloatingIcosahedron />
      <FloatingTorusKnot />
      <SmallSpheres />

      <Environment preset="city" />
    </>
  );
}

export function HeroScene() {
  return (
    <div className="h-full w-full">
      <Canvas
        camera={{ position: [0, 0, 6], fov: 45 }}
        dpr={[1, 2]}
        gl={{ antialias: true }}
        style={{ background: "transparent" }}
      >
        <Scene />
      </Canvas>
    </div>
  );
}
