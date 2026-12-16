import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Globe, Mail, MapPin, Phone } from 'lucide-react';
import { contactConfig } from '../../config/contact';
import { siteConfig } from '../../config/site';
import { useScrollToSection } from '../../hooks/useScrollToSection';
import { Container } from '../ui/Container';
import { CTABannerIllustration } from './CTABannerIllustration';

export function ContactStrip() {
  const scrollToSection = useScrollToSection();
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(() => {
    if (typeof window === 'undefined') return true;
    return (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      typeof IntersectionObserver === 'undefined'
    );
  });

  useEffect(() => {
    if (isVisible) return;
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.14 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [isVisible]);

  return (
    <section
      ref={sectionRef}
      id="contact-strip"
      className="relative scroll-mt-20 overflow-hidden bg-gradient-to-br from-[#08245F] via-[#061A46] to-[#103879] py-10 text-white sm:py-12 lg:py-14"
      aria-label="Contact TeesZone"
    >
      {/* Subtle layered navy diagonal light & bottom-right yellow accent curve */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden select-none"
      >
        <div className="absolute -left-24 -top-24 h-80 w-80 rounded-full bg-[#154596]/35 blur-3xl" />
        <svg
          viewBox="0 0 260 140"
          fill="none"
          className="absolute bottom-0 right-0 h-24 w-48 sm:h-28 sm:w-56"
        >
          <path
            d="M 260 40 C 190 72, 120 112, 40 140 L 260 140 Z"
            fill="#103879"
            opacity="0.55"
          />
          <path
            d="M 260 72 C 208 98, 158 118, 108 134 C 168 120, 218 102, 260 88 Z"
            fill="#FFD522"
          />
        </svg>
      </div>

      <Container className="relative z-10">
        <div className="flex flex-col items-center gap-8 lg:flex-row lg:items-center lg:gap-6">
          {/* Left: 3D Apparel Illustration (approx 22%) */}
          <div className="w-full lg:w-[22%] lg:shrink-0">
            <CTABannerIllustration sectionRef={sectionRef} />
          </div>

          {/* Centre: Heading + Contact Info (approx 55%) */}
          <div
            className={`w-full transition-all duration-700 ease-out lg:w-[55%] lg:border-l lg:border-white/15 lg:pl-8 ${
              isVisible ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
            }`}
          >
            <h2 className="relative inline-block text-left text-[26px] font-light uppercase leading-[1.2] tracking-[0.01em] text-white sm:text-[32px] lg:text-[34px] xl:text-[38px]">
              <span>LET&apos;S PLAN YOUR SCHOOL</span>
              <br />
              <span className="relative inline-block">
                APPAREL REQUIREMENTS.
                <svg
                  aria-hidden="true"
                  viewBox="0 0 280 14"
                  fill="none"
                  preserveAspectRatio="none"
                  className="pointer-events-none absolute -bottom-2 left-0 h-2.5 w-[72%]"
                >
                  <path
                    d="M 3 10 C 90 3, 195 3, 277 8"
                    stroke="#FFD522"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                  />
                </svg>
              </span>

              {/* Small decorative yellow accent */}
              <svg
                aria-hidden="true"
                viewBox="0 0 28 24"
                fill="none"
                className="pointer-events-none absolute -right-6 -top-3 hidden h-5 w-6 sm:block"
              >
                <path
                  d="M4 16 L8 6 M13 18 L21 11 M16 22 L24 20"
                  stroke="#FFD522"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
              </svg>
            </h2>

            {/* Contact Rows */}
            <div className="mt-7 space-y-3 text-[14px] font-light text-[#E4EAF7] sm:text-[14.5px]">
              {/* First Row: Phone Icon + All Three +91 Contact Numbers */}
              <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                <Phone className="h-4 w-4 shrink-0 stroke-[1.75] text-[#FFD522]" aria-hidden="true" />
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
                  {contactConfig.phones.map((phone, index) => (
                    <span key={phone.display} className="inline-flex items-center">
                      <a
                        href={phone.href}
                        className="font-normal text-white transition-colors duration-200 hover:text-[#FFD522]"
                      >
                        +91 {phone.display}
                      </a>
                      {index < contactConfig.phones.length - 1 && (
                        <span className="ml-3 text-white/30" aria-hidden="true">
                          |
                        </span>
                      )}
                    </span>
                  ))}
                </div>
              </div>

              {/* Second Row: Website + Email + Location */}
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2.5">
                <a
                  href={siteConfig.siteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 font-normal text-white transition-colors duration-200 hover:text-[#FFD522]"
                >
                  <Globe className="h-4 w-4 shrink-0 stroke-[1.75] text-[#FFD522]" aria-hidden="true" />
                  <span>{siteConfig.websiteDisplay}</span>
                </a>

                <span className="hidden text-white/30 sm:inline" aria-hidden="true">
                  |
                </span>

                <a
                  href="mailto:info@teeszone.in"
                  className="inline-flex items-center gap-2 font-normal text-white transition-colors duration-200 hover:text-[#FFD522]"
                >
                  <Mail className="h-4 w-4 shrink-0 stroke-[1.75] text-[#FFD522]" aria-hidden="true" />
                  <span>info@teeszone.in</span>
                </a>

                <span className="hidden text-white/30 sm:inline" aria-hidden="true">
                  |
                </span>

                <a
                  href={contactConfig.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 font-light text-[#E4EAF7] transition-colors duration-200 hover:text-[#FFD522]"
                >
                  <MapPin className="h-4 w-4 shrink-0 stroke-[1.75] text-[#FFD522]" aria-hidden="true" />
                  <span>{contactConfig.location}</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right: Pill-Shaped Yellow CTA Button (approx 23%) */}
          <div className="flex w-full justify-start lg:w-[23%] lg:justify-end">
            <button
              type="button"
              onClick={() => scrollToSection('#enquiry-form', 'input[name="institutionName"]')}
              className="group inline-flex min-h-[50px] w-full items-center justify-center gap-2.5 rounded-full bg-[#FFD522] px-7 py-3.5 text-[15px] font-medium text-[#08245F] shadow-[0_8px_24px_rgba(255,213,34,0.3)] transition-all duration-200 hover:-translate-y-0.5 hover:scale-[1.02] hover:bg-[#FFE047] hover:shadow-[0_12px_28px_rgba(255,213,34,0.4)] active:translate-y-0 sm:w-auto"
            >
              <span>Request a Quotation</span>
              <ArrowRight
                className="h-4 w-4 stroke-[1.85] transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </button>
          </div>
        </div>
      </Container>
    </section>
  );
}
