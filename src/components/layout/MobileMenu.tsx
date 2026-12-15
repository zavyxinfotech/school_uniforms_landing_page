import { useEffect } from 'react';
import { ArrowRight, Phone, X } from 'lucide-react';
import { contactConfig } from '../../config/contact';

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (href: string, focusSelector?: string) => void;
}

export function MobileMenu({ isOpen, onClose, onNavigate }: MobileMenuProps) {
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  return (
    <div
      id="mobile-navigation-drawer"
      className={`fixed inset-0 z-50 md:hidden transition-opacity duration-250 ${
        isOpen ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
      }`}
      role="dialog"
      aria-modal="true"
      aria-hidden={!isOpen}
      aria-label="Mobile navigation menu"
    >
      <div
        className="fixed inset-0 bg-[#10234F]/40 backdrop-blur-[2px]"
        onClick={onClose}
        aria-hidden="true"
      />
      <div
        className={`fixed inset-y-0 right-0 flex w-full max-w-xs flex-col bg-white p-5 shadow-2xl transition-transform duration-300 ease-out ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between border-b border-[#E6E9F5] pb-4">
          <img
            src="/images/teeszone-logo.png"
            alt="TeesZone — Elevate your style with custom tees"
            className="h-9 w-auto object-contain"
            width={160}
            height={36}
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close navigation menu"
            className="flex h-11 w-11 items-center justify-center rounded-lg text-[#10234F] transition-colors hover:bg-[#F5F5FF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10234F]"
          >
            <X className="h-5 w-5 stroke-[1.75]" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-6 flex flex-col gap-3">
          <a
            href={contactConfig.primaryPhone.href}
            className="flex min-h-[46px] items-center gap-3 rounded-lg border border-[#CBD3E6] px-4 py-2.5 text-[15px] font-medium text-[#10234F] transition-colors hover:bg-[#F5F5FF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10234F]"
          >
            <Phone className="h-4 w-4 stroke-[1.75] text-[#10234F]" aria-hidden="true" />
            <span>{contactConfig.primaryPhone.display}</span>
          </a>

          <button
            type="button"
            onClick={() => {
              onClose();
              onNavigate('#enquiry-form', 'input[name="institutionName"]');
            }}
            className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-lg bg-[#FFD51C] px-5 py-3 text-[15px] font-medium text-[#10234F] shadow-[0_2px_10px_rgba(255,213,28,0.3)] transition-all duration-200 hover:bg-[#F5C800] active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10234F]"
          >
            <span>Request a Quotation</span>
            <ArrowRight className="h-4 w-4 stroke-[1.75]" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => {
              onClose();
              onNavigate('#solutions');
            }}
            className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-lg border border-[#CBD3E6] bg-white px-5 py-3 text-[15px] font-medium text-[#10234F] transition-colors duration-200 hover:bg-[#F5F5FF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10234F]"
          >
            <span>Explore Our Solutions</span>
            <ArrowRight className="h-4 w-4 stroke-[1.75]" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
