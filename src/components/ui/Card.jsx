import { motion } from 'framer-motion';

export default function Card({ children, className = '', hover = true, glow = false }) {
  return (
    <motion.div
      className={`bg-bg-card rounded-2xl border border-border p-6 transition-all duration-300 ${hover ? 'hover:border-primary/50 hover:bg-bg-card-hover' : ''} ${glow ? 'glow' : ''} ${className}`}
      whileHover={hover ? { y: -5 } : {}}
      transition={{ duration: 0.3 }}
    >
      {children}
    </motion.div>
  );
}
