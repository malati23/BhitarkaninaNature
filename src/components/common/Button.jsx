import { Link } from 'react-router-dom';

const VARIANT_CLASSES = {
  forest:
    'bg-forest text-white border border-forest hover:bg-forest-dark hover:border-forest-dark',
  gold:
    'bg-gold text-forest-dark border border-gold hover:bg-gold-light hover:border-gold-light',
  outlineLight:
    'bg-transparent text-white border border-white/60 hover:bg-white hover:text-forest-dark hover:border-white',
  outlineDark:
    'bg-transparent text-forest-dark border border-forest/35 hover:bg-forest hover:text-white hover:border-forest',
};

const SIZE_CLASSES = {
  sm: 'px-5 py-2.5 text-xs tracking-[0.16em]',
  md: 'px-7 py-3.5 text-xs tracking-[0.18em]',
  lg: 'px-8 py-4 text-xs sm:text-[13px] tracking-[0.18em]',
};

export function Button({
  children,
  to,
  href,
  variant = 'forest',
  size = 'md',
  className = '',
  ...props
}) {
  const classes = `inline-flex items-center justify-center gap-3 font-sans font-semibold uppercase transition-all duration-300 ease-editorial focus-visible:outline-none ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} ${className}`;

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {children}
      </a>
    );
  }

  return (
    <button type="button" className={classes} {...props}>
      {children}
    </button>
  );
}
