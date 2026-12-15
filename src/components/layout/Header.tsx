import { useState } from 'react';
import { Phone } from 'lucide-react';
import { contactConfig } from '../../config/contact';
import { useScrollToSection } from '../../hooks/useScrollToSection';
import { Container } from '../ui/Container';
import { MobileMenu } from './MobileMenu';

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const scrollToSection = useScrollToSection();

  return (
    <header className="sticky top-0 z-40 border-b border-[#E6E9F5] bg-white/95 backdrop-blur-md shadow-[0_2px_16px_rgba(16,35,79,0.04)]">
      <Container>
        <div className="flex h-16 items-center justify-between gap-4 sm:h-[74px]">
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('#hero');
            }}
            aria-label="TeesZone Home"
            className="flex shrink-0 items-center rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10234F] focus-visible:ring-offset-2"
          >
            <img
              src="/images/teeszone-logo.png"
              alt="TeesZone — Elevate your style with custom tees"
              className="h-9 w-auto object-contain sm:h-11"
              width={196}
              height={44}
            />
          </a>

          {/* Desktop Navigation (Phone + Request a Quotation CTA) */}
          <nav
            className="hidden items-center gap-6 md:flex lg:gap-7"
            aria-label="Primary navigation"
          >
            <a
              href={contactConfig.primaryPhone.href}
              className="inline-flex items-center gap-2 rounded-md px-2 py-1.5 text-[14px] font-medium tracking-[0.01em] text-[#10234F] transition-colors duration-200 hover:text-[#A10C48] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10234F] focus-visible:ring-offset-2"
            >
              <Phone className="h-4 w-4 stroke-[1.75] text-[#10234F]" aria-hidden="true" />
              <span>{contactConfig.primaryPhone.display}</span>
            </a>

            <button
              type="button"
              onClick={() => scrollToSection('#enquiry-form', 'input[name="institutionName"]')}
              className="inline-flex min-h-[42px] items-center justify-center rounded-lg bg-[#FFD51C] px-5 py-2.5 text-[14px] font-medium text-[#10234F] shadow-[0_2px_8px_rgba(255,213,28,0.28)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#F5C800] hover:shadow-[0_6px_16px_rgba(255,213,28,0.36)] active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10234F] focus-visible:ring-offset-2"
            >
              Request a Quotation
            </button>
          </nav>

          {/* Mobile Actions: Phone icon + Yellow Hamburger button */}
          <div className="flex items-center gap-2.5 md:hidden">
            <a
              href={contactConfig.primaryPhone.href}
              aria-label={`Call TeesZone at ${contactConfig.primaryPhone.display}`}
              className="flex h-11 w-11 items-center justify-center rounded-lg text-[#10234F] transition-colors duration-200 hover:bg-[#F5F5FF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10234F]"
            >
              <Phone className="h-5 w-5 stroke-[1.75]" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation-drawer"
              className="relative flex h-11 w-11 items-center justify-center rounded-lg bg-[#FFD51C] text-[#10234F] shadow-[0_2px_8px_rgba(255,213,28,0.28)] transition-all duration-200 hover:bg-[#F5C800] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10234F] focus-visible:ring-offset-2"
            >
              <span className="sr-only">{mobileMenuOpen ? 'Close menu' : 'Open menu'}</span>
              <span className="flex h-4 w-5 flex-col justify-between" aria-hidden="true">
                <span
                  className={`block h-[2px] w-full rounded-full bg-[#10234F] transition-all duration-200 ease-out ${
                    mobileMenuOpen ? 'translate-y-[7px] rotate-45' : ''
                  }`}
                />
                <span
                  className={`block h-[2px] w-full rounded-full bg-[#10234F] transition-all duration-200 ease-out ${
                    mobileMenuOpen ? 'opacity-0' : 'opacity-100'
                  }`}
                />
                <span
                  className={`block h-[2px] w-full rounded-full bg-[#10234F] transition-all duration-200 ease-out ${
                    mobileMenuOpen ? '-translate-y-[7px] -rotate-45' : ''
                  }`}
                />
              </span>
            </button>
          </div>
        </div>
      </Container>

      <MobileMenu
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        onNavigate={scrollToSection}
      />
    </header>
  );
}
