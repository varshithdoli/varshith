import { motion } from 'framer-motion';

export default function SpotlightCard({ children, className = '', as = motion.div, ...props }) {
  const MotionComponent = as;
  const handlePointerMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty('--card-x', `${event.clientX - rect.left}px`);
    event.currentTarget.style.setProperty('--card-y', `${event.clientY - rect.top}px`);
  };

  return (
    <MotionComponent
      onPointerMove={handlePointerMove}
      className={`glass-panel spotlight-card neo-border ${className}`}
      {...props}
    >
      {children}
    </MotionComponent>
  );
}
