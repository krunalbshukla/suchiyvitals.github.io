import { BRAND_INFO } from '../data/brand';
import { BrandMark } from './BrandMark';

export function Footer() {
  return (
    <footer className="bg-forest text-ivory border-t border-ivory/10 py-14">
      <div className="max-w-[1320px] mx-auto px-6 sm:px-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
        <div className="flex items-center gap-3.5">
          <BrandMark size={28} variant="gold" />
          <div>
            <p className="font-serif text-lg text-ivory">{BRAND_INFO.legalName}</p>
            <p className="text-xs text-ivory/65">{BRAND_INFO.slogan}</p>
          </div>
        </div>

        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap items-center gap-x-7 gap-y-2 text-xs text-ivory/80"
        >
          <a href="#about" className="hover:text-saffron-bright transition-colors">
            About
          </a>
          <a href="#products" className="hover:text-saffron-bright transition-colors">
            Products
          </a>
          <a href="#transparency" className="hover:text-saffron-bright transition-colors">
            Transparency
          </a>
          <a href="#serve" className="hover:text-saffron-bright transition-colors">
            Partners
          </a>
          <a href="#faq" className="hover:text-saffron-bright transition-colors">
            FAQ
          </a>
          <a href="#contact" className="hover:text-saffron-bright transition-colors">
            Contact
          </a>
        </nav>

        <p className="text-xs text-ivory/65 leading-relaxed md:text-right">
          &copy; {BRAND_INFO.legalName}. All rights reserved.
          <br />
          {BRAND_INFO.domain}
        </p>
      </div>
    </footer>
  );
}
