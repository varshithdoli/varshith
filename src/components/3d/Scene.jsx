import { Suspense, useRef, useEffect, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import FloatingShapes from './FloatingShapes';
import ParticleField from './ParticleField';
import NeonLights from './NeonLights';

/* Scroll-linked group rotation — shapes shift as user scrolls */
function ScrollLinkedGroup({ children }) {
  const groupRef = useRef();
  const scrollY = useRef(0);

  useEffect(() => {
    const handleScroll = () => { scrollY.current = window.scrollY; };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useFrame(() => {
    if (!groupRef.current) return;
    const progress = scrollY.current / (document.body.scrollHeight - window.innerHeight || 1);
    groupRef.current.rotation.y = progress * Math.PI * 0.3;
    groupRef.current.rotation.x = progress * Math.PI * 0.05;
    groupRef.current.position.y = progress * 2;
  });

  return <group ref={groupRef}>{children}</group>;
}

function SceneContent() {
  return (
    <>
      <NeonLights />
      <ParticleField count={300} />
      <ScrollLinkedGroup>
        <FloatingShapes />
      </ScrollLinkedGroup>
    </>
  );
}

export default function Scene() {
  const [shouldRender, setShouldRender] = useState(true);

  useEffect(() => {
    // Respect reduced motion preference
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mq.matches) setShouldRender(false);

    // Check if WebGL is available
    try {
      const canvas = document.createElement('canvas');
      const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
      if (!gl) setShouldRender(false);
    } catch {
      setShouldRender(false);
    }
  }, []);

  if (!shouldRender) return null;

  return (
    <div className="scene-canvas-wrapper">
      <Canvas
        camera={{ position: [0, 0, 12], fov: 45 }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance',
        }}
        dpr={[1, 1.5]}
        style={{ background: 'transparent' }}
      >
        <Suspense fallback={null}>
          <SceneContent />
        </Suspense>
      </Canvas>
    </div>
  );
}
