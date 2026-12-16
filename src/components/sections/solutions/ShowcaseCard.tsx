import { useEffect, useState } from 'react';
import type { SolutionItem } from '../../../data/solutions';
import { cn } from '../../../lib/utils';

interface ShowcaseCardProps {
  solution: SolutionItem;
  isFirst?: boolean;
  isActiveSlide: boolean;
  isMobileExpanded: boolean;
  onToggleMobileExpand: () => void;
}

export function ShowcaseCard({
  solution,
  isFirst = false,
  isActiveSlide,
  isMobileExpanded,
  onToggleMobileExpand,
}: ShowcaseCardProps) {
  const [isDesktopHovered, setIsDesktopHovered] = useState(false);
  const [isDesktopTextReady, setIsDesktopTextReady] = useState(false);
  const [isMobileTextReady, setIsMobileTextReady] = useState(false);

  // Desktop sequential animation: image compresses to 50% FIRST, then text slides in from right
  useEffect(() => {
    if (!isDesktopHovered) {
      setIsDesktopTextReady(false);
      return;
    }

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setIsDesktopTextReady(true);
      return;
    }

    const timer = window.setTimeout(() => {
      setIsDesktopTextReady(true);
    }, 520);

    return () => window.clearTimeout(timer);
  }, [isDesktopHovered]);

  // Mobile sequential animation: image settles FIRST, then tapped description slides in from right/up
  useEffect(() => {
    if (!isMobileExpanded) {
      setIsMobileTextReady(false);
      return;
    }

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setIsMobileTextReady(true);
      return;
    }

    const timer = window.setTimeout(() => {
      setIsMobileTextReady(true);
    }, 260);

    return () => window.clearTimeout(timer);
  }, [isMobileExpanded]);

  const handleMouseEnter = () => {
    if (
      typeof window !== 'undefined' &&
      window.innerWidth >= 1024 &&
      window.matchMedia('(hover: hover)').matches
    ) {
      setIsDesktopHovered(true);
    }
  };

  const handleMouseLeave = () => {
    setIsDesktopHovered(false);
  };

  return (
    <div
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className="relative flex h-full w-full flex-col overflow-hidden bg-[#F4F3FF] lg:flex-row"
    >
      {/* Image Area (100% -> 50% on desktop hover; full-width tappable on mobile) */}
      <button
        type="button"
        onClick={onToggleMobileExpand}
        aria-expanded={isMobileExpanded}
        aria-label={`${solution.title}. ${isMobileExpanded ? 'Hide description' : 'View description'}`}
        className={cn(
          'group relative block w-full flex-1 overflow-hidden text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#10234F] lg:h-full lg:flex-none lg:cursor-default',
          'transition-[width] duration-600 ease-[cubic-bezier(0.22,1,0.36,1)]',
          isDesktopHovered ? 'lg:w-1/2' : 'lg:w-full'
        )}
      >
        {/* Desktop Image */}
        <img
          src={solution.image}
          alt={solution.imageAlt}
          style={{ objectPosition: solution.desktopObjectPosition || 'center center' }}
          className="hidden h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] lg:block lg:group-hover:scale-[1.02]"
          width={1920}
          height={1080}
          loading={isFirst ? 'eager' : 'eager'}
          decoding="async"
        />

        {/* Mobile & Tablet Image */}
        <img
          src={solution.image}
          alt={solution.imageAlt}
          style={{ objectPosition: solution.mobileObjectPosition || 'center 20%' }}
          className="block h-full w-full object-cover lg:hidden"
          width={1200}
          height={750}
          loading={isFirst ? 'eager' : 'eager'}
          decoding="async"
        />

        {/* White Title Panel Sliding In From Left Border of Image */}
        <div
          aria-hidden="true"
          className={cn(
            'pointer-events-none absolute bottom-4 left-0 z-10 rounded-r-lg bg-white px-4 py-2.5 shadow-[0_6px_20px_rgba(16,35,79,0.12)] transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] sm:bottom-6 sm:px-5 sm:py-3',
            isActiveSlide && !isDesktopHovered && !isMobileExpanded
              ? 'translate-x-0 opacity-100'
              : '-translate-x-full opacity-0'
          )}
        >
          <p className="text-[16px] font-normal leading-snug tracking-[-0.01em] text-[#10234F] sm:text-[20px] lg:text-[22px]">
            {solution.title}
          </p>
        </div>
      </button>

      {/* Desktop Right-Side 50% Description Panel (Text slides in from right ONLY AFTER image compresses) */}
      <div
        className={cn(
          'hidden overflow-hidden bg-[#F4F3FF] lg:flex lg:h-full lg:flex-col lg:justify-center',
          'transition-[width,opacity] duration-600 ease-[cubic-bezier(0.22,1,0.36,1)]',
          isDesktopHovered ? 'lg:w-1/2 lg:opacity-100' : 'lg:w-0 lg:opacity-0 pointer-events-none'
        )}
      >
        <div
          className={cn(
            'w-full min-w-[360px] px-10 py-10 xl:px-16 transition-all duration-600 ease-[cubic-bezier(0.22,1,0.36,1)]',
            isDesktopTextReady ? 'translate-x-0 opacity-100' : 'translate-x-10 opacity-0'
          )}
        >
          <h3 className="text-[28px] font-light leading-[1.22] tracking-[-0.02em] text-[#10234F] xl:text-[34px]">
            {solution.title}
          </h3>
          <div className="mt-3 h-[3px] w-16 rounded-full bg-[#FFD51C]" aria-hidden="true" />
          <p className="mt-5 max-w-lg text-[16px] font-light leading-[1.68] text-[#53617C] xl:text-[17.5px]">
            {solution.description}
          </p>
        </div>
      </div>

      {/* Mobile & Tablet Sliding Description Panel (Below Image on Tap) */}
      <div
        className={cn(
          'grid bg-white transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] lg:hidden',
          isMobileExpanded ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
        )}
      >
        <div className="overflow-hidden">
          <div
            className={cn(
              'px-5 py-4 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] sm:px-7 sm:py-5',
              isMobileTextReady ? 'translate-x-0 opacity-100' : 'translate-x-6 opacity-0'
            )}
          >
            <h3 className="text-[18px] font-normal leading-snug text-[#10234F] sm:text-[21px]">
              {solution.title}
            </h3>
            <div className="mt-2 h-[2.5px] w-12 rounded-full bg-[#FFD51C]" aria-hidden="true" />
            <p className="mt-2 text-[14px] font-light leading-[1.6] text-[#53617C] sm:text-[15.5px]">
              {solution.description}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
