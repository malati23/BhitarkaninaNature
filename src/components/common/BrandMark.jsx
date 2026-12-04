export function BrandMark({ isLight = false }) {
  return (
    <span className="inline-flex items-center gap-3 group">
      <span
        className={`inline-flex items-center justify-center overflow-hidden p-1 transition-all duration-300 ${
          isLight
            ? 'bg-white/95 border border-gold/50'
            : 'bg-white border border-forest/15'
        }`}
      >
        <img
          src="/images/logo.png"
          alt="Bhitarkanika National Park & Mangrove Sanctuary emblem"
          width={96}
          height={64}
          className="h-9 sm:h-10 w-auto object-contain transition-transform duration-500 ease-editorial group-hover:scale-105"
        />
      </span>

      <span className="flex flex-col leading-none">
        <span
          className={`font-serif text-base sm:text-xl font-semibold uppercase tracking-[0.12em] sm:tracking-[0.15em] transition-colors duration-300 ${
            isLight ? 'text-white' : 'text-forest-dark'
          }`}
        >
          Bhitarkanika
        </span>
        <span
          className={`mt-1 text-[8px] sm:text-[9px] font-medium uppercase tracking-[0.16em] sm:tracking-[0.26em] transition-colors duration-300 ${
            isLight ? 'text-gold-light' : 'text-olive'
          }`}
        >
          Odisha Mangrove Sanctuary
        </span>
      </span>
    </span>
  );
}
