import { faqItems } from '../../data/faqs';
import { Accordion } from '../ui/Accordion';
import { Container } from '../ui/Container';
import { SectionHeading } from '../ui/SectionHeading';

export function FAQSection() {
  return (
    <section id="faqs" className="scroll-mt-20 bg-surface py-14 sm:py-16 lg:py-20">
      <Container>
        <SectionHeading title="Frequently Asked Questions" />
        <div className="mx-auto mt-10 max-w-3xl">
          <Accordion items={faqItems} />
        </div>
      </Container>
    </section>
  );
}
