"use client";

import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

// Generate particles outside component to satisfy React purity rules
const generateParticles = () => {
  const pos = new Float32Array(500 * 3);
  const sca = new Float32Array(500);
  for (let i = 0; i < 500; i++) {
    pos[i * 3] = (Math.random() - 0.5) * 20; // x
    pos[i * 3 + 1] = (Math.random() - 0.5) * 20; // y
    pos[i * 3 + 2] = (Math.random() - 0.5) * 10; // z
    sca[i] = Math.random() * 2;
  }
  return { pos, sca };
};

const initialParticles = generateParticles();

function Particles() {
  const pointsRef = useRef<THREE.Points>(null);
  const [positions] = React.useState(initialParticles.pos);
  const [scales] = React.useState(initialParticles.sca);

  useFrame((state) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y = state.clock.getElapsedTime() * 0.05;
      pointsRef.current.rotation.x = Math.sin(state.clock.getElapsedTime() * 0.1) * 0.1;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
        <bufferAttribute
          attach="attributes-scale"
          args={[scales, 1]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.05}
        color="#d8c3a5"
        transparent
        opacity={0.4}
        sizeAttenuation={true}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

export function Projects3D() {
  return (
    <div className="absolute inset-0 w-full h-full -z-10 pointer-events-none opacity-40">
      <Canvas camera={{ position: [0, 0, 5], fov: 60 }}>
        <Particles />
      </Canvas>
    </div>
  );
}
