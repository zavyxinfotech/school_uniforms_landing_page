import { useState } from 'react';
import { Menu, Phone } from 'lucide-react';
import { contactConfig } from '../../config/contact';
import { headerNavLinks } from '../../config/navigation';
import { useScrollToSection } from '../../hooks/useScrollToSection';
import { Button } from '../ui/Button';
import { Container } from '../ui/Container';
import { MobileMenu } from './MobileMenu';

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const scrollToSection = useScrollToSection();

  return (
    <header className="sticky top-0 z-40 border-b border-border/80 bg-surface/95 shadow-header backdrop-blur-sm">
      <Container>
        <div className="flex h-16 items-center justify-between gap-4 sm:h-[72px]">
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('#hero');
            }}
            aria-label="TeesZone Home"
            className="flex shrink-0 items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 rounded-md"
          >
            <img
              src="/images/teeszone-logo.png"
              alt="TeesZone — Elevate your style with custom tees"
              className="h-9 w-auto object-contain sm:h-11"
              width={196}
              height={44}
            />
          </a>

          <nav
            className="hidden items-center gap-6 md:flex lg:gap-8"
            aria-label="Primary navigation"
          >
            {headerNavLinks.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(item.href);
                }}
                className="text-sm font-semibold text-ink transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 rounded px-1 py-1"
              >
                {item.label}
              </a>
            ))}

            <a
              href={contactConfig.primaryPhone.href}
              className="inline-flex items-center gap-2 text-sm font-bold text-primary transition-colors hover:text-primary-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 rounded px-1 py-1"
            >
              <Phone className="h-4 w-4 text-primary" aria-hidden="true" />
              <span>{contactConfig.primaryPhone.display}</span>
            </a>

            <Button
              variant="primary"
              size="sm"
              onClick={() => scrollToSection('#enquiry-form', 'input[name="institutionName"]')}
            >
              Request a Quotation
            </Button>
          </nav>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={mobileMenuOpen}
            className="flex h-11 w-11 items-center justify-center rounded-lg border border-border text-primary transition-colors hover:bg-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary md:hidden"
          >
            <Menu className="h-6 w-6" aria-hidden="true" />
          </button>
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
