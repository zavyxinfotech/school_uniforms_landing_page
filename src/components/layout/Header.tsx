import { useEffect, useState } from 'react';
import { Phone } from 'lucide-react';
import { contactConfig } from '../../config/contact';
import { useScrollToSection } from '../../hooks/useScrollToSection';
import { Container } from '../ui/Container';

export function Header() {
  const scrollToSection = useScrollToSection();
  const [isScrolled, setIsScrolled] = useState(false);

  const whatsappNumber = contactConfig.whatsappNumber || '917550067704';
  const whatsappHref = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    contactConfig.whatsappPrefill
  )}`;

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 36);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
        isScrolled ? 'bg-[#F4F3FF]/88 backdrop-blur-md' : 'bg-transparent'
      }`}
    >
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

          {/* Mobile Navigation (Borderless, background-free Phone + WhatsApp outline icons) */}
          <nav
            className="flex items-center gap-3 md:hidden"
            aria-label="Mobile quick contact"
          >
            <a
              href={contactConfig.primaryPhone.href}
              aria-label={`Call TeesZone at ${contactConfig.primaryPhone.display}`}
              className="inline-flex min-h-[44px] min-w-[40px] items-center justify-center text-[#10234F] transition-transform duration-200 hover:scale-105 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10234F]"
            >
              <Phone
                className="animate-phone-ring h-[21px] w-[21px] stroke-[1.7]"
                aria-hidden="true"
              />
            </a>

            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat with TeesZone on WhatsApp"
              className="inline-flex min-h-[44px] min-w-[40px] items-center justify-center text-[#10234F] transition-transform duration-200 hover:scale-105 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10234F]"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="animate-whatsapp-icon-pulse h-[22px] w-[22px]"
                aria-hidden="true"
              >
                <path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21" />
                <path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1" />
              </svg>
            </a>
          </nav>
        </div>
      </Container>
    </header>
  );
}
