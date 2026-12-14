import { ArrowRight } from 'lucide-react';
import { useScrollToSection } from '../../hooks/useScrollToSection';
import { Button } from '../ui/Button';

export function CampaignSection() {
  const scrollToSection = useScrollToSection();

  return (
    <div className="relative flex flex-col justify-between overflow-hidden rounded-2xl bg-gradient-to-br from-primary-dark via-primary to-primary-light p-6 text-white shadow-card sm:p-8 lg:min-h-[540px]">
      <div className="relative z-10 max-w-md">
        <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-accent sm:text-sm">
          PLANNING FOR THE
        </p>
        <h2 className="mt-2 text-3xl font-extrabold uppercase leading-[1.12] tracking-tight text-white sm:text-4xl">
          2027–28
          <br />
          ACADEMIC YEAR?
        </h2>

        <p className="mt-4 text-sm font-medium leading-relaxed text-slate-100 sm:text-base">
          Start planning your school&apos;s apparel requirements with TeesZone.
        </p>
        <p className="mt-2 text-sm leading-relaxed text-slate-300">
          Let&apos;s create uniforms that represent your institution with pride.
        </p>

        <div className="mt-6">
          <Button
            variant="primary"
            size="md"
            onClick={() => scrollToSection('#enquiry-form', 'input[name="institutionName"]')}
          >
            <span>DISCUSS YOUR REQUIREMENTS</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
        </div>
      </div>

      {/* Bottom/Right Student Visual with Yellow Accent */}
      <div className="relative mt-8 overflow-hidden rounded-xl border border-white/10 bg-primary-dark/60">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-10 -left-10 h-44 w-44 rounded-full bg-accent/25 blur-2xl"
        />
        <img
          src="/images/campaign-students.jpg"
          alt="School students in crisp white and navy uniforms for the 2027-28 academic year"
          className="relative z-10 aspect-[16/10] w-full object-cover object-top"
          width={640}
          height={400}
          loading="lazy"
        />
      </div>
    </div>
  );
}
