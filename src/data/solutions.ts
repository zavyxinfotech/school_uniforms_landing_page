export interface SolutionItem {
  id: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  iconName: 'shirt' | 'trophy' | 'sparkles' | 'palette';
}

export const solutionsData: SolutionItem[] = [
  {
    id: 'customised-school-uniforms',
    title: 'Customised School Uniforms',
    description:
      "Comfortable, well-designed uniforms customised to reflect your institution's identity.",
    image: '/images/school-uniforms.jpg',
    imageAlt: 'Two Indian school students wearing crisp white shirts and navy blue ties',
    iconName: 'shirt',
  },
  {
    id: 'sports-house-uniforms',
    title: 'Sports & House Uniforms',
    description:
      'Customised sportswear and house uniforms designed for student activities, sports and team identity.',
    image: '/images/sports-house-uniforms.jpg',
    imageAlt: 'Indian school students in green and yellow house sports polo uniforms with a football',
    iconName: 'trophy',
  },
  {
    id: 'school-event-tshirts',
    title: 'School Event T-Shirts',
    description:
      'Customised T-shirts for annual days, school celebrations, special events and activities.',
    image: '/images/event-tshirts.jpg',
    imageAlt: 'Navy blue Annual Day 2027-28 customised school event T-shirt',
    iconName: 'sparkles',
  },
  {
    id: 'custom-designs-branding',
    title: 'Custom Designs & Branding',
    description:
      'Personalised apparel designs, colour combinations, logos and branding based on your requirements.',
    image: '/images/custom-branding.jpg',
    imageAlt: 'Desktop monitor displaying custom navy and yellow school polo design with crest placement',
    iconName: 'palette',
  },
];
