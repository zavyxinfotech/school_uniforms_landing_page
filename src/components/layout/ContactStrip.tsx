import { ArrowRight, Globe, MapPin, Phone } from 'lucide-react';
import { contactConfig } from '../../config/contact';
import { siteConfig } from '../../config/site';
import { useScrollToSection } from '../../hooks/useScrollToSection';
import { Button } from '../ui/Button';
import { Container } from '../ui/Container';

export function ContactStrip() {
  const scrollToSection = useScrollToSection();

  return (
    <section
      id="contact-strip"
      className="scroll-mt-20 bg-primary py-8 text-white sm:py-10"
      aria-label="Contact TeesZone"
    >
      <Container>
        <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
          <div className="space-y-3">
            <h2 className="text-lg font-extrabold tracking-wide text-accent sm:text-xl">
              LET&apos;S PLAN YOUR SCHOOL APPAREL REQUIREMENTS.
            </h2>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-slate-200">
              <div className="flex flex-wrap items-center gap-2">
                <Phone className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                {contactConfig.phones.map((phone, index) => (
                  <span key={phone.display} className="inline-flex items-center">
                    <a
                      href={phone.href}
                      className="font-semibold text-white transition-colors hover:text-accent"
                    >
                      {phone.display}
                    </a>
                    {index < contactConfig.phones.length - 1 && (
                      <span className="ml-2 text-slate-400" aria-hidden="true">
                        /
                      </span>
                    )}
                  </span>
                ))}
              </div>

              <a
                href={siteConfig.siteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-medium text-white transition-colors hover:text-accent"
              >
                <Globe className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                <span>{siteConfig.websiteDisplay}</span>
              </a>

              <a
                href={contactConfig.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-slate-200 transition-colors hover:text-accent"
              >
                <MapPin className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                <span>{contactConfig.location}</span>
              </a>
            </div>
          </div>

          <Button
            variant="primary"
            size="md"
            className="w-full shrink-0 sm:w-auto"
            onClick={() => scrollToSection('#enquiry-form', 'input[name="institutionName"]')}
          >
            <span>Request a Quotation</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
        </div>
      </Container>
    </section>
  );
}
