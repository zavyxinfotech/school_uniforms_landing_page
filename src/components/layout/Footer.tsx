import { useState } from 'react';
import { Globe, MapPin, Phone, X } from 'lucide-react';
import { contactConfig } from '../../config/contact';
import { footerQuickLinks, footerSchoolUniformLinks } from '../../config/navigation';
import { siteConfig } from '../../config/site';
import { useScrollToSection } from '../../hooks/useScrollToSection';
import { Container } from '../ui/Container';

type LegalDocType = 'privacy' | 'terms' | null;

export function Footer() {
  const scrollToSection = useScrollToSection();
  const [legalModal, setLegalModal] = useState<LegalDocType>(null);

  const hasSocialLinks = Object.values(contactConfig.socialLinks).some(Boolean);

  return (
    <footer className="border-t border-border bg-surface text-ink">
      <Container>
        <div className="grid grid-cols-1 gap-8 py-12 sm:grid-cols-2 lg:grid-cols-12 lg:gap-10 lg:py-14">
          {/* Column 1 — Brand */}
          <div className="lg:col-span-4">
            <a
              href="#hero"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('#hero');
              }}
              aria-label="TeesZone Home"
              className="inline-block rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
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
            <p className="mt-4 text-sm leading-relaxed text-ink-muted">
              {siteConfig.description}
            </p>
            {hasSocialLinks && (
              <div className="mt-4 flex items-center gap-3">
                {contactConfig.socialLinks.instagram && (
                  <a
                    href={contactConfig.socialLinks.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-semibold text-primary hover:underline"
                  >
                    Instagram
                  </a>
                )}
                {contactConfig.socialLinks.facebook && (
                  <a
                    href={contactConfig.socialLinks.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-semibold text-primary hover:underline"
                  >
                    Facebook
                  </a>
                )}
                {contactConfig.socialLinks.youtube && (
                  <a
                    href={contactConfig.socialLinks.youtube}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-semibold text-primary hover:underline"
                  >
                    YouTube
                  </a>
                )}
                {contactConfig.socialLinks.linkedin && (
                  <a
                    href={contactConfig.socialLinks.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-semibold text-primary hover:underline"
                  >
                    LinkedIn
                  </a>
                )}
              </div>
            )}
          </div>

          {/* Column 2 — Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-primary">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5">
              {footerQuickLinks.map((link) => (
                <li key={link.label}>
                  {'external' in link && link.external ? (
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-ink-muted transition-colors hover:text-primary"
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
                      className="text-sm text-ink-muted transition-colors hover:text-primary"
                    >
                      {link.label}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 — School Uniforms */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-primary">
              School Uniforms
            </h3>
            <ul className="mt-4 space-y-2.5">
              {footerSchoolUniformLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(link.href);
                    }}
                    className="text-sm text-ink-muted transition-colors hover:text-primary"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4 — Contact Us */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-primary">
              Contact Us
            </h3>
            <div className="mt-4 space-y-3 text-sm text-ink-muted">
              <div>
                <p className="font-semibold text-primary">{contactConfig.officeTitle}</p>
                <a
                  href={contactConfig.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-flex items-start gap-2 transition-colors hover:text-primary"
                >
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                  <span>{contactConfig.location}</span>
                </a>
              </div>

              <div className="flex items-start gap-2">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                <div className="flex flex-wrap gap-x-2 gap-y-1">
                  {contactConfig.phones.map((phone, idx) => (
                    <span key={phone.display} className="inline-flex items-center">
                      <a
                        href={phone.href}
                        className="font-medium text-ink transition-colors hover:text-primary"
                      >
                        {phone.display}
                      </a>
                      {idx < contactConfig.phones.length - 1 && (
                        <span className="ml-2 text-border" aria-hidden="true">
                          |
                        </span>
                      )}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <a
                  href={siteConfig.siteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 font-medium text-ink transition-colors hover:text-primary"
                >
                  <Globe className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                  <span>{siteConfig.websiteDisplay}</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-border py-6 text-xs text-ink-muted md:flex-row">
          <p className="text-center md:text-left">{siteConfig.copyright}</p>

          <p className="text-center">
            Developed with <span aria-label="love">❤️</span> by{' '}
            <a
              href={siteConfig.developer.url}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-primary transition-colors hover:text-primary-light hover:underline"
            >
              {siteConfig.developer.name}
            </a>
          </p>

          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => setLegalModal('privacy')}
              className="transition-colors hover:text-primary hover:underline"
            >
              Privacy Policy
            </button>
            <span className="text-border" aria-hidden="true">
              |
            </span>
            <button
              type="button"
              onClick={() => setLegalModal('terms')}
              className="transition-colors hover:text-primary hover:underline"
            >
              Terms &amp; Conditions
            </button>
          </div>
        </div>
      </Container>

      {legalModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-primary-dark/60 p-4 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="legal-modal-title"
          onClick={() => setLegalModal(null)}
        >
          <div
            className="w-full max-w-lg rounded-2xl border border-border bg-surface p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-border pb-3">
              <h2 id="legal-modal-title" className="text-lg font-bold text-primary">
                {legalModal === 'privacy' ? 'Privacy Policy' : 'Terms & Conditions'}
              </h2>
              <button
                type="button"
                onClick={() => setLegalModal(null)}
                aria-label="Close modal"
                className="flex h-9 w-9 items-center justify-center rounded-lg text-ink-muted hover:bg-background hover:text-primary"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
            <div className="mt-4 space-y-3 text-sm leading-relaxed text-ink-muted">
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
                    <span className="font-medium text-primary">{siteConfig.websiteDisplay}</span>{' '}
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
                    <span className="font-medium text-primary">{siteConfig.websiteDisplay}</span>{' '}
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
