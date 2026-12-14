import { whyTeesZoneBenefits } from '../../data/benefits';
import { Container } from '../ui/Container';
import { Icon } from '../ui/Icon';
import { SectionHeading } from '../ui/SectionHeading';

export function WhyTeesZoneSection() {
  return (
    <section
      id="why-teeszone"
      className="scroll-mt-20 bg-gradient-to-br from-primary-dark via-primary to-primary-light py-14 text-white sm:py-16 lg:py-20"
    >
      <Container>
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Student portrait + Heading */}
          <div className="grid grid-cols-1 items-center gap-6 sm:grid-cols-12 lg:col-span-6">
            <div className="sm:col-span-5">
              <div className="overflow-hidden rounded-xl border border-white/10 bg-primary-dark shadow-lg">
                <img
                  src="/images/why-teeszone-student.jpg"
                  alt="School student in neat uniform representing TeesZone apparel quality"
                  className="aspect-[4/3] w-full object-cover object-top sm:aspect-[3/4]"
                  width={480}
                  height={640}
                  loading="lazy"
                />
              </div>
            </div>

            <div className="sm:col-span-7">
              <SectionHeading
                eyebrow="WHY CHOOSE TEESZONE"
                title="More Than Uniforms. A Complete Apparel Partnership."
                align="left"
                theme="dark"
              />
            </div>
          </div>

          {/* Right: 5 Benefits */}
          <div className="lg:col-span-6 lg:border-l lg:border-white/15 lg:pl-10">
            <ul className="space-y-4 sm:space-y-5">
              {whyTeesZoneBenefits.map((benefit) => (
                <li key={benefit.id} className="flex items-start gap-3.5 sm:items-center">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-accent/30 bg-accent/10 text-accent">
                    <Icon name={benefit.iconName} className="h-5 w-5" />
                  </span>
                  <span className="text-sm font-medium leading-snug text-slate-100 sm:text-base">
                    {benefit.text}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}
