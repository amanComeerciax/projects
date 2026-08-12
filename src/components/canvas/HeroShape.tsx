'use client';

import { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, MeshDistortMaterial, Sparkles, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';

export function HeroShape() {
  const meshRef = useRef<THREE.Mesh>(null);
  const torusRef = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    if (meshRef.current) {
      meshRef.current.rotation.x = time * 0.2;
      meshRef.current.rotation.y = time * 0.3;
      
      // Mouse interaction tilt
      const mouseX = (state.pointer.x * Math.PI) / 8;
      const mouseY = (state.pointer.y * Math.PI) / 8;
      meshRef.current.rotation.x += (mouseY - meshRef.current.rotation.x) * 0.05;
      meshRef.current.rotation.y += (mouseX - meshRef.current.rotation.y) * 0.05;
    }

    if (torusRef.current) {
      torusRef.current.rotation.x = -time * 0.15;
      torusRef.current.rotation.z = time * 0.25;
    }
  });

  return (
    <>
      <ambientLight intensity={0.6} />
      <directionalLight position={[10, 10, 5]} intensity={1.8} color="#10b981" />
      <pointLight position={[-10, -10, -5]} intensity={2} color="#fbbf24" />
      <pointLight position={[5, -5, 5]} intensity={1.5} color="#00d1b2" />

      {/* Floating 3D Morphing Icosahedron Core — reduced detail from 64 to 16 */}
      <Float speed={2} rotationIntensity={1.5} floatIntensity={2}>
        <mesh
          ref={meshRef}
          onPointerOver={() => setHovered(true)}
          onPointerOut={() => setHovered(false)}
          scale={hovered ? 2.2 : 2.0}
        >
          <icosahedronGeometry args={[1, 16]} />
          <MeshDistortMaterial
            color={hovered ? '#34d399' : '#10b981'}
            attach="material"
            distort={0.4}
            speed={3}
            roughness={0.15}
            metalness={0.85}
            wireframe={false}
          />
        </mesh>

        {/* Surrounding Wireframe Ring — reduced segments from 100 to 48 */}
        <mesh ref={torusRef} scale={3.2}>
          <torusGeometry args={[1, 0.03, 16, 48]} />
          <meshStandardMaterial
            color="#fbbf24"
            wireframe={true}
            emissive="#f59e0b"
            emissiveIntensity={0.8}
          />
        </mesh>
      </Float>

      {/* Ambient Particle Dust — reduced from 200 total to 80 total */}
      <Sparkles
        count={50}
        scale={12}
        size={2.5}
        speed={0.4}
        opacity={0.7}
        color="#00d1b2"
      />
      <Sparkles
        count={30}
        scale={10}
        size={3}
        speed={0.6}
        opacity={0.6}
        color="#fbbf24"
      />

      <OrbitControls enableZoom={false} enablePan={false} autoRotate={false} maxPolarAngle={Math.PI / 1.5} minPolarAngle={Math.PI / 3} />
    </>
  );
}
