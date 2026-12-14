import { useEffect } from 'react';
import { Phone, X } from 'lucide-react';
import { contactConfig } from '../../config/contact';
import { headerNavLinks } from '../../config/navigation';
import { Button } from '../ui/Button';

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

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 md:hidden"
      role="dialog"
      aria-modal="true"
      aria-label="Mobile navigation menu"
    >
      <div
        className="fixed inset-0 bg-primary-dark/60 backdrop-blur-[2px]"
        onClick={onClose}
        aria-hidden="true"
      />
      <div className="fixed inset-y-0 right-0 flex w-full max-w-xs flex-col bg-surface p-5 shadow-2xl">
        <div className="flex items-center justify-between border-b border-border pb-4">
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
            className="flex h-11 w-11 items-center justify-center rounded-lg text-primary hover:bg-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <X className="h-6 w-6" aria-hidden="true" />
          </button>
        </div>

        <nav className="mt-6 flex flex-col gap-2" aria-label="Mobile primary navigation">
          {headerNavLinks.map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={() => {
                onClose();
                onNavigate(item.href);
              }}
              className="flex min-h-[44px] items-center rounded-lg px-3 py-2.5 text-left text-base font-semibold text-primary transition-colors hover:bg-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="mt-6 space-y-3 border-t border-border pt-6">
          <a
            href={contactConfig.primaryPhone.href}
            className="flex min-h-[44px] items-center gap-2.5 rounded-lg border border-border px-3.5 py-2.5 text-sm font-semibold text-primary transition-colors hover:bg-background"
          >
            <Phone className="h-4 w-4 text-primary-light" aria-hidden="true" />
            <span>{contactConfig.primaryPhone.display}</span>
          </a>

          <Button
            variant="primary"
            size="md"
            className="w-full"
            onClick={() => {
              onClose();
              onNavigate('#enquiry-form', 'input[name="institutionName"]');
            }}
          >
            Request a Quotation
          </Button>
        </div>
      </div>
    </div>
  );
}
