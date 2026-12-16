import { useEffect, useRef, useState } from 'react';
import { SchoolEnquiryForm } from '../forms/SchoolEnquiryForm';
import { PromotionalPanel } from './quotation/PromotionalPanel';

export function EnquirySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(() => {
    if (typeof window === 'undefined') return true;
    return (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      typeof IntersectionObserver === 'undefined'
    );
  });

  useEffect(() => {
    if (isVisible) return;
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [isVisible]);

  return (
    <section
      ref={sectionRef}
      id="enquiry-form"
      aria-label="Academic year campaign and quotation enquiry"
      className="w-full scroll-mt-20 border-b border-[#DDE1EC] bg-white"
    >
      <div className="flex w-full flex-col lg:flex-row lg:items-stretch">
        <div className="w-full lg:w-[38%] lg:shrink-0">
          <PromotionalPanel isVisible={isVisible} />
        </div>
        <div className="w-full lg:w-[62%] lg:flex-1">
          <SchoolEnquiryForm isVisible={isVisible} />
        </div>
      </div>
    </section>
  );
}
