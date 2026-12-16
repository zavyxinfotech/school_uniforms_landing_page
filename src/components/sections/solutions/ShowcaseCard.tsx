import { useState } from 'react';
import type { SolutionItem } from '../../../data/solutions';
import { cn } from '../../../lib/utils';

interface ShowcaseCardProps {
  solution: SolutionItem;
  isFirst?: boolean;
  isMobileExpanded: boolean;
  onToggleMobileExpand: () => void;
}

export function ShowcaseCard({
  solution,
  isFirst = false,
  isMobileExpanded,
  onToggleMobileExpand,
}: ShowcaseCardProps) {
  const [isDesktopHovered, setIsDesktopHovered] = useState(false);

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
          'transition-[width] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]',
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
          loading={isFirst ? 'eager' : 'lazy'}
        />

        {/* Mobile & Tablet Image */}
        <img
          src={solution.image}
          alt={solution.imageAlt}
          style={{ objectPosition: solution.mobileObjectPosition || 'center 20%' }}
          className="block h-full w-full object-cover lg:hidden"
          width={1200}
          height={750}
          loading={isFirst ? 'eager' : 'lazy'}
        />

        {/* Subtle Mobile Title Overlay when collapsed */}
        <div
          aria-hidden="true"
          className={cn(
            'pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#091A42]/75 via-[#091A42]/30 to-transparent px-5 pb-5 pt-16 transition-opacity duration-300 lg:hidden',
            isMobileExpanded ? 'opacity-0' : 'opacity-100'
          )}
        >
          <p className="text-[20px] font-normal leading-snug tracking-[-0.01em] text-white drop-shadow-sm sm:text-[24px]">
            {solution.title}
          </p>
        </div>
      </button>

      {/* Desktop Right-Side 50% Description Panel (Slides in from right on hover) */}
      <div
        className={cn(
          'hidden overflow-hidden bg-[#F4F3FF] lg:flex lg:h-full lg:flex-col lg:justify-center',
          'transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]',
          isDesktopHovered ? 'lg:w-1/2 lg:opacity-100' : 'lg:w-0 lg:opacity-0 pointer-events-none'
        )}
      >
        <div
          className={cn(
            'w-full min-w-[360px] px-10 py-10 xl:px-16 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]',
            isDesktopHovered ? 'translate-x-0 opacity-100' : 'translate-x-10 opacity-0'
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
              'px-5 py-5 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] sm:px-7 sm:py-6',
              isMobileExpanded ? 'translate-y-0' : 'translate-y-4'
            )}
          >
            <h3 className="text-[19px] font-normal leading-snug text-[#10234F] sm:text-[22px]">
              {solution.title}
            </h3>
            <div className="mt-2 h-[2.5px] w-12 rounded-full bg-[#FFD51C]" aria-hidden="true" />
            <p className="mt-2.5 text-[14px] font-light leading-[1.6] text-[#53617C] sm:text-[15.5px]">
              {solution.description}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
