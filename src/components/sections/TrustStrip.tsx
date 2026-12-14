import { trustStripItems } from '../../data/benefits';
import { Container } from '../ui/Container';
import { Icon } from '../ui/Icon';

export function TrustStrip() {
  return (
    <section
      aria-label="Key manufacturing capabilities"
      className="border-b border-border bg-surface py-4 sm:py-5"
    >
      <Container>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5 lg:gap-4">
          {trustStripItems.map((item) => (
            <div
              key={item.id}
              className="flex items-center gap-2.5 rounded-lg px-2 py-1.5 sm:justify-center"
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-primary/5 text-primary">
                <Icon name={item.iconName} className="h-4 w-4 text-primary" />
              </span>
              <span className="text-xs font-semibold text-ink sm:text-[13px]">{item.label}</span>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
