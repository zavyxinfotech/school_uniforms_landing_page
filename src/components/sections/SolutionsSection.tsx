import { useEffect, useRef, useState } from 'react';
import { solutionsData } from '../../data/solutions';
import { Container } from '../ui/Container';
import { SolutionItemCard } from './solutions/SolutionItemCard';
import { SolutionsBackground } from './solutions/SolutionsBackground';

export function SolutionsSection() {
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
      { threshold: 0.12 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [isVisible]);

  return (
    <section
      ref={sectionRef}
      id="solutions"
      className="relative scroll-mt-20 overflow-hidden bg-[#F6F6FF] py-14 sm:py-16 lg:py-24"
    >
      <SolutionsBackground />

      <Container className="relative z-10">
        {/* Centered Editorial Heading */}
        <div
          className={`mx-auto max-w-[680px] text-center transition-all duration-700 ease-out ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-5 opacity-0'
          }`}
        >
          <h2 className="relative inline-block text-[26px] font-light leading-[1.24] tracking-[-0.02em] text-[#10234F] sm:text-[34px] lg:text-[40px] lg:leading-[1.2]">
            <span>Complete School Apparel Solutions</span>
            <br />
            <span className="relative inline-block">
              Under One Roof
              {/* Subtle hand-drawn yellow curved underline */}
              <svg
                aria-hidden="true"
                viewBox="0 0 260 14"
                fill="none"
                preserveAspectRatio="none"
                className="pointer-events-none absolute -bottom-2 left-1/2 h-2.5 w-[88%] -translate-x-1/2 sm:-bottom-2.5 sm:h-3"
              >
                <path
                  d="M 4 10 C 82 3, 182 3, 256 9"
                  stroke="#FFD51C"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />
              </svg>
            </span>

            {/* Subtle yellow sparkle ticks above top-right */}
            <svg
              aria-hidden="true"
              viewBox="0 0 28 24"
              fill="none"
              className="pointer-events-none absolute -right-5 -top-3 hidden h-5 w-6 sm:block lg:-right-8 lg:-top-4"
            >
              <path
                d="M4 16 L8 6 M13 18 L21 11 M16 22 L24 20"
                stroke="#FFD51C"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </h2>
        </div>

        {/* Open 4-Column Desktop / Stacked Horizontal-Row Mobile Layout */}
        <div className="mt-10 grid grid-cols-1 gap-7 sm:mt-12 sm:gap-8 md:grid-cols-2 md:gap-x-8 md:gap-y-10 lg:mt-14 lg:grid-cols-4 lg:gap-7">
          {solutionsData.map((solution, index) => (
            <SolutionItemCard
              key={solution.id}
              solution={solution}
              index={index}
              isVisible={isVisible}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
