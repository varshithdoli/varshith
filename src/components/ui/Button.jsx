import { motion } from 'framer-motion';

const variants = {
  primary: 'bg-white text-bg-dark shadow-[0_18px_50px_rgba(139,92,246,0.28)] hover:bg-secondary-light',
  secondary: 'bg-secondary hover:bg-secondary-dark text-bg-dark shadow-lg shadow-secondary/25',
  outline: 'glass-panel text-white hover:border-secondary/50 hover:text-secondary-light',
  ghost: 'text-text-secondary hover:text-white hover:bg-white/5',
};

const sizes = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-6 py-3 text-base',
  lg: 'px-8 py-4 text-lg',
};

export default function Button({ children, variant = 'primary', size = 'md', href, onClick, className = '', icon, ...props }) {
  const baseClass = `magnetic inline-flex items-center justify-center gap-2 font-semibold rounded-full transition-all duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary/70 ${variants[variant]} ${sizes[size]} ${className}`;

  const MotionTag = href ? motion.a : motion.button;

  return (
    <MotionTag
      href={href}
      onClick={onClick}
      className={baseClass}
      whileHover={{ scale: 1.04, y: -2 }}
      whileTap={{ scale: 0.97 }}
      target={href ? '_blank' : undefined}
      rel={href ? 'noopener noreferrer' : undefined}
      {...props}
    >
      {icon && <span className="text-lg">{icon}</span>}
      {children}
    </MotionTag>
  );
}
