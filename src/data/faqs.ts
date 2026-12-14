export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export const faqItems: FAQItem[] = [
  {
    id: 'customise-school-colours',
    question: 'Can uniforms be customised according to our school colours?',
    answer:
      "Yes. Apparel designs and colour combinations can be discussed according to your institution's requirements.",
  },
  {
    id: 'sports-house-uniforms',
    question: 'Do you provide sports and house uniforms?',
    answer: 'Yes. TeesZone offers customised sportswear and house uniform solutions.',
  },
  {
    id: 'event-tshirts-separately',
    question: 'Can we order event T-shirts separately?',
    answer: 'Yes. Customised T-shirts can be discussed for school events and activities.',
  },
  {
    id: 'receive-quotation',
    question: 'How can we receive a quotation?',
    answer: 'Submit your requirements through the enquiry form or contact our team directly.',
  },
];
