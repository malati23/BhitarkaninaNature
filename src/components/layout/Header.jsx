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
            className="shrink-0"
            aria-label="Bhitarkanika National Park — Home"
          >
            <BrandMark isLight={isTransparent} />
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
            <Button
              to="/contact#enquiry-form"
              variant={isTransparent ? 'outlineLight' : 'forest'}
              size="sm"
              className="hidden sm:inline-flex"
            >
              Plan Your Visit
            </Button>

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
