import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BRAND_INFO } from '../data/brand';
import { BrandMark } from './BrandMark';

interface NavbarProps {
  onContactClick: () => void;
}

const NAV_ITEMS = [
  { label: 'About', href: '#about' },
  { label: 'Products', href: '#products' },
  { label: 'Transparency', href: '#transparency' },
  { label: 'Partners', href: '#serve' },
  { label: 'FAQ', href: '#faq' },
] as const;

export function Navbar({ onContactClick }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleMobileNav = () => {
    setMobileOpen(false);
  };

  const handlePrimaryAction = () => {
    setMobileOpen(false);
    onContactClick();
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
        scrolled || mobileOpen
          ? 'bg-forest/95 backdrop-blur-md border-b border-ivory/10'
          : 'bg-forest/25 border-b border-transparent'
      }`}
    >
      <div className="max-w-[1320px] mx-auto h-16 lg:h-[74px] px-6 sm:px-10 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#home"
          className="flex items-center gap-3 whitespace-nowrap shrink-0 text-ivory hover:opacity-90 transition-opacity"
        >
          <BrandMark size={28} variant="gold" />
          <span className="font-serif text-[1.3rem] font-medium tracking-wide whitespace-nowrap">
            {BRAND_INFO.shortName}
          </span>
        </a>

        {/* Zone 2: 5 concise single-line text links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-8"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-normal text-ivory/85 hover:text-saffron-bright border-b border-transparent hover:border-saffron-bright/60 py-1 transition-colors whitespace-nowrap shrink-0"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action + mobile trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={handlePrimaryAction}
            className="hidden md:inline-flex items-center justify-center px-5 py-2.5 text-sm font-medium bg-ivory text-forest hover:bg-saffron-bright transition-colors rounded-[2px] whitespace-nowrap shrink-0 cursor-pointer"
          >
            Get in Touch
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 text-ivory hover:text-saffron-bright transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="md:hidden bg-forest border-t border-ivory/10 px-6 py-4 flex flex-col gap-1"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={handleMobileNav}
              className="min-h-[44px] flex items-center text-base text-ivory/90 hover:text-saffron-bright border-b border-ivory/10 transition-colors"
            >
              {item.label}
            </a>
          ))}
          <button
            type="button"
            onClick={handlePrimaryAction}
            className="mt-4 min-h-[44px] w-full flex items-center justify-center px-5 py-2.5 text-sm font-medium bg-ivory text-forest hover:bg-saffron-bright transition-colors rounded-[2px] cursor-pointer"
          >
            Get in Touch
          </button>
        </nav>
      )}
    </header>
  );
}
