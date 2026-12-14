import { BackToTop } from './components/floating/BackToTop';
import { WhatsAppButton } from './components/floating/WhatsAppButton';
import { ContactStrip } from './components/layout/ContactStrip';
import { Footer } from './components/layout/Footer';
import { Header } from './components/layout/Header';
import { EnquirySection } from './components/sections/EnquirySection';
import { FAQSection } from './components/sections/FAQSection';
import { HeroSection } from './components/sections/HeroSection';
import { HowItWorksSection } from './components/sections/HowItWorksSection';
import { SolutionsSection } from './components/sections/SolutionsSection';
import { TrustStrip } from './components/sections/TrustStrip';
import { WhyTeesZoneSection } from './components/sections/WhyTeesZoneSection';

export function App() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-ink">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <TrustStrip />
        <SolutionsSection />
        <WhyTeesZoneSection />
        <HowItWorksSection />
        <EnquirySection />
        <FAQSection />
        <ContactStrip />
      </main>
      <Footer />
      <WhatsAppButton />
      <BackToTop />
    </div>
  );
}

export default App;
