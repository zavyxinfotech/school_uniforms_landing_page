import { Phone } from 'lucide-react';
import { contactConfig } from '../../config/contact';
import { useScrollToSection } from '../../hooks/useScrollToSection';
import { Container } from '../ui/Container';

export function Header() {
  const scrollToSection = useScrollToSection();

  return (
    <header className="sticky top-0 z-40 border-b border-[#E3E6F5] bg-[#F4F3FF] shadow-[0_2px_12px_rgba(16,35,79,0.05)]">
      <Container>
        <div className="flex h-16 items-center justify-between gap-2 sm:h-[74px] sm:gap-4">
          <a
            href="#hero-video"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('#hero-video');
            }}
            aria-label="TeesZone Home"
            className="flex shrink-0 items-center rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10234F] focus-visible:ring-offset-2"
          >
            <img
              src="/images/teeszone-logo.png"
              alt="TeesZone — Elevate your style with custom tees"
              className="h-8 w-auto object-contain min-[375px]:h-9 sm:h-11"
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
              className="inline-flex items-center gap-2 rounded-md px-2 py-1.5 text-[14.5px] font-medium tracking-[0.01em] text-[#10234F] transition-colors duration-200 hover:text-[#A10C48] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10234F] focus-visible:ring-offset-2"
            >
              <Phone className="h-4 w-4 stroke-[1.75] text-[#10234F]" aria-hidden="true" />
              <span>{contactConfig.primaryPhone.display}</span>
            </a>

            <button
              type="button"
              onClick={() => scrollToSection('#enquiry-form', 'input[name="institutionName"]')}
              className="inline-flex min-h-[42px] items-center justify-center whitespace-nowrap rounded-lg bg-[#FFD51C] px-5 py-2.5 text-[14px] font-medium text-[#10234F] shadow-[0_2px_8px_rgba(255,213,28,0.28)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#F5C800] hover:shadow-[0_6px_16px_rgba(255,213,28,0.36)] active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10234F] focus-visible:ring-offset-2"
            >
              Request a Quotation
            </button>
          </nav>

          {/* Mobile Navigation (Phone icon only — WhatsApp icon hidden on mobile) */}
          <nav
            className="flex items-center md:hidden"
            aria-label="Mobile quick contact"
          >
            <a
              href={contactConfig.primaryPhone.href}
              aria-label={`Call TeesZone at ${contactConfig.primaryPhone.display}`}
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-end text-[#10234F] transition-transform duration-200 hover:scale-105 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10234F]"
            >
              <Phone className="h-[21px] w-[21px] stroke-[1.7]" aria-hidden="true" />
            </a>
          </nav>
        </div>
      </Container>
    </header>
  );
}
