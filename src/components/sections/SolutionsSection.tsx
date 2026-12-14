import { solutionsData } from '../../data/solutions';
import { Container } from '../ui/Container';
import { Icon } from '../ui/Icon';
import { SectionHeading } from '../ui/SectionHeading';

export function SolutionsSection() {
  return (
    <section id="solutions" className="scroll-mt-20 bg-background py-14 sm:py-16 lg:py-20">
      <Container>
        <SectionHeading title="Complete School Apparel Solutions Under One Roof" />

        <div className="mt-10 grid grid-cols-1 gap-4 min-[375px]:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {solutionsData.map((solution) => (
            <article
              key={solution.id}
              className="group flex flex-col overflow-hidden rounded-xl border border-border bg-surface shadow-card transition-all duration-200 hover:-translate-y-1 hover:border-primary/20 hover:shadow-card-hover"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100">
                <img
                  src={solution.image}
                  alt={solution.imageAlt}
                  className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                  width={600}
                  height={450}
                  loading="lazy"
                />
                <div className="absolute bottom-2.5 right-2.5 flex h-9 w-9 items-center justify-center rounded-lg bg-accent text-primary shadow-sm">
                  <Icon name={solution.iconName} className="h-4 w-4" />
                </div>
              </div>

              <div className="flex flex-1 flex-col p-4 text-center sm:p-5">
                <h3 className="text-sm font-bold text-primary sm:text-base lg:text-[17px]">
                  {solution.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-ink-muted sm:text-sm">
                  {solution.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
