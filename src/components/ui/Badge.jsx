export default function Badge({ children, text, variant = 'primary', className = '' }) {
  const variants = {
    primary: 'bg-primary/12 text-primary-light border-primary/25',
    secondary: 'bg-secondary/12 text-secondary-light border-secondary/25',
    neutral: 'bg-white/6 text-text-secondary border-white/10',
  };

  return (
    <span className={`inline-flex items-center px-3 py-1 text-xs font-medium rounded-full border backdrop-blur-md ${variants[variant]} ${className}`}>
      {text || children}
    </span>
  );
}
