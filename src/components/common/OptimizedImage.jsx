/**
 * Responsive <picture> image component serving AVIF and WebP with JPEG fallback,
 * lazy loading by default, and priority hints for above-the-fold LCP imagery.
 */
export function OptimizedImage({
  basePath,
  alt,
  sizes = '100vw',
  width = 1376,
  height = 768,
  priority = false,
  className = '',
  pictureClassName = 'block w-full h-full',
  imgProps = {},
}) {
  const widths = [640, 1280, 1920];
  const avifSrcSet = widths.map((w) => `${basePath}-${w}.avif ${w}w`).join(', ');
  const webpSrcSet = widths.map((w) => `${basePath}-${w}.webp ${w}w`).join(', ');
  const fallbackSrc = `${basePath}-1280.jpg`;

  return (
    <picture className={pictureClassName}>
      <source type="image/avif" srcSet={avifSrcSet} sizes={sizes} />
      <source type="image/webp" srcSet={webpSrcSet} sizes={sizes} />
      <img
        src={fallbackSrc}
        alt={alt}
        width={width}
        height={height}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        fetchPriority={priority ? 'high' : 'auto'}
        className={className}
        {...imgProps}
      />
    </picture>
  );
}
