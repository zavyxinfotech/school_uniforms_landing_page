import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { contactConfig } from '../../config/contact';
import { cn } from '../../lib/utils';

export function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 480);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible) return null;

  const hasWhatsApp = Boolean(contactConfig.whatsappNumber);

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Back to top"
      className={cn(
        'fixed right-5 z-40 flex h-11 w-11 items-center justify-center rounded-full border border-border bg-surface text-primary shadow-card transition-all duration-200 hover:border-primary hover:bg-primary hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary sm:right-6',
        hasWhatsApp ? 'bottom-20 sm:bottom-24' : 'bottom-5 sm:bottom-6'
      )}
    >
      <ArrowUp className="h-5 w-5" aria-hidden="true" />
    </button>
  );
}
