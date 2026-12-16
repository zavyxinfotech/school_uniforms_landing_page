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
      className="scroll-mt-20 bg-[#F3F3FF] py-8 sm:py-10 lg:py-10"
    >
      <Container>
        <div className="flex flex-col gap-5 lg:flex-row lg:items-stretch lg:gap-0">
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
