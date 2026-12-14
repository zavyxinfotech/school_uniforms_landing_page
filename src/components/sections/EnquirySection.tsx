import { SchoolEnquiryForm } from '../forms/SchoolEnquiryForm';
import { Container } from '../ui/Container';
import { CampaignSection } from './CampaignSection';

export function EnquirySection() {
  return (
    <section
      id="enquiry-form"
      aria-label="Academic year campaign and quotation enquiry"
      className="scroll-mt-20 bg-background py-14 sm:py-16 lg:py-20"
    >
      <Container>
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <CampaignSection />
          </div>
          <div className="lg:col-span-7">
            <SchoolEnquiryForm />
          </div>
        </div>
      </Container>
    </section>
  );
}
