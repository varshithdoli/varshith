import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';

export default function NeonLights() {
  const light1Ref = useRef();
  const light2Ref = useRef();

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (light1Ref.current) light1Ref.current.intensity = 0.5 + Math.sin(t * 0.3) * 0.15;
    if (light2Ref.current) light2Ref.current.intensity = 0.4 + Math.sin(t * 0.4 + 1) * 0.1;
  });

  return (
    <>
      <ambientLight intensity={0.06} color="#06090f" />
      <pointLight ref={light1Ref} position={[-6, 5, 3]} color="#0d1a35" intensity={0.4} distance={25} decay={2} />
      <pointLight ref={light2Ref} position={[6, -3, 2]} color="#0a1428" intensity={0.3} distance={25} decay={2} />
      <pointLight position={[0, 4, -5]} color="#081020" intensity={0.2} distance={20} decay={2} />
    </>
  );
}
