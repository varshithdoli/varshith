import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';

function Shape({ geometry, color, position, rotation, scale = 1, floatSpeed = 1.5, floatIntensity = 1.2, rotationIntensity = 0.8, wireframe = false }) {
  const meshRef = useRef();

  useFrame((state) => {
    if (!meshRef.current) return;
    const mx = state.pointer.x * 0.3;
    const my = state.pointer.y * 0.2;
    meshRef.current.position.x = position[0] + mx * (Math.abs(position[2]) * 0.08);
    meshRef.current.position.y = position[1] + my * (Math.abs(position[2]) * 0.08);
    meshRef.current.rotation.x += 0.002;
    meshRef.current.rotation.y += 0.003;
  });

  return (
    <Float speed={floatSpeed} rotationIntensity={rotationIntensity} floatIntensity={floatIntensity}>
      <mesh ref={meshRef} position={position} rotation={rotation || [0, 0, 0]} scale={scale}>
        {geometry}
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={0.3}
          wireframe={wireframe}
          transparent
          opacity={wireframe ? 0.15 : 0.35}
          roughness={0.6}
          metalness={0.4}
          side={THREE.DoubleSide}
        />
      </mesh>
    </Float>
  );
}

export default function FloatingShapes() {
  const shapes = useMemo(() => [
    {
      geometry: <torusGeometry args={[0.6, 0.22, 16, 48]} />,
      color: '#0c1220',
      position: [-5.5, 3.2, -3],
      scale: 1.1,
      floatSpeed: 1.2,
    },
    {
      geometry: <boxGeometry args={[0.9, 0.9, 0.9]} />,
      color: '#0e1528',
      position: [4.8, 2.5, -4],
      scale: 0.85,
      floatSpeed: 1.8,
      rotationIntensity: 1.5,
    },
    {
      geometry: <sphereGeometry args={[0.45, 32, 32]} />,
      color: '#0b1225',
      position: [2, 3.8, -5],
      scale: 1,
      floatSpeed: 1,
    },
    {
      geometry: <coneGeometry args={[0.55, 1, 4]} />,
      color: '#101a30',
      position: [-3, -0.5, -3.5],
      rotation: [0.3, 0.8, 0.2],
      scale: 0.9,
      floatSpeed: 2,
      floatIntensity: 1.5,
    },
    {
      geometry: <coneGeometry args={[1.2, 1.5, 3]} />,
      color: '#121e38',
      position: [6, 0.5, -6],
      scale: 1,
      wireframe: true,
      floatSpeed: 0.8,
    },
    {
      geometry: <octahedronGeometry args={[0.5]} />,
      color: '#0d1525',
      position: [5.5, -2.5, -4],
      scale: 0.9,
      floatSpeed: 1.4,
    },
    {
      geometry: <torusGeometry args={[0.35, 0.12, 12, 36]} />,
      color: '#0f1828',
      position: [3.5, -1.5, -2.5],
      scale: 0.8,
      floatSpeed: 2.2,
      rotationIntensity: 1.8,
    },
    {
      geometry: <dodecahedronGeometry args={[0.4]} />,
      color: '#0a1020',
      position: [-4.5, -2, -5],
      scale: 0.7,
      floatSpeed: 1.6,
    },
    {
      geometry: <icosahedronGeometry args={[0.7]} />,
      color: '#0e1a30',
      position: [-2, 4, -8],
      scale: 0.8,
      wireframe: true,
      floatSpeed: 0.6,
    },
  ], []);

  return (
    <group>
      {shapes.map((shape, i) => (
        <Shape key={i} {...shape} />
      ))}
    </group>
  );
}
