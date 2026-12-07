import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

export function WelcomeSplash() {
  const [visible, setVisible] = useState(true);
  const prefersReducedMotion = useReducedMotion();
  const navigate = useNavigate();
  const { pathname } = useLocation();

  useEffect(() => {
    if (pathname !== '/') {
      navigate('/', { replace: true });
    }
    // Only redirect to home on initial page load / refresh
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const duration = prefersReducedMotion ? 900 : 2400;
    const timer = window.setTimeout(() => {
      setVisible(false);
    }, duration);
    return () => window.clearTimeout(timer);
  }, [prefersReducedMotion]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="welcome-splash"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            y: prefersReducedMotion ? 0 : -18,
            transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
          }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-forest-dark px-6 text-center text-cream"
          role="dialog"
          aria-label="Welcome to Bhitarkanika"
        >
          {/* Wildlife & mangrove nature background */}
          <motion.div
            aria-hidden="true"
            initial={prefersReducedMotion ? false : { scale: 1.08, opacity: 0.45 }}
            animate={{ scale: 1, opacity: 0.78 }}
            transition={{ duration: 2.2, ease: 'easeOut' }}
            className="pointer-events-none absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: "url('/images/optimized/gallery-mangrove-creek-1920.webp')",
            }}
          />

          {/* Sunlit forest gradient & luminous color light effects */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-b from-forest-dark/55 via-emerald-950/35 to-forest-dark/85"
          />
          <motion.div
            aria-hidden="true"
            animate={
              prefersReducedMotion
                ? undefined
                : { opacity: [0.45, 0.8, 0.45], scale: [1, 1.12, 1] }
            }
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            className="pointer-events-none absolute -top-24 left-1/4 h-96 w-96 rounded-full bg-amber-400/25 blur-3xl"
          />
          <motion.div
            aria-hidden="true"
            animate={
              prefersReducedMotion
                ? undefined
                : { opacity: [0.35, 0.7, 0.35], scale: [1.05, 0.95, 1.05] }
            }
            transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
            className="pointer-events-none absolute -bottom-24 right-1/4 h-96 w-96 rounded-full bg-emerald-400/20 blur-3xl"
          />

          {/* Luminous glassmorphic center card */}
          <div className="relative z-10 flex max-w-2xl flex-col items-center rounded-sm border border-gold/30 bg-forest-dark/45 px-8 py-12 shadow-[0_24px_80px_rgba(0,0,0,0.55)] backdrop-blur-md sm:px-14 sm:py-14">
            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-[11px] font-semibold uppercase tracking-[0.3em] text-gold"
            >
              Kendrapara · Odisha · Nature Resort
            </motion.p>

            <motion.div
              initial={prefersReducedMotion ? false : { scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="my-5 h-px w-20 origin-center bg-gold/60"
            />

            <motion.h1
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="font-serif text-3xl font-medium tracking-tight text-cream sm:text-5xl md:text-6xl"
            >
              Welcome to Bhitarkanika Nature Resort
            </motion.h1>

            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.45 }}
              className="mt-4 max-w-md text-sm leading-relaxed text-cream/75 sm:text-base"
            >
              Where tranquil luxury, lush gardens, and warm Odia hospitality meet.
            </motion.p>

            {/* Progress bar */}
            <div className="mt-8 h-[2px] w-40 overflow-hidden rounded-full bg-cream/15">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{
                  duration: prefersReducedMotion ? 0.8 : 2.1,
                  ease: 'easeInOut',
                }}
                className="h-full w-full origin-left bg-gold"
              />
            </div>

            <button
              type="button"
              onClick={() => setVisible(false)}
              className="mt-6 text-[11px] font-medium uppercase tracking-[0.22em] text-cream/55 transition-colors hover:text-gold"
            >
              Enter Sanctuary →
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
