import { useIntersectionObserver } from '@/hooks/useIntersectionObserver';

export function RevealOnScroll({
  children,
  className = '',
  delayMs = 0,
  as: Component = 'div',
}) {
  const { ref, isVisible } = useIntersectionObserver();

  return (
    <Component
      ref={ref}
      style={{ transitionDelay: isVisible ? `${delayMs}ms` : '0ms' }}
      className={`${isVisible ? 'reveal-visible' : 'reveal-hidden'} ${className}`}
    >
      {children}
    </Component>
  );
}
