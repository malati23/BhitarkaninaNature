export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  headingId,
  align = 'left',
  theme = 'light',
  className = '',
}) {
  const alignClasses = align === 'center' ? 'text-center mx-auto max-w-3xl' : 'text-left max-w-2xl';
  const eyebrowColor = theme === 'dark' ? 'text-gold-light' : 'text-olive';
  const titleColor = theme === 'dark' ? 'text-white' : 'text-forest-dark';
  const subtitleColor = theme === 'dark' ? 'text-cream/85' : 'text-forest-dark/75';

  return (
    <div className={`${alignClasses} ${className}`}>
      {eyebrow && (
        <p className={`eyebrow-editorial ${eyebrowColor} mb-4`}>
          <span className="inline-block h-px w-8 bg-gold" aria-hidden="true" />
          <span>{eyebrow}</span>
        </p>
      )}
      <h2 id={headingId} className={`font-serif text-display-lg font-medium ${titleColor}`}>
        {title}
      </h2>
      {subtitle && (
        <p className={`mt-5 text-base sm:text-lg leading-relaxed ${subtitleColor}`}>{subtitle}</p>
      )}
    </div>
  );
}
