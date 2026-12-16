import { useState } from 'react';
import { Globe, Mail, MapPin, Phone, X } from 'lucide-react';
import { contactConfig } from '../../config/contact';
import { footerQuickLinks, footerSchoolUniformLinks } from '../../config/navigation';
import { siteConfig } from '../../config/site';
import { useScrollToSection } from '../../hooks/useScrollToSection';
import { Container } from '../ui/Container';

type LegalDocType = 'privacy' | 'terms' | null;

const FOOTER_PHONES = [
  { display: '+91 75500 67704', href: 'tel:+917550067704' },
  { display: '+91 75500 67723', href: 'tel:+917550067723' },
  { display: '+91 75500 67707', href: 'tel:+917550067707' },
] as const;

export function Footer() {
  const scrollToSection = useScrollToSection();
  const [legalModal, setLegalModal] = useState<LegalDocType>(null);

  return (
    <footer className="bg-white text-[#10234F]">
      <Container>
        <div className="grid grid-cols-1 gap-8 py-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-10 lg:py-12">
          {/* Column 1 — Brand Information, GSTIN, Social Icons */}
          <div className="lg:col-span-4">
            <a
              href="#hero"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('#hero');
              }}
              aria-label="TeesZone Home"
              className="inline-block rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10234F]"
            >
              <img
                src="/images/teeszone-logo.png"
                alt="TeesZone — Elevate your style with custom tees"
                className="h-10 w-auto object-contain"
                width={185}
                height={40}
                loading="lazy"
              />
            </a>

            <p className="mt-4 max-w-sm text-[14px] font-light leading-[1.65] text-[#53617C]">
              {siteConfig.description}
            </p>

            <p className="mt-3.5 text-[13.5px] font-normal tracking-wide text-[#10234F]">
              GSTIN: <span className="font-medium">{siteConfig.gstin}</span>
            </p>

            {/* Authentic Social Media Icons */}
            <div className="mt-4 flex items-center gap-4">
              <a
                href="https://www.instagram.com/teeszoneindia"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="TeesZone on Instagram"
                className="inline-flex h-8 w-8 items-center justify-center text-[#E1306C] transition-all duration-200 hover:-translate-y-0.5 hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10234F]"
              >
                <svg viewBox="0 0 24 24" className="h-[22px] w-[22px]" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                </svg>
              </a>

              <a
                href="https://www.facebook.com/teeszoneindia"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="TeesZone on Facebook"
                className="inline-flex h-8 w-8 items-center justify-center text-[#1877F2] transition-all duration-200 hover:-translate-y-0.5 hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10234F]"
              >
                <svg viewBox="0 0 24 24" className="h-[22px] w-[22px] fill-current" aria-hidden="true">
                  <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
                </svg>
              </a>

              <a
                href="https://www.youtube.com/@teeszoneindia"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="TeesZone on YouTube"
                className="inline-flex h-8 w-8 items-center justify-center text-[#FF0000] transition-all duration-200 hover:-translate-y-0.5 hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10234F]"
              >
                <svg viewBox="0 0 24 24" className="h-[23px] w-[23px] fill-current" aria-hidden="true">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                </svg>
              </a>

              <a
                href="https://www.linkedin.com/company/teeszone/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="TeesZone on LinkedIn"
                className="inline-flex h-8 w-8 items-center justify-center text-[#0A66C2] transition-all duration-200 hover:-translate-y-0.5 hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10234F]"
              >
                <svg viewBox="0 0 24 24" className="h-[21px] w-[21px] fill-current" aria-hidden="true">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Column 2 — Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="text-[12.5px] font-medium uppercase tracking-[0.08em] text-[#10234F]">
              QUICK LINKS
            </h3>
            <ul className="mt-4 space-y-2.5">
              {footerQuickLinks.map((link) => (
                <li key={link.label}>
                  {'external' in link && link.external ? (
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[14px] font-light text-[#53617C] transition-colors duration-200 hover:text-[#A10C48]"
                    >
                      {link.label}
                    </a>
                  ) : (
                    <a
                      href={link.href}
                      onClick={(e) => {
                        e.preventDefault();
                        scrollToSection(link.href);
                      }}
                      className="text-[14px] font-light text-[#53617C] transition-colors duration-200 hover:text-[#A10C48]"
                    >
                      {link.label}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 — Apparel Categories */}
          <div className="lg:col-span-3">
            <h3 className="text-[12.5px] font-medium uppercase tracking-[0.08em] text-[#10234F]">
              APPAREL CATEGORIES
            </h3>
            <ul className="mt-4 space-y-2.5">
              {footerSchoolUniformLinks.map((link) => (
                <li key={link.label}>
                  {link.external ? (
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[14px] font-light text-[#53617C] transition-colors duration-200 hover:text-[#A10C48]"
                    >
                      {link.label}
                    </a>
                  ) : (
                    <a
                      href={link.href}
                      onClick={(e) => {
                        e.preventDefault();
                        scrollToSection(link.href);
                      }}
                      className="text-[14px] font-light text-[#53617C] transition-colors duration-200 hover:text-[#A10C48]"
                    >
                      {link.label}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4 — Contact Us */}
          <div className="lg:col-span-3">
            <h3 className="text-[12.5px] font-medium uppercase tracking-[0.08em] text-[#10234F]">
              CONTACT US
            </h3>
            <div className="mt-4 space-y-3 text-[13.5px] font-light text-[#53617C]">
              <div>
                <p className="font-medium text-[#A10C48]">{contactConfig.officeTitle}</p>
                <a
                  href={contactConfig.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1.5 inline-flex items-start gap-2.5 leading-[1.55] transition-colors duration-200 hover:text-[#10234F]"
                >
                  <MapPin
                    className="mt-0.5 h-4 w-4 shrink-0 stroke-[1.6] text-[#A10C48]"
                    aria-hidden="true"
                  />
                  <span>{siteConfig.corporateAddress}</span>
                </a>
              </div>

              {/* Individual vertical phone numbers with +91 prefix */}
              <div className="space-y-2 pt-0.5">
                {FOOTER_PHONES.map((phone) => (
                  <div key={phone.display}>
                    <a
                      href={phone.href}
                      className="inline-flex items-center gap-2.5 font-normal text-[#10234F] transition-colors duration-200 hover:text-[#A10C48]"
                    >
                      <Phone
                        className="h-4 w-4 shrink-0 stroke-[1.6] text-[#A10C48]"
                        aria-hidden="true"
                      />
                      <span>{phone.display}</span>
                    </a>
                  </div>
                ))}
              </div>

              {/* Website & Email directly below */}
              <div className="space-y-2 pt-0.5">
                <div>
                  <a
                    href={siteConfig.siteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 font-normal text-[#10234F] transition-colors duration-200 hover:text-[#A10C48]"
                  >
                    <Globe
                      className="h-4 w-4 shrink-0 stroke-[1.6] text-[#A10C48]"
                      aria-hidden="true"
                    />
                    <span>{siteConfig.websiteDisplay}</span>
                  </a>
                </div>

                <div>
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="inline-flex items-center gap-2.5 font-normal text-[#10234F] transition-colors duration-200 hover:text-[#A10C48]"
                  >
                    <Mail
                      className="h-4 w-4 shrink-0 stroke-[1.6] text-[#A10C48]"
                      aria-hidden="true"
                    />
                    <span>{siteConfig.email}</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Bottom Bar */}
        <div className="flex flex-col items-center justify-between gap-3 border-t border-[#ECEEF5] py-5 text-[13px] font-light text-[#66718A] md:flex-row">
          <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1.5 text-center md:justify-start md:text-left">
            <span>{siteConfig.copyright}</span>
            <span className="hidden text-[#CBD3E6] sm:inline" aria-hidden="true">
              |
            </span>
            <span>
              Developed with <span aria-label="love">❤️</span> By{' '}
              <a
                href={siteConfig.developer.url}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-[#10234F] transition-colors hover:text-[#A10C48] hover:underline"
              >
                {siteConfig.developer.name}
              </a>
            </span>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setLegalModal('privacy')}
              className="transition-colors hover:text-[#10234F] hover:underline"
            >
              Privacy Policy
            </button>
            <span className="text-[#CBD3E6]" aria-hidden="true">
              |
            </span>
            <button
              type="button"
              onClick={() => setLegalModal('terms')}
              className="transition-colors hover:text-[#10234F] hover:underline"
            >
              Terms &amp; Conditions
            </button>
          </div>
        </div>
      </Container>

      {legalModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#071C45]/60 p-4 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="legal-modal-title"
          onClick={() => setLegalModal(null)}
        >
          <div
            className="w-full max-w-lg rounded-2xl border border-[#DDE1EC] bg-white p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#ECEEF5] pb-3">
              <h2 id="legal-modal-title" className="text-lg font-medium text-[#10234F]">
                {legalModal === 'privacy' ? 'Privacy Policy' : 'Terms & Conditions'}
              </h2>
              <button
                type="button"
                onClick={() => setLegalModal(null)}
                aria-label="Close modal"
                className="flex h-9 w-9 items-center justify-center rounded-lg text-[#66718A] hover:bg-[#F4F3FF] hover:text-[#10234F]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
            <div className="mt-4 space-y-3 text-sm font-light leading-relaxed text-[#53617C]">
              {legalModal === 'privacy' ? (
                <>
                  <p>
                    TeesZone Clothing Private Limited collects institutional enquiry details
                    (such as institution name, contact person, phone number, email address,
                    city/district, and uniform requirements) solely to respond to school uniform
                    quotation requests.
                  </p>
                  <p>
                    Submitted information is not sold or shared with unrelated third parties.
                    Approved institutional privacy policy text for{' '}
                    <span className="font-normal text-[#10234F]">{siteConfig.websiteDisplay}</span>{' '}
                    should be updated here prior to production launch.
                  </p>
                </>
              ) : (
                <>
                  <p>
                    All school uniform quotations, fabric specifications, minimum order quantities,
                    and delivery timelines for the 2027–28 academic year are finalised upon sample
                    approval and formal institutional purchase order with TeesZone Clothing Private
                    Limited.
                  </p>
                  <p>
                    Approved commercial terms &amp; conditions for{' '}
                    <span className="font-normal text-[#10234F]">{siteConfig.websiteDisplay}</span>{' '}
                    should be updated here prior to production launch.
                  </p>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </footer>
  );
}
