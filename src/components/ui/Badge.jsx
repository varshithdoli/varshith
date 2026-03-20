export default function Badge({ children, variant = 'primary', className = '' }) {
  const variants = {
    primary: 'bg-primary/15 text-primary-light border-primary/30',
    secondary: 'bg-secondary/15 text-secondary-light border-secondary/30',
    neutral: 'bg-bg-card-hover text-text-secondary border-border',
  };

  return (
    <span className={`inline-flex items-center px-3 py-1 text-xs font-medium rounded-full border ${variants[variant]} ${className}`}>
      {children}
    </span>
  );
}
