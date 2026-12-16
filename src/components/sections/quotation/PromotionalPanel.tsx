import { ArrowRight } from 'lucide-react';
import { useScrollToSection } from '../../../hooks/useScrollToSection';
import { Apparel3DIllustration } from './Apparel3DIllustration';

interface PromotionalPanelProps {
  isVisible: boolean;
}

export function PromotionalPanel({ isVisible }: PromotionalPanelProps) {
  const scrollToSection = useScrollToSection();

  return (
    <div
      className={`relative flex h-full flex-col justify-between overflow-hidden rounded-[20px] bg-gradient-to-br from-[#09265A] via-[#08214F] to-[#071C45] p-6 text-white transition-all duration-700 ease-out sm:p-8 lg:rounded-none lg:rounded-l-[24px] lg:p-9 ${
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
        <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#FFD522] sm:text-[12px]">
          PLANNING FOR THE
        </p>

        <h2 className="mt-2.5 text-[30px] font-light uppercase leading-[1.15] tracking-[-0.015em] text-white sm:text-[34px] xl:text-[38px]">
          2027–28
          <br />
          <span className="relative inline-block">
            ACADEMIC YEAR?
            <svg
              aria-hidden="true"
              viewBox="0 0 240 12"
              fill="none"
              preserveAspectRatio="none"
              className="pointer-events-none absolute -bottom-2 left-0 h-2.5 w-[78%]"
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

        <p className="mt-6 text-[14.5px] font-normal leading-[1.55] text-white/95 sm:text-[15px]">
          Start planning your school&apos;s apparel requirements with TeesZone.
        </p>
        <p className="mt-2 text-[13.5px] font-light leading-[1.55] text-slate-300 sm:text-[14px]">
          Let&apos;s create uniforms that represent your institution with pride.
        </p>

        <div className="mt-6">
          <button
            type="button"
            onClick={() => scrollToSection('#enquiry-form', 'input[name="institutionName"]')}
            className="group inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#FFD522] px-5 py-2.5 text-[12.5px] font-medium uppercase tracking-[0.04em] text-[#09265A] shadow-[0_6px_18px_rgba(255,213,34,0.28)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#FFE047] hover:shadow-[0_10px_24px_rgba(255,213,34,0.38)] active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD522] focus-visible:ring-offset-2 focus-visible:ring-offset-[#09265A] sm:text-[13px]"
          >
            <span>DISCUSS YOUR REQUIREMENTS</span>
            <ArrowRight
              className="h-4 w-4 stroke-[1.85] transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </button>
        </div>
      </div>

      {/* Bottom 3D Apparel Illustration */}
      <div
        className={`relative z-10 mt-8 transition-all duration-700 ease-out lg:mt-6 ${
          isVisible ? 'scale-100 opacity-100' : 'scale-95 opacity-0'
        }`}
        style={{ transitionDelay: '150ms' }}
      >
        <Apparel3DIllustration />
      </div>
    </div>
  );
}
