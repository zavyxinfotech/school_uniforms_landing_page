import { useEffect, useRef, useState } from 'react';
import { Container } from '../ui/Container';
import { HeroContent } from './hero/HeroContent';
import { HeroDecorations } from './hero/HeroDecorations';
import { HeroImage } from './hero/HeroImage';

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isRevealed, setIsRevealed] = useState(() => {
    if (typeof window === 'undefined') return true;
    return (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      typeof IntersectionObserver === 'undefined'
    );
  });

  useEffect(() => {
    if (isRevealed) return;
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setIsRevealed(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [isRevealed]);

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative overflow-hidden bg-[#F4F3FF] pb-8 sm:pb-10 lg:pb-0"
    >
      <HeroDecorations />

      {/* Desktop Right-Half Curved Image + Mobile Top Curved Image */}
      <div className="relative lg:min-h-[580px] xl:min-h-[600px]">
        <HeroImage />

        <Container className="relative z-10 pt-5 pb-4 sm:pt-7 sm:pb-6 lg:py-16 xl:py-20">
          <div className="lg:w-[50%] xl:w-[49%]">
            <HeroContent isRevealed={isRevealed} />
          </div>
        </Container>
      </div>
    </section>
  );
}
