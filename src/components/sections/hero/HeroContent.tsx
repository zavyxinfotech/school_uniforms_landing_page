import { ArrowRight, GraduationCap } from 'lucide-react';
import { useScrollToSection } from '../../../hooks/useScrollToSection';

interface HeroContentProps {
  isRevealed: boolean;
}

export function HeroContent({ isRevealed }: HeroContentProps) {
  const scrollToSection = useScrollToSection();
  const revealClass = isRevealed ? 'is-revealed' : '';

  return (
    <div className="relative z-10 flex flex-col items-start text-left">
      {/* Stage 1: Eyebrow Pill (650ms) */}
      <div className="overflow-hidden">
        <div
          className={`hero-mask-reveal ${revealClass} inline-flex items-center gap-2 rounded-full bg-[#FFF1AC] px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-[0.11em] text-[#10234F] sm:px-4 sm:text-[12px]`}
          style={{ transitionDuration: '650ms', transitionDelay: '0ms' }}
        >
          <GraduationCap className="h-3.5 w-3.5 stroke-[1.75] text-[#10234F]" aria-hidden="true" />
          <span>SCHOOL UNIFORMS 2027–28</span>
        </div>
      </div>

      {/* Stage 2: Editorial Lightweight Headline — Line by Line Mask Reveal (750–800ms, 200ms stagger) */}
      <h1 className="mt-5 font-light tracking-[-0.025em] text-[#10234F] text-[32px] leading-[1.16] sm:text-[40px] sm:leading-[1.15] lg:text-[46px] lg:leading-[1.14] xl:text-[50px]">
        <span className="block overflow-hidden">
          <span
            className={`hero-mask-reveal ${revealClass} block`}
            style={{ transitionDuration: '780ms', transitionDelay: '180ms' }}
          >
            Your School.
          </span>
        </span>

        <span className="block overflow-hidden">
          <span
            className={`hero-mask-reveal ${revealClass} block`}
            style={{ transitionDuration: '780ms', transitionDelay: '380ms' }}
          >
            Your Identity.
          </span>
        </span>

        <span className="block overflow-hidden pb-2">
          <span
            className={`hero-mask-reveal ${revealClass} block`}
            style={{ transitionDuration: '800ms', transitionDelay: '580ms' }}
          >
            Our{' '}
            <span className="relative inline-block font-medium">
              Apparel Expertise.
              {/* Subtle hand-drawn yellow underline */}
              <svg
                aria-hidden="true"
                viewBox="0 0 280 14"
                fill="none"
                preserveAspectRatio="none"
                className="pointer-events-none absolute -bottom-1.5 left-0 h-2.5 w-full sm:-bottom-2 sm:h-3"
              >
                <path
                  d="M3 10.5 C78 3.5, 195 2.5, 277 7.5"
                  stroke="#FFD51C"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />
              </svg>
              {/* Subtle yellow sparkle ticks above right */}
              <svg
                aria-hidden="true"
                viewBox="0 0 28 24"
                fill="none"
                className="pointer-events-none absolute -right-5 -top-4 hidden h-5 w-6 sm:block"
              >
                <path
                  d="M4 16 L8 6 M13 18 L21 11 M16 22 L24 20"
                  stroke="#FFD51C"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </span>
        </span>
      </h1>

      {/* Stage 3: Supporting Heading (700ms) */}
      <div className="mt-3 overflow-hidden sm:mt-4">
        <p
          className={`hero-mask-reveal ${revealClass} max-w-[490px] text-[15px] font-medium leading-[1.5] text-[#10234F] sm:text-[16px] lg:text-[17px]`}
          style={{ transitionDuration: '700ms', transitionDelay: '820ms' }}
        >
          Customised School Uniform Manufacturing &amp; Supply for the 2027–28 Academic Year.
        </p>
      </div>

      {/* Stage 4: Supporting Paragraph (650ms) */}
      <div className="mt-3 overflow-hidden">
        <p
          className={`hero-mask-reveal ${revealClass} max-w-[475px] text-[14px] font-normal leading-[1.62] text-[#53617C] sm:text-[15px]`}
          style={{ transitionDuration: '650ms', transitionDelay: '1020ms' }}
        >
          Give your institution a consistent identity with customised school uniforms, sportswear,
          house uniforms and event T-shirts.
        </p>
      </div>

      {/* Stage 5: CTA Buttons (Sequential 150ms stagger after text completes) */}
      <div className="mt-7 flex w-full flex-col gap-3 sm:mt-8 sm:w-auto sm:flex-row sm:items-center sm:gap-4">
        <div
          className={`hero-btn-reveal ${revealClass} w-full sm:w-auto`}
          style={{ transitionDuration: '600ms', transitionDelay: '1240ms' }}
        >
          <button
            type="button"
            onClick={() => scrollToSection('#enquiry-form', 'input[name="institutionName"]')}
            className="group inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-lg bg-[#FFD51C] px-6 py-3 text-[15px] font-medium text-[#10234F] shadow-[0_4px_14px_rgba(255,213,28,0.32)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#F5C800] hover:shadow-[0_8px_22px_rgba(255,213,28,0.42)] active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10234F] focus-visible:ring-offset-2 sm:w-auto"
          >
            <span>Request a Quotation</span>
            <ArrowRight
              className="h-4 w-4 stroke-[1.75] transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </button>
        </div>

        <div
          className={`hero-btn-reveal ${revealClass} w-full sm:w-auto`}
          style={{ transitionDuration: '600ms', transitionDelay: '1390ms' }}
        >
          <button
            type="button"
            onClick={() => scrollToSection('#solutions')}
            className="group inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-lg border border-[#7E8BAE]/60 bg-white/80 px-6 py-3 text-[15px] font-medium text-[#10234F] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#10234F]/50 hover:bg-white hover:shadow-[0_6px_16px_rgba(16,35,79,0.08)] active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10234F] focus-visible:ring-offset-2 sm:w-auto"
          >
            <span>Explore Our Solutions</span>
            <ArrowRight
              className="h-4 w-4 stroke-[1.75] transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </button>
        </div>
      </div>
    </div>
  );
}
