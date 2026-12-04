import { useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { X, ArrowUpRight } from 'lucide-react';
import { BrandMark } from '@/components/common/BrandMark';
import { Button } from '@/components/common/Button';
import { PRIMARY_NAV_LINKS } from '@/data/navigation';

export function MobileDrawer({ isOpen, onClose }) {
  useEffect(() => {
    if (!isOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          id="mobile-navigation-drawer"
          className="fixed inset-0 z-50 lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 bg-forest-dark/70 backdrop-blur-sm"
            onClick={onClose}
            aria-hidden="true"
          />

          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-y-0 right-0 flex w-full max-w-sm flex-col justify-between bg-forest-dark p-7 text-white overflow-y-auto"
          >
            <div>
              <div className="flex items-center justify-between border-b border-white/15 pb-6">
                <NavLink to="/" onClick={onClose} aria-label="Bhitarkanika Home">
                  <BrandMark isLight />
                </NavLink>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close navigation menu"
                  className="flex h-10 w-10 items-center justify-center border border-white/25 text-white transition-colors hover:border-gold hover:text-gold"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <nav aria-label="Mobile primary navigation" className="mt-10">
                <ul className="space-y-1">
                  {PRIMARY_NAV_LINKS.map((link) => (
                    <li key={link.to}>
                      <NavLink
                        to={link.to}
                        end={link.to === '/'}
                        onClick={onClose}
                        className={({ isActive }) =>
                          `flex items-center justify-between border-b border-white/10 py-4 font-serif text-2xl tracking-wide transition-colors ${
                            isActive ? 'text-gold' : 'text-white/90 hover:text-gold-light'
                          }`
                        }
                      >
                        <span>{link.label}</span>
                        <ArrowUpRight className="h-4 w-4 opacity-60" aria-hidden="true" />
                      </NavLink>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>

            <div className="mt-10 space-y-6 pt-6">
              <div className="space-y-1 text-xs uppercase tracking-[0.2em] text-white/65">
                <p>Kendrapara District, Odisha</p>
                <p className="text-gold-light">Best Season: October — March</p>
              </div>

              <Button to="/contact" variant="gold" size="lg" className="w-full" onClick={onClose}>
                Plan Your Visit
              </Button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
