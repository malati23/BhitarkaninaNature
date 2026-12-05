import { useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu } from 'lucide-react';
import { BrandMark } from '@/components/common/BrandMark';
import { Button } from '@/components/common/Button';
import { Container } from '@/components/common/Container';
import { MobileDrawer } from '@/components/layout/MobileDrawer';
import { PRIMARY_NAV_LINKS } from '@/data/navigation';
import { useScrollPosition } from '@/hooks/useScrollPosition';

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { isScrolled } = useScrollPosition(48);
  const { pathname } = useLocation();

  const isHomePage = pathname === '/';
  const isTransparent = isHomePage && !isScrolled;

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-500 ease-editorial ${
          isTransparent
            ? 'bg-transparent text-white py-5 sm:py-6'
            : 'bg-cream/95 text-forest-dark backdrop-blur-md border-b border-forest/10 py-3.5 sm:py-4'
        }`}
      >
        <Container className="flex items-center justify-between gap-6">
          <Link
            to="/"
            className="shrink-0 flex items-center"
            aria-label="Bhitarkanika Nature Resort — Home"
          >
            <img
              src="/images/logo.jpg"
              alt="Bhitarkanika Nature Resort"
              className="h-12 sm:h-14 w-auto rounded-sm object-contain shadow-sm"
            />
          </Link>

          <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-4 xl:gap-7">
            {PRIMARY_NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) => {
                  const base =
                    'relative py-1.5 text-[11px] xl:text-[12px] font-medium uppercase tracking-[0.15em] xl:tracking-[0.18em] transition-colors duration-300 whitespace-nowrap';
                  if (isTransparent) {
                    return `${base} ${
                      isActive
                        ? 'text-gold-light after:absolute after:inset-x-0 after:bottom-0 after:h-px after:bg-gold-light'
                        : 'text-white/90 hover:text-gold-light'
                    }`;
                  }
                  return `${base} ${
                    isActive
                      ? 'text-forest font-semibold after:absolute after:inset-x-0 after:bottom-0 after:h-px after:bg-gold'
                      : 'text-forest-dark/80 hover:text-forest'
                  }`;
                }}
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <a
              href="tel:+918328898151"
              className={`hidden sm:inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold tracking-[0.12em] border transition-colors duration-300 ${
                isTransparent
                  ? 'border-white/40 text-white hover:border-gold hover:text-gold-light'
                  : 'border-forest/25 text-forest-dark hover:bg-forest-dark hover:text-cream'
              }`}
            >
              <span>+91 83288 98151</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label="Open navigation menu"
              className={`inline-flex h-10 w-10 items-center justify-center border transition-colors lg:hidden ${
                isTransparent
                  ? 'border-white/40 text-white hover:border-gold-light hover:text-gold-light'
                  : 'border-forest/25 text-forest-dark hover:border-forest'
              }`}
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </Container>
      </header>

      <MobileDrawer isOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
}
