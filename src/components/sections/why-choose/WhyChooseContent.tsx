import { Sprout } from 'lucide-react';

export function WhyChooseContent({ isVisible }: { isVisible: boolean }) {
  return (
    <div className="flex flex-col items-start text-left">
      {/* Eyebrow Pill */}
      <div
        className={`inline-flex items-center gap-2 rounded-full bg-[#FFF3BF] px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-[0.11em] text-[#13254F] transition-all duration-600 ease-out sm:text-[12px] ${
          isVisible ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0'
        }`}
        style={{ transitionDelay: '80ms' }}
      >
        <Sprout className="h-3.5 w-3.5 stroke-[1.75] text-[#13254F]" aria-hidden="true" />
        <span>WHY CHOOSE TEESZONE</span>
      </div>

      {/* Lightweight Editorial Headline */}
      <h2
        className={`mt-5 max-w-[330px] text-[28px] font-light leading-[1.22] tracking-[-0.02em] text-[#13254F] transition-all duration-700 ease-out sm:text-[32px] lg:text-[32px] xl:text-[36px] ${
          isVisible ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
        }`}
        style={{ transitionDelay: '160ms' }}
      >
        More Than Uniforms. A Complete Apparel Partnership.
      </h2>

      {/* Decorative Yellow Underline */}
      <svg
        aria-hidden="true"
        viewBox="0 0 210 14"
        fill="none"
        preserveAspectRatio="none"
        className={`mt-3 h-2.5 w-44 transition-all duration-700 ease-out sm:w-48 ${
          isVisible ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0'
        }`}
        style={{ transitionDelay: '240ms' }}
      >
        <path
          d="M 3 10 C 66 3, 146 3, 207 8"
          stroke="#FFD929"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}
