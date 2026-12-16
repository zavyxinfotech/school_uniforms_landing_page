import { useEffect, useRef, useState } from 'react';
import { SchoolEnquiryForm } from '../forms/SchoolEnquiryForm';
import { Container } from '../ui/Container';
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
      className="scroll-mt-20 bg-[#F3F3FF] py-14 sm:py-16 lg:py-20"
    >
      <Container>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-stretch lg:gap-0 lg:overflow-hidden lg:rounded-[24px] lg:bg-white lg:shadow-[0_20px_60px_rgba(9,38,90,0.08)]">
          <div className="lg:w-[38%] lg:shrink-0">
            <PromotionalPanel isVisible={isVisible} />
          </div>
          <div className="lg:w-[62%] lg:flex-1">
            <SchoolEnquiryForm isVisible={isVisible} />
          </div>
        </div>
      </Container>
    </section>
  );
}
