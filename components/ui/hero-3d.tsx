"use client";

import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, ContactShadows, OrbitControls, Stars } from '@react-three/drei';
import * as THREE from 'three';

function Scene() {
  const coreRef = useRef<THREE.Mesh>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  const ring3Ref = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    
    // Floating effect for the whole group
    if (coreRef.current) {
      coreRef.current.position.y = Math.sin(t * 1.5) * 0.1;
      coreRef.current.rotation.x = t * 0.2;
      coreRef.current.rotation.y = t * 0.3;
    }
    if (ring1Ref.current) {
      ring1Ref.current.rotation.x = t * 0.5;
      ring1Ref.current.rotation.y = t * 0.2;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.y = t * 0.4;
      ring2Ref.current.rotation.z = t * 0.3;
    }
    if (ring3Ref.current) {
      ring3Ref.current.rotation.x = t * 0.2;
      ring3Ref.current.rotation.z = t * 0.5;
    }
  });

  const goldMetal = <meshStandardMaterial color="#d8c3a5" roughness={0.2} metalness={1} />;
  const goldGlow = <meshBasicMaterial color="#e5ccaf" />;

  return (
    <group position={[0, 0, 0]}>
      <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.5} />
      <ambientLight intensity={0.2} />
      <directionalLight position={[10, 10, 5]} intensity={2} color="#e5ccaf" />
      <directionalLight position={[-10, -10, -5]} intensity={1} color="#a38c6b" />
      
      {/* Background Interactive Stars */}
      <Stars radius={50} depth={50} count={3000} factor={4} saturation={0.5} fade speed={1} />

      {/* Outer Gyroscopic Rings */}
      <mesh ref={ring1Ref}>
        <torusGeometry args={[1.5, 0.015, 16, 100]} />
        {goldMetal}
      </mesh>
      <mesh ref={ring2Ref}>
        <torusGeometry args={[2.0, 0.015, 16, 100]} />
        {goldMetal}
      </mesh>
      <mesh ref={ring3Ref}>
        <torusGeometry args={[2.5, 0.015, 16, 100]} />
        {goldMetal}
      </mesh>

      {/* Inner Quantum Core (Data Crystal) */}
      <mesh ref={coreRef}>
        <octahedronGeometry args={[1, 0]} />
        <meshPhysicalMaterial 
          color="#000"
          metalness={0.9}
          roughness={0.1}
          transmission={0.9}
          ior={1.8}
          thickness={1}
          clearcoat={1}
          transparent={true}
        />
        
        {/* Wireframe overlay for techy look */}
        <mesh>
          <octahedronGeometry args={[1.001, 0]} />
          <meshBasicMaterial color="#d8c3a5" wireframe={true} transparent opacity={0.3} />
        </mesh>
        
        {/* Core energy */}
        <mesh>
          <sphereGeometry args={[0.3, 16, 16]} />
          {goldGlow}
        </mesh>
        <pointLight color="#d8c3a5" intensity={4} distance={10} />
      </mesh>

      {/* Ground shadow */}
      <ContactShadows position={[0, -3.5, 0]} opacity={0.8} scale={15} blur={2.5} far={4} color="#000000" />
      <Environment preset="city" />
    </group>
  );
}

export function Hero3D() {
  return (
    <div className="w-full h-[500px] lg:h-[600px] relative pointer-events-none lg:pointer-events-auto">
      <Canvas camera={{ position: [0, 0, 8], fov: 45 }}>
        <Scene />
      </Canvas>
    </div>
  );
}
