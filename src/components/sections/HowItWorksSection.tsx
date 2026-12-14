import { processSteps } from '../../data/process';
import { Container } from '../ui/Container';
import { Icon } from '../ui/Icon';
import { SectionHeading } from '../ui/SectionHeading';

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="scroll-mt-20 bg-surface py-14 sm:py-16 lg:py-20">
      <Container>
        <SectionHeading title="How It Works" subtitle="Simple. Structured. Professional." />

        <div className="relative mt-10 lg:mt-12">
          {/* Desktop dashed connector line */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-[10%] right-[10%] top-8 hidden border-t-2 border-dashed border-primary/20 lg:block"
          />

          <ol className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5 lg:gap-4">
            {processSteps.map((step) => (
              <li
                key={step.stepNumber}
                className="relative flex items-start gap-4 rounded-xl border border-border bg-background/60 p-4 lg:flex-col lg:items-center lg:border-0 lg:bg-transparent lg:p-2 lg:text-center"
              >
                <div className="relative z-10 flex shrink-0 flex-col items-center">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-accent text-primary shadow-sm ring-4 ring-surface lg:h-16 lg:w-16">
                    <Icon name={step.iconName} className="h-6 w-6 lg:h-7 lg:w-7" />
                  </div>
                  <span className="mt-2 inline-flex h-6 w-6 items-center justify-center rounded-full bg-primary text-xs font-bold text-white">
                    {step.stepNumber}
                  </span>
                </div>

                <p className="pt-1 text-sm font-semibold leading-snug text-primary lg:pt-2">
                  {step.label}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
}
