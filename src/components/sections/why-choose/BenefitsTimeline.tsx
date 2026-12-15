import { whyTeesZoneBenefits } from '../../../data/benefits';
import { Icon } from '../../ui/Icon';

export function BenefitsTimeline({ isVisible }: { isVisible: boolean }) {
  return (
    <div className="relative pl-6 sm:pl-7">
      {/* Subtle vertical timeline line */}
      <div
        aria-hidden="true"
        className={`absolute bottom-5 left-[5px] top-5 w-px bg-[#D7DCF0] transition-all duration-700 ease-out origin-top ${
          isVisible ? 'scale-y-100 opacity-100' : 'scale-y-0 opacity-0'
        }`}
        style={{ transitionDelay: '180ms' }}
      />

      <ul className="space-y-5 sm:space-y-6">
        {whyTeesZoneBenefits.map((benefit, index) => (
          <li
            key={benefit.id}
            style={{ transitionDelay: `${220 + index * 95}ms` }}
            className={`group relative flex items-center gap-3.5 transition-all duration-600 ease-out sm:gap-4 ${
              isVisible ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
            }`}
          >
            {/* Timeline yellow node dot */}
            <span
              aria-hidden="true"
              className="absolute -left-6 top-1/2 h-[11px] w-[11px] -translate-y-1/2 rounded-full border-2 border-[#F5F4FF] bg-[#FFD929] transition-transform duration-200 group-hover:scale-125 sm:-left-7"
            />

            {/* Soft yellow circular icon badge */}
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#FFF2BA] text-[#13254F] transition-all duration-200 group-hover:-translate-y-0.5 group-hover:bg-[#FFD929]">
              <Icon
                name={benefit.iconName}
                className="h-[18px] w-[18px] stroke-[1.6] transition-transform duration-200 group-hover:scale-105"
              />
            </span>

            {/* Lightweight benefit text (no card box) */}
            <span className="text-[14px] font-normal leading-[1.45] text-[#13254F] transition-transform duration-200 group-hover:translate-x-1 sm:text-[15px]">
              {benefit.text}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
