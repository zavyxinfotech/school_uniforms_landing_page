import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { solutionsData } from '../../data/solutions';
import { Container } from '../ui/Container';
import { ShowcaseCard } from './solutions/ShowcaseCard';

gsap.registerPlugin(ScrollTrigger);

export function SolutionsSection() {
  const stageWrapperRef = useRef<HTMLDivElement>(null);
  const slideRefs = useRef<Array<HTMLDivElement | null>>([]);
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [prefersReducedMotion] = useState(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    if (prefersReducedMotion) return;
    const stage = stageWrapperRef.current;
    if (!stage) return;

    let lastSlideIndex = 0;

    const ctx = gsap.context(() => {
      const slides = slideRefs.current.filter((el): el is HTMLDivElement => el !== null);
      if (slides.length < 2) return;

      gsap.set(slides.slice(1), { yPercent: 100 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: stage,
          start: 'top 76px',
          end: () => `+=${window.innerHeight * 2.2}`,
          pin: true,
          scrub: 0.7,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const currentIndex = Math.min(
              solutionsData.length - 1,
              Math.floor(self.progress * (solutionsData.length - 0.01))
            );
            if (currentIndex !== lastSlideIndex) {
              lastSlideIndex = currentIndex;
              setActiveSlideIndex(currentIndex);
              setExpandedId(null);
            }
          },
        },
      });

      slides.slice(1).forEach((slide, idx) => {
        tl.to(
          slide,
          {
            yPercent: 0,
            ease: 'none',
            duration: 1,
          },
          idx
        );
      });
    }, stageWrapperRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  const handleToggleMobileExpand = (id: string) => {
    if (
      typeof window !== 'undefined' &&
      window.innerWidth >= 1024 &&
      window.matchMedia('(hover: hover)').matches
    ) {
      return;
    }
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="solutions"
      className="relative scroll-mt-20 bg-[#F4F3FF] pt-10 pb-6 sm:pt-12 sm:pb-8 lg:pt-14 lg:pb-10"
    >
      {/* Top-Left Aligned Heading Outside the Full-Width Showcase */}
      <Container className="mb-5 sm:mb-7 lg:mb-8">
        <div className="text-left">
          <h2 className="relative inline-block text-[26px] font-light leading-[1.22] tracking-[-0.02em] text-[#10234F] sm:text-[34px] lg:text-[40px]">
            <span>Complete School Apparel Solutions</span>
            <br />
            <span className="relative inline-block">
              Under One Roof
              <svg
                aria-hidden="true"
                viewBox="0 0 260 14"
                fill="none"
                preserveAspectRatio="none"
                className="pointer-events-none absolute -bottom-2 left-0 h-2.5 w-[92%] sm:-bottom-2.5 sm:h-3"
              >
                <path
                  d="M 3 10 C 80 3, 182 3, 257 9"
                  stroke="#FFD51C"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h2>
        </div>
      </Container>

      {/* Full-Width Scroll-Driven Showcase Below Heading */}
      {prefersReducedMotion ? (
        <div className="w-full space-y-5">
          {solutionsData.map((solution, index) => (
            <div
              key={solution.id}
              className="h-[340px] w-full overflow-hidden sm:h-[440px] lg:h-[540px]"
            >
              <ShowcaseCard
                solution={solution}
                isFirst={index === 0}
                isActiveSlide={true}
                isMobileExpanded={expandedId === solution.id}
                onToggleMobileExpand={() => handleToggleMobileExpand(solution.id)}
              />
            </div>
          ))}
        </div>
      ) : (
        <div
          ref={stageWrapperRef}
          className="relative h-[340px] w-full overflow-hidden min-[375px]:h-[370px] sm:h-[460px] lg:h-[calc(100vh-110px)] lg:min-h-[460px] lg:max-h-[640px]"
        >
          {solutionsData.map((solution, index) => (
            <div
              key={solution.id}
              ref={(el) => {
                slideRefs.current[index] = el;
              }}
              style={{ zIndex: index + 1 }}
              className="absolute inset-0 h-full w-full will-change-transform"
            >
              <ShowcaseCard
                solution={solution}
                isFirst={index === 0}
                isActiveSlide={activeSlideIndex === index}
                isMobileExpanded={expandedId === solution.id}
                onToggleMobileExpand={() => handleToggleMobileExpand(solution.id)}
              />
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
