import { useEffect, useState, type CSSProperties } from 'react';
import { ArrowRight, GraduationCap } from 'lucide-react';
import { useScrollToSection } from '../../../hooks/useScrollToSection';

export function HeroContent() {
  const scrollToSection = useScrollToSection();
  const [animationCompleted, setAnimationCompleted] = useState(() => {
    if (typeof window === 'undefined') return true;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });
  const hasStarted = !animationCompleted;

  useEffect(() => {
    if (animationCompleted) return;

    const timer = window.setTimeout(() => {
      setAnimationCompleted(true);
    }, 3300);

    return () => window.clearTimeout(timer);
  }, [animationCompleted]);

  const maskClass = (isCta = false) => {
    if (animationCompleted) return 'opacity-100';
    if (!hasStarted) return 'opacity-0';
    return isCta ? 'animate-cinematic-cta-mask' : 'animate-cinematic-mask';
  };

  return (
    <div className="hero-animation-wrapper relative z-10 flex flex-col items-start text-left">
      {/* Phase 1: Eyebrow Pill (Delay: 150ms, Duration: 650ms) */}
      <div className="eyebrow-mask overflow-hidden px-1 -mx-1 py-1 -my-1">
        <div
          style={
            {
              '--mask-delay': '150ms',
              '--mask-duration': '650ms',
            } as CSSProperties
          }
          className={`eyebrow-text inline-flex items-center gap-2 rounded-full bg-[#FFF1AC] px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-[0.11em] text-[#10234F] sm:px-4 sm:text-[12px] ${maskClass()}`}
        >
          <GraduationCap className="h-3.5 w-3.5 stroke-[1.75] text-[#10234F]" aria-hidden="true" />
          <span>SCHOOL UNIFORMS 2027–28</span>
        </div>
      </div>

      {/* Phase 2: Editorial Lightweight Headline (Lines 1, 2, 3) */}
      <h1 className="headline-container mt-5 font-light tracking-[-0.025em] text-[#10234F] text-[32px] leading-[1.16] sm:text-[40px] sm:leading-[1.15] lg:text-[46px] lg:leading-[1.14] xl:text-[50px]">
        <span className="headline-line-1-mask block overflow-hidden px-1 -mx-1 py-0.5 -my-0.5">
          <span
            style={
              {
                '--mask-delay': '350ms',
                '--mask-duration': '850ms',
              } as CSSProperties
            }
            className={`headline-line-1 block ${maskClass()}`}
          >
            Your School.
          </span>
        </span>

        <span className="headline-line-2-mask block overflow-hidden px-1 -mx-1 py-0.5 -my-0.5">
          <span
            style={
              {
                '--mask-delay': '550ms',
                '--mask-duration': '850ms',
              } as CSSProperties
            }
            className={`headline-line-2 block ${maskClass()}`}
          >
            Your Identity.
          </span>
        </span>

        <span className="headline-line-3-mask block overflow-hidden px-2 -mx-2 pt-1 pb-3 -mb-2">
          <span
            style={
              {
                '--mask-delay': '750ms',
                '--mask-duration': '850ms',
              } as CSSProperties
            }
            className={`headline-line-3 block ${maskClass()}`}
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

      {/* Phase 3: Supporting Heading (Delay: 1450ms, Duration: 750ms) */}
      <div className="supporting-heading-mask mt-5 overflow-hidden px-1 -mx-1 py-1 -my-1 sm:mt-6">
        <p
          style={
            {
              '--mask-delay': '1450ms',
              '--mask-duration': '750ms',
            } as CSSProperties
          }
          className={`supporting-heading max-w-[490px] text-[15px] font-medium leading-[1.5] text-[#10234F] sm:text-[16px] lg:text-[17px] ${maskClass()}`}
        >
          Customised School Uniform Manufacturing &amp; Supply for the 2027–28 Academic Year.
        </p>
      </div>

      {/* Phase 4: Supporting Paragraph (Delay: 1750ms, Duration: 700ms) */}
      <div className="paragraph-mask mt-3 overflow-hidden px-1 -mx-1 py-1 -my-1">
        <p
          style={
            {
              '--mask-delay': '1750ms',
              '--mask-duration': '700ms',
            } as CSSProperties
          }
          className={`paragraph max-w-[475px] text-[14px] font-normal leading-[1.62] text-[#53617C] sm:text-[15px] ${maskClass()}`}
        >
          Give your institution a consistent identity with customised school uniforms, sportswear,
          house uniforms and event T-shirts.
        </p>
      </div>

      {/* Phase 5: CTA Buttons (Appear ONLY after all hero text finishes: 2450ms & 2600ms) */}
      <div className="cta-container mt-7 flex w-full flex-col gap-3 sm:mt-8 sm:w-auto sm:flex-row sm:items-center sm:gap-4">
        <div className="quotation-button-mask overflow-hidden p-2 -m-2">
          <button
            type="button"
            onClick={() => scrollToSection('#enquiry-form', 'input[name="institutionName"]')}
            style={
              {
                '--mask-delay': '2450ms',
                '--mask-duration': '650ms',
              } as CSSProperties
            }
            className={`quotation-button group inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-lg bg-[#FFD51C] px-6 py-3 text-[15px] font-medium text-[#10234F] shadow-[0_4px_14px_rgba(255,213,28,0.32)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#F5C800] hover:shadow-[0_8px_22px_rgba(255,213,28,0.42)] active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10234F] focus-visible:ring-offset-2 sm:w-auto ${maskClass(
              true
            )}`}
          >
            <span>Request a Quotation</span>
            <ArrowRight
              className="h-4 w-4 stroke-[1.75] transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </button>
        </div>

        <div className="solutions-button-mask overflow-hidden p-2 -m-2">
          <button
            type="button"
            onClick={() => scrollToSection('#solutions')}
            style={
              {
                '--mask-delay': '2600ms',
                '--mask-duration': '650ms',
              } as CSSProperties
            }
            className={`solutions-button group inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-lg border border-[#7E8BAE]/60 bg-white/80 px-6 py-3 text-[15px] font-medium text-[#10234F] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#10234F]/50 hover:bg-white hover:shadow-[0_6px_16px_rgba(16,35,79,0.08)] active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10234F] focus-visible:ring-offset-2 sm:w-auto ${maskClass(
              true
            )}`}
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
