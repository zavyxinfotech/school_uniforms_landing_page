export interface NavLinkItem {
  label: string;
  href: string;
  type: 'scroll' | 'link';
}

export const headerNavLinks: NavLinkItem[] = [
  { label: 'Home', href: '#hero', type: 'scroll' },
  { label: 'Contact', href: '#contact-strip', type: 'scroll' },
];

export const footerQuickLinks = [
  { label: 'Home', href: '#hero' },
  { label: 'About Us', href: 'https://www.teeszone.in/', external: true },
  { label: 'Products', href: 'https://www.teeszone.in/', external: true },
  { label: 'Gallery', href: 'https://www.teeszone.in/', external: true },
  { label: 'Contact Us', href: '#enquiry-form' },
] as const;

export const footerSchoolUniformLinks = [
  { label: 'Customised School Uniforms', href: '#solutions' },
  { label: 'Sports & House Uniforms', href: '#solutions' },
  { label: 'School Event T-Shirts', href: '#solutions' },
  { label: 'Custom Designs & Branding', href: '#solutions' },
  { label: 'School Uniform Solutions', href: '#why-teeszone' },
] as const;
