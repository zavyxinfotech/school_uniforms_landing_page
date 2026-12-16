import { ArrowRight } from 'lucide-react';
import { useScrollToSection } from '../../../hooks/useScrollToSection';

interface PromotionalPanelProps {
  isVisible: boolean;
}

export function PromotionalPanel({ isVisible }: PromotionalPanelProps) {
  const scrollToSection = useScrollToSection();

  return (
    <div
      className={`relative flex h-full flex-col justify-center gap-6 overflow-hidden bg-gradient-to-br from-[#09265A] via-[#08214F] to-[#071C45] px-5 py-7 text-white transition-all duration-700 ease-out sm:px-7 sm:py-8 lg:gap-7 lg:px-8 lg:py-8 ${
        isVisible ? 'translate-x-0 opacity-100' : '-translate-x-5 opacity-0'
      }`}
    >
      {/* Top-right & bottom-left yellow decorative curved accents */}
      <svg
        aria-hidden="true"
        viewBox="0 0 180 120"
        fill="none"
        className="pointer-events-none absolute right-0 top-0 h-24 w-36 select-none sm:h-28 sm:w-40"
      >
        <path
          d="M 180 0 C 122 18, 72 52, 24 102 C 62 72, 118 42, 180 28 Z"
          fill="#FFD522"
          opacity="0.92"
        />
      </svg>
      <svg
        aria-hidden="true"
        viewBox="0 0 180 100"
        fill="none"
        className="pointer-events-none absolute bottom-0 left-0 h-20 w-36 select-none"
      >
        <path
          d="M 0 100 C 52 72, 108 54, 166 50 C 110 66, 54 84, 0 100 Z"
          fill="#FFD522"
          opacity="0.9"
        />
      </svg>

      {/* Top Text Content */}
      <div className="relative z-10 max-w-md">
        <p className="text-[12.5px] font-medium uppercase tracking-[0.14em] text-[#FFD522] sm:text-[13.5px]">
          PLANNING FOR THE
        </p>

        <h2 className="mt-2 text-[32px] font-light uppercase leading-[1.12] tracking-[-0.015em] text-white sm:text-[36px] xl:text-[42px]">
          2027–28
          <br />
          <span className="relative inline-block">
            ACADEMIC YEAR?
            <svg
              aria-hidden="true"
              viewBox="0 0 240 12"
              fill="none"
              preserveAspectRatio="none"
              className="pointer-events-none absolute -bottom-1.5 left-0 h-2.5 w-[78%]"
            >
              <path
                d="M 2 9 C 72 3, 162 3, 238 8"
                stroke="#FFD522"
                strokeWidth="3"
                strokeLinecap="round"
              />
            </svg>
          </span>
        </h2>

        <p className="mt-4 text-[15px] font-normal leading-[1.5] text-white/95 sm:text-[16.5px]">
          Start planning your school&apos;s apparel requirements with TeesZone.
        </p>
        <p className="mt-1.5 text-[14px] font-light leading-[1.5] text-slate-200 sm:text-[15.5px]">
          Let&apos;s create uniforms that represent your institution with pride.
        </p>

        <div className="mt-5">
          <button
            type="button"
            onClick={() => scrollToSection('#enquiry-form', 'input[name="institutionName"]')}
            className="group inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-[#FFD522] px-6 py-2.5 text-[13px] font-medium uppercase tracking-[0.04em] text-[#09265A] shadow-[0_6px_18px_rgba(255,213,34,0.28)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#FFE047] hover:shadow-[0_10px_24px_rgba(255,213,34,0.38)] active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD522] focus-visible:ring-offset-2 focus-visible:ring-offset-[#09265A] sm:w-auto sm:text-[14px]"
          >
            <span>DISCUSS YOUR REQUIREMENTS</span>
            <ArrowRight
              className="h-4 w-4 stroke-[1.85] transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </button>
        </div>
      </div>

      {/* Prominent Transparent Folded School Uniform Product Image */}
      <div
        className={`relative z-10 mx-auto w-full max-w-[280px] transition-all duration-700 ease-out sm:max-w-[330px] lg:max-w-[370px] ${
          isVisible ? 'scale-100 opacity-100' : 'scale-95 opacity-0'
        }`}
        style={{ transitionDelay: '150ms' }}
      >
        <img
          src="/images/folded-school-uniform.png"
          alt="Folded sky-blue and navy school uniform polo shirt with matching navy shorts"
          className="block h-auto w-full object-contain drop-shadow-[0_18px_32px_rgba(4,12,34,0.45)]"
          width={800}
          height={640}
          loading="lazy"
          decoding="async"
        />
      </div>
    </div>
  );
}
