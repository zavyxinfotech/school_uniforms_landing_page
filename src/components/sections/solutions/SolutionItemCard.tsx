import { Palette, Shirt, Star, Trophy, type LucideIcon } from 'lucide-react';
import type { SolutionItem } from '../../../data/solutions';

interface SolutionItemCardProps {
  solution: SolutionItem;
  index: number;
  isVisible: boolean;
}

const iconMap: Record<SolutionItem['iconName'], LucideIcon> = {
  shirt: Shirt,
  trophy: Trophy,
  sparkles: Star,
  palette: Palette,
};

export function SolutionItemCard({ solution, index, isVisible }: SolutionItemCardProps) {
  const BadgeIcon = iconMap[solution.iconName];
  const isWarmBlob = index === 2;

  return (
    <article
      style={{ transitionDelay: `${index * 120}ms` }}
      className={`group flex flex-row items-center gap-4 transition-all duration-700 ease-out md:flex-col md:gap-0 md:text-center ${
        isVisible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
      }`}
    >
      {/* Circular / Organic Image Composition (No Box Card) */}
      <div className="relative shrink-0 md:mx-auto">
        {/* Soft pastel organic blob behind the image */}
        <svg
          aria-hidden="true"
          viewBox="0 0 220 220"
          fill="none"
          className="pointer-events-none absolute -inset-2.5 h-[calc(100%+20px)] w-[calc(100%+20px)] transition-transform duration-500 ease-out md:group-hover:scale-[1.04]"
        >
          <path
            d="M 112 8 C 166 10, 208 46, 212 104 C 216 164, 172 208, 110 212 C 48 216, 10 172, 8 112 C 6 52, 54 6, 112 8 Z"
            fill={isWarmBlob ? '#FFF3C4' : '#EAEBFF'}
          />
        </svg>

        {/* Circular masked image */}
        <div className="relative h-[92px] w-[92px] overflow-hidden rounded-full bg-white/80 min-[375px]:h-[100px] min-[375px]:w-[100px] sm:h-[114px] sm:w-[114px] md:h-[164px] md:w-[164px] lg:h-[172px] lg:w-[172px] xl:h-[184px] xl:w-[184px]">
          <img
            src={solution.image}
            alt={solution.imageAlt}
            className="h-full w-full object-cover object-top transition-transform duration-500 ease-out md:group-hover:scale-[1.05]"
            width={400}
            height={400}
            loading="lazy"
          />
        </div>

        {/* Soft yellow circular icon badge overlapping bottom-right edge */}
        <div className="absolute -bottom-0.5 -right-0.5 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-[#FFE98A] text-[#10234F] ring-2 ring-[#F6F6FF] transition-all duration-300 ease-out md:bottom-1 md:right-1 md:h-10 md:w-10 md:group-hover:-translate-y-0.5 md:group-hover:bg-[#FFD51C]">
          <BadgeIcon className="h-4 w-4 stroke-[1.6] md:h-[18px] md:w-[18px]" aria-hidden="true" />
        </div>
      </div>

      {/* Lightweight Title & Description */}
      <div className="min-w-0 flex-1 text-left md:mt-6 md:flex-none md:text-center">
        <h3 className="text-[15.5px] font-medium leading-[1.3] text-[#10234F] sm:text-[17px] md:mx-auto md:max-w-[200px] md:text-[17px] lg:text-[18px]">
          {solution.title}
        </h3>
        <p className="mt-1.5 text-[13px] font-normal leading-[1.55] text-[#53617C] sm:text-[14px] md:mx-auto md:mt-2.5 md:max-w-[250px] md:text-[13.5px] md:leading-[1.6]">
          {solution.description}
        </p>
      </div>
    </article>
  );
}
