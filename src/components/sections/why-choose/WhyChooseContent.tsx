import { Sprout } from 'lucide-react';

export function WhyChooseContent() {
  return (
    <div className="flex flex-col items-start text-left">
      {/* Eyebrow Pill */}
      <div className="inline-flex items-center gap-2 rounded-full bg-[#FFF3BF] px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-[0.11em] text-[#13254F] sm:text-[12px]">
        <Sprout className="h-3.5 w-3.5 stroke-[1.75] text-[#13254F]" aria-hidden="true" />
        <span>WHY CHOOSE TEESZONE</span>
      </div>

      {/* Lightweight Editorial Two-Line Headline */}
      <h2 className="mt-4 text-[26px] font-light leading-[1.2] tracking-[-0.02em] text-[#13254F] sm:text-[32px] lg:text-[36px] xl:text-[40px]">
        <span className="block">More Than Uniforms.</span>
        <span className="block">A Complete Apparel Partnership.</span>
      </h2>

      {/* Yellow Underline Below Heading */}
      <svg
        aria-hidden="true"
        viewBox="0 0 220 14"
        fill="none"
        preserveAspectRatio="none"
        className="mt-2.5 h-2.5 w-44 sm:w-52 lg:w-56"
      >
        <path
          d="M 3 10 C 70 3, 152 3, 217 8"
          stroke="#FFD929"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}
