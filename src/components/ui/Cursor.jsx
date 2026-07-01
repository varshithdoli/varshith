import { useEffect } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import useMousePosition from '../../hooks/useMousePosition';

export default function Cursor() {
  const { x, y } = useMousePosition();
  const cursorX = useMotionValue(x);
  const cursorY = useMotionValue(y);
  const springX = useSpring(cursorX, { stiffness: 240, damping: 30 });
  const springY = useSpring(cursorY, { stiffness: 240, damping: 30 });

  useEffect(() => {
    cursorX.set(x);
    cursorY.set(y);
  }, [cursorX, cursorY, x, y]);

  return (
    <div className="pointer-events-none fixed inset-0 z-[80] hidden lg:block" aria-hidden="true">
      <motion.div
        className="absolute h-3 w-3 rounded-full bg-secondary shadow-[0_0_24px_rgba(34,211,238,0.75)]"
        style={{ x: springX, y: springY, translateX: '-50%', translateY: '-50%' }}
      />
      <motion.div
        className="absolute h-10 w-10 rounded-full border border-primary/40 bg-primary/5 backdrop-blur-sm"
        style={{ x: springX, y: springY, translateX: '-50%', translateY: '-50%' }}
        transition={{ type: 'spring', stiffness: 180, damping: 18 }}
      />
    </div>
  );
}
