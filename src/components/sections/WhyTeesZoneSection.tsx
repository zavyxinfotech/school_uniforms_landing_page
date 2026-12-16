import { useRef } from 'react';
import { Container } from '../ui/Container';
import { BenefitsList } from './why-choose/BenefitsList';
import { WhyChooseContent } from './why-choose/WhyChooseContent';

export function WhyTeesZoneSection() {
  const sectionRef = useRef<HTMLElement>(null);

  return (
    <section
      ref={sectionRef}
      id="why-teeszone"
      className="relative scroll-mt-20 overflow-hidden bg-[#F4F3FF] py-10 sm:py-12 lg:py-16"
    >
      <Container>
        {/* Desktop 2-Column Layout (>= 1024px) */}
        <div className="hidden lg:grid lg:grid-cols-12 lg:items-center lg:gap-10 xl:gap-14">
          {/* Left Column: Badge + Heading + Transparent School Uniform Models */}
          <div className="lg:col-span-6">
            <WhyChooseContent />

            <div className="mt-7 w-full max-w-[440px] xl:max-w-[490px]">
              <img
                src="/images/why-teeszone-models.png"
                alt="Boy and girl students wearing TeesZone light-blue and navy customised school uniforms"
                className="block h-auto w-full object-contain"
                width={640}
                height={960}
                loading="lazy"
              />
            </div>
          </div>

          {/* Right Column: 5 Scroll-Zoom Interactive Statements */}
          <div className="lg:col-span-6 lg:pl-4">
            <BenefitsList sectionRef={sectionRef} />
          </div>
        </div>

        {/* Mobile & Tablet Layout (< 1024px): Full-Width Heading Row + 2-Column Content Row */}
        <div className="lg:hidden">
          {/* First Row: Badge + Complete Heading */}
          <WhyChooseContent />

          {/* Second Row: Left Transparent Models (46%) + Right 5 Statements (54%) */}
          <div className="mt-6 flex items-center gap-3 sm:mt-8 sm:gap-6">
            <div className="w-[46%] shrink-0">
              <img
                src="/images/why-teeszone-models.png"
                alt="Boy and girl students wearing TeesZone light-blue and navy customised school uniforms"
                className="block h-auto w-full object-contain"
                width={640}
                height={960}
                loading="lazy"
              />
            </div>

            <div className="min-w-0 flex-1">
              <BenefitsList sectionRef={sectionRef} />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
