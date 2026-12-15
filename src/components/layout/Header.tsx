import { Phone } from 'lucide-react';
import { contactConfig } from '../../config/contact';
import { useScrollToSection } from '../../hooks/useScrollToSection';
import { Container } from '../ui/Container';

export function Header() {
  const scrollToSection = useScrollToSection();

  return (
    <header className="sticky top-0 z-40 border-b border-[#E6E9F5] bg-white/95 backdrop-blur-md shadow-[0_2px_16px_rgba(16,35,79,0.04)]">
      <Container>
        <div className="flex h-16 items-center justify-between gap-2 sm:h-[74px] sm:gap-4">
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
              className="h-8 w-auto object-contain min-[375px]:h-9 sm:h-11"
              width={196}
              height={44}
            />
          </a>

          {/* Navigation (Phone + Request a Quotation CTA — no hamburger menu on mobile) */}
          <nav
            className="flex items-center gap-2 sm:gap-5 lg:gap-7"
            aria-label="Primary navigation"
          >
            <a
              href={contactConfig.primaryPhone.href}
              aria-label={`Call TeesZone at ${contactConfig.primaryPhone.display}`}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-md px-2 py-1.5 text-[14px] font-medium tracking-[0.01em] text-[#10234F] transition-colors duration-200 hover:text-[#A10C48] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10234F] focus-visible:ring-offset-2"
            >
              <Phone className="h-4 w-4 stroke-[1.75] text-[#10234F]" aria-hidden="true" />
              <span className="hidden sm:inline">{contactConfig.primaryPhone.display}</span>
            </a>

            <button
              type="button"
              onClick={() => scrollToSection('#enquiry-form', 'input[name="institutionName"]')}
              className="inline-flex min-h-[40px] items-center justify-center whitespace-nowrap rounded-lg bg-[#FFD51C] px-3 py-2 text-[12px] font-medium text-[#10234F] shadow-[0_2px_8px_rgba(255,213,28,0.28)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#F5C800] hover:shadow-[0_6px_16px_rgba(255,213,28,0.36)] active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10234F] focus-visible:ring-offset-2 min-[375px]:px-3.5 min-[375px]:text-[13px] sm:min-h-[42px] sm:px-5 sm:py-2.5 sm:text-[14px]"
            >
              Request a Quotation
            </button>
          </nav>
        </div>
      </Container>
    </header>
  );
}
