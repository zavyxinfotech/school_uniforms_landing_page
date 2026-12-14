import { ArrowRight } from 'lucide-react';
import { useScrollToSection } from '../../hooks/useScrollToSection';
import { Button } from '../ui/Button';
import { Container } from '../ui/Container';

export function HeroSection() {
  const scrollToSection = useScrollToSection();

  return (
    <section
      id="hero"
      className="relative overflow-hidden bg-gradient-to-br from-primary-dark via-primary to-primary-light text-white"
    >
      {/* Subtle geometric accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-accent/5 blur-3xl"
      />

      <Container className="relative z-10 py-10 sm:py-14 lg:py-0">
        <div className="grid grid-cols-1 items-center gap-8 lg:min-h-[560px] lg:grid-cols-12 lg:gap-6">
          {/* Left Content (approx 48%) */}
          <div className="animate-fade-up lg:col-span-6 lg:py-16">
            <div className="inline-flex items-center rounded-r-full rounded-l-sm bg-accent px-4 py-1.5 text-xs font-extrabold uppercase tracking-[0.12em] text-primary shadow-sm sm:text-[13px]">
              SCHOOL UNIFORMS 2027–28
            </div>

            <h1 className="mt-5 text-[30px] font-extrabold uppercase leading-[1.12] tracking-tight text-white sm:text-4xl lg:text-[42px]">
              YOUR SCHOOL.
              <br />
              YOUR IDENTITY.
              <br />
              OUR APPAREL <span className="text-accent">EXPERTISE.</span>
            </h1>

            <p className="mt-4 max-w-xl text-base font-semibold leading-snug text-white sm:text-lg">
              Customised School Uniform Manufacturing &amp; Supply for the 2027–28 Academic Year.
            </p>

            <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-200 sm:text-[15px]">
              Give your institution a consistent identity with customised school uniforms,
              sportswear, house uniforms and event T-shirts.
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
              <Button
                variant="primary"
                size="lg"
                className="w-full sm:w-auto"
                onClick={() => scrollToSection('#enquiry-form', 'input[name="institutionName"]')}
              >
                <span>Request a Quotation</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>

              <Button
                variant="secondary"
                size="lg"
                className="w-full sm:w-auto"
                onClick={() => scrollToSection('#solutions')}
              >
                <span>Explore Our Solutions</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>
          </div>

          {/* Right Image (approx 52%) */}
          <div className="lg:col-span-6 lg:self-stretch">
            <div className="relative h-64 overflow-hidden rounded-xl border border-white/10 shadow-2xl sm:h-80 lg:h-full lg:min-h-[560px] lg:rounded-none lg:border-0 lg:shadow-none">
              <img
                src="/images/hero-school-students.jpg"
                alt="School students wearing customised white and navy school uniforms on campus"
                className="h-full w-full object-cover object-top"
                width={1200}
                height={675}
                fetchPriority="high"
              />
              {/* Soft left edge blend on desktop */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-0 hidden w-28 bg-gradient-to-r from-primary to-transparent lg:block"
              />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
