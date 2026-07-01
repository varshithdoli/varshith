import { useRef, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

/* Generate particle data outside of React render to satisfy strict purity rules */
function generateParticles(count) {
  const particles = [];
  for (let i = 0; i < count; i++) {
    particles.push({
      x: (Math.random() - 0.5) * 40,
      y: (Math.random() - 0.5) * 30,
      z: (Math.random() - 0.5) * 25 - 5,
      scale: Math.random() * 0.03 + 0.008,
      speed: Math.random() * 0.3 + 0.1,
      phase: Math.random() * Math.PI * 2,
    });
  }
  return particles;
}

export default function ParticleField({ count = 600 }) {
  const meshRef = useRef();
  const dummy = useRef(new THREE.Object3D());
  const particlesRef = useRef(null);

  // Generate particles once on mount (not during render)
  useEffect(() => {
    particlesRef.current = generateParticles(count);
  }, [count]);

  useFrame((state) => {
    if (!meshRef.current || !particlesRef.current) return;
    const t = state.clock.elapsedTime;
    const d = dummy.current;

    particlesRef.current.forEach((p, i) => {
      // Gentle floating drift
      d.position.set(
        p.x + Math.sin(t * p.speed + p.phase) * 0.15,
        p.y + Math.cos(t * p.speed * 0.7 + p.phase) * 0.1,
        p.z
      );
      // Twinkle
      const twinkle = 0.6 + Math.sin(t * p.speed * 2 + p.phase) * 0.4;
      d.scale.setScalar(p.scale * twinkle);
      d.updateMatrix();
      meshRef.current.setMatrixAt(i, d.matrix);
    });

    meshRef.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={meshRef} args={[null, null, count]}>
      <sphereGeometry args={[1, 6, 6]} />
      <meshBasicMaterial color="#2a3a5a" transparent opacity={0.15} />
    </instancedMesh>
  );
}
