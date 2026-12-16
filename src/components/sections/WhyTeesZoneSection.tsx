import { useEffect, useRef, useState } from 'react';
import { Container } from '../ui/Container';
import { BenefitsTimeline } from './why-choose/BenefitsTimeline';
import { StudentVisual } from './why-choose/StudentVisual';
import { WhyChooseContent } from './why-choose/WhyChooseContent';

export function WhyTeesZoneSection() {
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
      { threshold: 0.14 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [isVisible]);

  return (
    <section
      ref={sectionRef}
      id="why-teeszone"
      className="relative scroll-mt-20 overflow-hidden bg-[#F4F3FF] py-10 sm:py-12 lg:py-16"
    >
      {/* Subtle upper-right soft lavender ambient tint (no bottom waves) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-[420px] w-[420px] rounded-full bg-[#E9E8FF]/65 blur-3xl"
      />

      <Container className="relative z-10">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-8 xl:gap-10">
          {/* Left Column: Shared Organic Student Visual */}
          <div className="lg:col-span-4">
            <StudentVisual isVisible={isVisible} />
          </div>

          {/* Center Column: Eyebrow + Lightweight Heading + Yellow Underline */}
          <div className="lg:col-span-4 lg:pl-2">
            <WhyChooseContent isVisible={isVisible} />
          </div>

          {/* Right Column: 5-Item Vertical Timeline */}
          <div className="lg:col-span-4">
            <BenefitsTimeline isVisible={isVisible} />
          </div>
        </div>
      </Container>
    </section>
  );
}
