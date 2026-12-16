import { Container } from '../ui/Container';
import { CapabilityStrip } from './hero/CapabilityStrip';
import { HeroContent } from './hero/HeroContent';
import { HeroDecorations } from './hero/HeroDecorations';
import { HeroImage } from './hero/HeroImage';

export function HeroSection() {
  return (
    <section
      id="hero"
      className="relative overflow-hidden bg-[#F4F3FF] pt-16 pb-7 sm:pt-[74px] sm:pb-10 lg:pb-10"
    >
      <HeroDecorations />

      {/* Desktop Right-Half Curved Image + Mobile Top Curved Image */}
      <div className="relative lg:min-h-[600px] xl:min-h-[620px]">
        <HeroImage />

        <Container className="relative z-10 pt-5 pb-6 sm:pt-7 sm:pb-8 lg:py-16 xl:py-20">
          <div className="lg:w-[50%] xl:w-[49%]">
            <HeroContent />
          </div>
        </Container>
      </div>

      {/* Floating Service Capability Strip */}
      <Container className="relative z-20 mt-1 sm:mt-2 lg:-mt-6">
        <CapabilityStrip />
      </Container>
    </section>
  );
}
